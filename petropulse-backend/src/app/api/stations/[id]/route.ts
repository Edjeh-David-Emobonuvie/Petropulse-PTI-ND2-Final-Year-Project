import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const station = await prisma.station.findUnique({
      where: { id: params.id },
      include: {
        prices: true,
        availability: true
      }
    });

    if (!station) {
      return NextResponse.json(
        { error: 'Station not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      station: {
        id: station.id,
        name: station.name,
        address: station.address,
        coordinates: {
          lat: station.latitude,
          lng: station.longitude
        },
        contact: station.contact,
        prices: station.prices || { PMS: null, AGO: null, DPK: null },
        availability: station.availability || { PMS: true, AGO: true, DPK: true },
        openingHours: station.openingHours,
        lastUpdated: station.lastUpdated,
      }
    });
  } catch (error) {
    console.error('Error fetching station:', error);
    return NextResponse.json(
      { error: 'Failed to fetch station' },
      { status: 500 }
    );
  }
}