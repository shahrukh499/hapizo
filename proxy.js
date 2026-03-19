import { NextResponse } from 'next/server';

const decodeBase64Url = (base64Url) => {
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');

  // Edge runtime has atob; Node has Buffer.
  if (typeof atob === 'function') return atob(padded);
  // eslint-disable-next-line no-undef
  return Buffer.from(padded, 'base64').toString('utf-8');
};

const decodeJwtPayload = (token) => {
  const parts = token?.split('.');
  if (!parts || parts.length < 2) return null;
  try {
    return JSON.parse(decodeBase64Url(parts[1]));
  } catch {
    return null;
  }
};

export function proxy(request) {
  const token = request.cookies.get('logData')?.value;

  // Agar token hi nahi hai → redirect
  if (!token) {
    const response = NextResponse.redirect(new URL('/', request.url));
    response.cookies.delete('logData');
    return response;
  }

  try {
    // JWT decode (without verification)
    const payload = decodeJwtPayload(token);
    if (!payload || typeof payload.exp !== 'number') {
      const response = NextResponse.redirect(new URL('/', request.url));
      response.cookies.delete('logData');
      return response;
    }

    const currentTime = Math.floor(Date.now() / 1000);

    // Agar token expire ho gaya
    if (payload.exp < currentTime) {
      const response = NextResponse.redirect(new URL('/', request.url));

      // Expired cookie delete kar do
      response.cookies.delete('logData');

      return response;
    }

  } catch (error) {
    // Invalid token
    const response = NextResponse.redirect(new URL('/', request.url));
    response.cookies.delete('logData');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/my/:path*'],
};