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
        { error: 'At least one price value is required' },
        { status: 400 }
      );
    }

    const station = await prisma.station.findUnique({
      where: { id: params.id },
      include: { prices: true, operator: true }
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
      const updatedPrices = await prisma.price.update({
        where: { stationId: params.id },
        data: {
          PMS: PMS !== undefined ? PMS : station.prices?.PMS,
          AGO: AGO !== undefined ? AGO : station.prices?.AGO,
          DPK: DPK !== undefined ? DPK : station.prices?.DPK,
        }
      });

      const priceChanges = [];
      if (PMS !== undefined && station.prices?.PMS !== PMS) {
        priceChanges.push(
          prisma.priceHistory.create({
            data: { stationId: params.id, fuelType: 'PMS', oldPrice: station.prices?.PMS || null, newPrice: PMS }
          })
        );
      }
      if (AGO !== undefined && station.prices?.AGO !== AGO) {
        priceChanges.push(
          prisma.priceHistory.create({
            data: { stationId: params.id, fuelType: 'AGO', oldPrice: station.prices?.AGO || null, newPrice: AGO }
          })
        );
      }
      if (DPK !== undefined && station.prices?.DPK !== DPK) {
        priceChanges.push(
          prisma.priceHistory.create({
            data: { stationId: params.id, fuelType: 'DPK', oldPrice: station.prices?.DPK || null, newPrice: DPK }
          })
        );
      }
      if (priceChanges.length > 0) {
        await Promise.all(priceChanges);
      }

      return NextResponse.json({
        success: true,
        message: 'Prices updated successfully',
        prices: updatedPrices
      });
    }

    // Non-admin operators: create a pending request
    const requestData: Record<string, number> = {};
    if (PMS !== undefined) requestData.PMS = PMS;
    if (AGO !== undefined) requestData.AGO = AGO;
    if (DPK !== undefined) requestData.DPK = DPK;

    const priceRequest = await prisma.priceRequest.create({
      data: {
        stationId: params.id,
        operatorId: operator.id,
        type: 'price',
        data: requestData,
        status: 'pending',
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Price update request submitted for admin approval',
      request: priceRequest
    });
  } catch (error) {
    console.error('Error updating prices:', error);
    return NextResponse.json(
      { error: 'Failed to update prices' },
      { status: 500 }
    );
  }
}
