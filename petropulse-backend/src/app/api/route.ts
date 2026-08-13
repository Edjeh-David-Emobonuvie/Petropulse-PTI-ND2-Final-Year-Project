import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    name: "PetroPulse API",
    version: "1.0.0",
    description: "Fuel station price and availability API",
    endpoints: {
      hello: {
        url: "/api/hello",
        method: "GET",
        description: "Test endpoint"
      },
      stations: {
        url: "/api/stations",
        method: "GET",
        description: "Get all stations",
        params: {
          lat: "Optional - Latitude for nearby search",
          lng: "Optional - Longitude for nearby search",
          radius: "Optional - Radius in km",
          fuelType: "Optional - Filter by fuel type (PMS, AGO, DPK)",
          query: "Optional - Search by name or address"
        }
      },
      station: {
        url: "/api/stations/:id",
        method: "GET",
        description: "Get single station details"
      },
      updatePrices: {
        url: "/api/stations/:id/prices",
        method: "PATCH",
        auth: "Required",
        description: "Update station prices",
        body: { PMS: "number", AGO: "number", DPK: "number" }
      },
      updateAvailability: {
        url: "/api/stations/:id/availability",
        method: "PATCH",
        auth: "Required",
        description: "Update fuel availability",
        body: { PMS: "boolean", AGO: "boolean", DPK: "boolean" }
      },
      auth: {
        url: "/api/auth/callback/credentials",
        method: "POST",
        description: "Login with credentials",
        body: { email: "string", password: "string" }
      }
    },
    testOperator: {
      email: "operator@petropulse.com",
      password: "test123"
    },
    documentation: "https://github.com/your-repo/petropulse-api",
    timestamp: new Date().toISOString()
  });
}