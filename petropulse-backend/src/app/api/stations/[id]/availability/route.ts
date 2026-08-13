import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/token';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const operator = verifyToken(request.headers.get('authorization'));
    if (!operator) {
      return NextResponse.json(
        { error: 'Unauthorized - Please log in' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { PMS, AGO, DPK } = body;

    if (PMS === undefined && AGO === undefined && DPK === undefined) {
      return NextResponse.json(
        { error: 'At least one availability value is required' },
        { status: 400 }
      );
    }

    const station = await prisma.station.findUnique({
      where: { id: params.id },
      include: { availability: true }
    });

    if (!station) {
      return NextResponse.json(
        { error: 'Station not found' },
        { status: 404 }
      );
    }

    if (station.operatorId !== operator.id) {
      return NextResponse.json(
        { error: 'You can only update your own stations' },
        { status: 403 }
      );
    }

    // Admins can update directly
    if (operator.role === 'admin') {
      const updatedAvailability = await prisma.availability.update({
        where: { stationId: params.id },
        data: {
          PMS: PMS !== undefined ? PMS : station.availability?.PMS,
          AGO: AGO !== undefined ? AGO : station.availability?.AGO,
          DPK: DPK !== undefined ? DPK : station.availability?.DPK,
        }
      });

      return NextResponse.json({
        success: true,
        message: 'Availability updated successfully',
        availability: updatedAvailability
      });
    }

    // Non-admin operators: create a pending request
    const requestData: Record<string, boolean> = {};
    if (PMS !== undefined) requestData.PMS = PMS;
    if (AGO !== undefined) requestData.AGO = AGO;
    if (DPK !== undefined) requestData.DPK = DPK;

    const availabilityRequest = await prisma.priceRequest.create({
      data: {
        stationId: params.id,
        operatorId: operator.id,
        type: 'availability',
        data: requestData,
        status: 'pending',
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Availability update request submitted for admin approval',
      request: availabilityRequest
    });
  } catch (error) {
    console.error('Error updating availability:', error);
    return NextResponse.json(
      { error: 'Failed to update availability' },
      { status: 500 }
    );
  }
}
