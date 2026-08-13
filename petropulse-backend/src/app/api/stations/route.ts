import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getDistance } from '@/lib/utils';
import { verifyToken } from '@/lib/token';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const radius = searchParams.get('radius');
    const fuelType = searchParams.get('fuelType');
    const query = searchParams.get('query');
    const sort = searchParams.get('sort') || 'distance';
    const mine = searchParams.get('mine') === 'true';

    // Build where clause
    let where: any = {};

    // Filter by logged-in operator's stations
    if (mine) {
      const operator = verifyToken(request.headers.get('authorization'));
      if (!operator) {
        return NextResponse.json(
          { error: 'Unauthorized - Please log in' },
          { status: 401 }
        );
      }
      where.operatorId = operator.id;
    }

    // Search query filter
    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { address: { contains: query, mode: 'insensitive' } },
      ];
    }

    // Fuel availability filter
    if (fuelType) {
      where.availability = {
        [fuelType]: true
      };
    }

    // Get stations from database
    const foundStations = await prisma.station.findMany({
      where,
      include: {
        prices: true,
        availability: true
      }
    });

    // A station row may optionally carry a computed `distance` (added below
    // when the caller supplies coordinates). Typing it explicitly avoids a
    // TS error when we read `station.distance` during filtering/sorting.
    type StationRow = (typeof foundStations)[number] & { distance?: number };
    let stations: StationRow[] = foundStations;

    // Calculate distance if coordinates provided
    if (lat && lng) {
      const userLat = parseFloat(lat);
      const userLng = parseFloat(lng);

      stations = stations.map(station => ({
        ...station,
        distance: getDistance(
          userLat,
          userLng,
          station.latitude,
          station.longitude
        )
      }));

      // Filter by radius if provided
      if (radius) {
        const maxRadius = parseFloat(radius);
        stations = stations.filter(
          station => (station.distance ?? Infinity) <= maxRadius
        );
      }

      // Sort by distance
      if (sort === 'distance') {
        stations.sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
      }
    }

    // Format response
    const formattedStations = stations.map(station => ({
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
      distance: station.distance,
    }));

    return NextResponse.json({
      stations: formattedStations,
      total: formattedStations.length
    });
  } catch (error) {
    console.error('Error fetching stations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const operator = verifyToken(request.headers.get('authorization'));
    if (!operator) {
      return NextResponse.json(
        { error: 'Unauthorized - Please log in' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, address, latitude, longitude, contact, openingHours, prices, availability } = body;

    if (!name || !address || latitude === undefined || longitude === undefined) {
      return NextResponse.json(
        { error: 'Name, address, latitude, and longitude are required' },
        { status: 400 }
      );
    }

    const station = await prisma.station.create({
      data: {
        name,
        address,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        contact: contact || null,
        openingHours: openingHours || null,
        operatorId: operator.id,
        prices: {
          create: {
            PMS: prices?.PMS !== undefined ? parseFloat(prices.PMS) : null,
            AGO: prices?.AGO !== undefined ? parseFloat(prices.AGO) : null,
            DPK: prices?.DPK !== undefined ? parseFloat(prices.DPK) : null,
          }
        },
        availability: {
          create: {
            PMS: availability?.PMS !== undefined ? Boolean(availability.PMS) : true,
            AGO: availability?.AGO !== undefined ? Boolean(availability.AGO) : true,
            DPK: availability?.DPK !== undefined ? Boolean(availability.DPK) : true,
          }
        }
      },
      include: {
        prices: true,
        availability: true,
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Station created successfully',
      station,
    });
  } catch (error) {
    console.error('Error creating station:', error);
    return NextResponse.json(
      { error: 'Failed to create station' },
      { status: 500 }
    );
  }
}