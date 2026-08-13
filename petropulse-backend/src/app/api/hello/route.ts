import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: "API is working! 🎉",
    timestamp: new Date().toISOString(),
    endpoints: {
      stations: "/api/stations",
      nearby: "/api/stations?lat=5.5167&lng=5.7500&radius=10",
      single: "/api/stations/:id",
      prices: "/api/stations/:id/prices",
      availability: "/api/stations/:id/availability"
    }
  });
}