import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/token';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const operator = verifyToken(request.headers.get('authorization'));
    if (!operator || operator.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized - Admin access required' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { status, note } = body;

    if (!status || !['approved', 'rejected'].includes(status)) {
      return NextResponse.json(
        { error: 'Status must be "approved" or "rejected"' },
        { status: 400 }
      );
    }

    const priceRequest = await prisma.priceRequest.findUnique({
      where: { id: params.id },
      include: { station: true },
    });

    if (!priceRequest) {
      return NextResponse.json(
        { error: 'Request not found' },
        { status: 404 }
      );
    }

    if (priceRequest.status !== 'pending') {
      return NextResponse.json(
        { error: 'Request has already been reviewed' },
        { status: 400 }
      );
    }

    // If approving, apply the changes
    if (status === 'approved') {
      const data = priceRequest.data as Record<string, number | boolean>;

      if (priceRequest.type === 'price') {
        const current = await prisma.price.findUnique({
          where: { stationId: priceRequest.stationId },
        });

        await prisma.price.update({
          where: { stationId: priceRequest.stationId },
          data: {
            PMS: data.PMS !== undefined ? data.PMS as number : current?.PMS,
            AGO: data.AGO !== undefined ? data.AGO as number : current?.AGO,
            DPK: data.DPK !== undefined ? data.DPK as number : current?.DPK,
          },
        });

        // Create history entries
        const historyEntries = [];
        if (data.PMS !== undefined && current?.PMS !== data.PMS) {
          historyEntries.push(
            prisma.priceHistory.create({
              data: {
                stationId: priceRequest.stationId,
                fuelType: 'PMS',
                oldPrice: current?.PMS || null,
                newPrice: data.PMS as number,
              },
            })
          );
        }
        if (data.AGO !== undefined && current?.AGO !== data.AGO) {
          historyEntries.push(
            prisma.priceHistory.create({
              data: {
                stationId: priceRequest.stationId,
                fuelType: 'AGO',
                oldPrice: current?.AGO || null,
                newPrice: data.AGO as number,
              },
            })
          );
        }
        if (data.DPK !== undefined && current?.DPK !== data.DPK) {
          historyEntries.push(
            prisma.priceHistory.create({
              data: {
                stationId: priceRequest.stationId,
                fuelType: 'DPK',
                oldPrice: current?.DPK || null,
                newPrice: data.DPK as number,
              },
            })
          );
        }
        if (historyEntries.length > 0) {
          await Promise.all(historyEntries);
        }
      } else if (priceRequest.type === 'availability') {
        const current = await prisma.availability.findUnique({
          where: { stationId: priceRequest.stationId },
        });

        await prisma.availability.update({
          where: { stationId: priceRequest.stationId },
          data: {
            PMS: data.PMS !== undefined ? data.PMS as boolean : current?.PMS,
            AGO: data.AGO !== undefined ? data.AGO as boolean : current?.AGO,
            DPK: data.DPK !== undefined ? data.DPK as boolean : current?.DPK,
          },
        });
      }
    }

    const updated = await prisma.priceRequest.update({
      where: { id: params.id },
      data: {
        status,
        note: note || null,
        reviewedAt: new Date(),
        reviewedBy: operator.id,
      },
      include: {
        station: { select: { id: true, name: true } },
        operator: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json({
      success: true,
      message: `Request ${status}`,
      request: updated,
    });
  } catch (error) {
    console.error('Error reviewing request:', error);
    return NextResponse.json(
      { error: 'Failed to review request' },
      { status: 500 }
    );
  }
}
