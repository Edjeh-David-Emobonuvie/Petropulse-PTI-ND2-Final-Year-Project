import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// CORS for the /api routes. We reflect the caller's Origin so the frontend can
// be served from any origin (including a separate static host) and still call
// the API with the `Authorization: Bearer <token>` header.
const ALLOWED_HEADERS = 'Content-Type, Authorization, X-Requested-With';
const ALLOWED_METHODS = 'GET, POST, PATCH, DELETE, OPTIONS';

function setCorsHeaders(response: NextResponse, request: NextRequest) {
  const origin = request.headers.get('origin');
  response.headers.set('Access-Control-Allow-Origin', origin || '*');
  response.headers.set('Access-Control-Allow-Methods', ALLOWED_METHODS);
  response.headers.set('Access-Control-Allow-Headers', ALLOWED_HEADERS);
  response.headers.set('Vary', 'Origin');
  return response;
}

export function middleware(request: NextRequest) {
  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return setCorsHeaders(
      new NextResponse(null, { status: 204 }),
      request
    );
  }

  // Handle normal requests
  const response = setCorsHeaders(NextResponse.next(), request);
  return response;
}

export const config = {
  matcher: '/api/:path*',
};
