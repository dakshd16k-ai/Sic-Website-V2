import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { resolveCampusSlug } from './lib/slugs';

// System top-level routes that must never be treated as campus slugs
const SYSTEM_ROUTES = new Set([
  'wall',
  'innovations',
  'innoverse',
  'council',
  'gallery',
  'api',
]);

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Skip Next.js internals, static assets, and favicon
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/assets') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // 2. Handle sub-path alias resolution under /campus/:slug
  if (pathname.startsWith('/campus/')) {
    const rawSlug = pathname.replace(/^\/campus\//, '').replace(/\/+$/, '');
    const resolved = resolveCampusSlug(rawSlug);

    // If resolved and not already the canonical slug, redirect to canonical route
    if (resolved && rawSlug !== resolved) {
      const url = request.nextUrl.clone();
      url.pathname = `/campus/${resolved}`;
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  // 3. Handle shorthand top-level navigation (e.g. /mb, /nipania, /ci, /tk)
  const trimmed = pathname.replace(/^\/+|\/+$/g, '');
  if (trimmed && !SYSTEM_ROUTES.has(trimmed.toLowerCase())) {
    const resolved = resolveCampusSlug(trimmed);
    if (resolved) {
      const url = request.nextUrl.clone();
      url.pathname = `/campus/${resolved}`;
      return NextResponse.redirect(url, 308);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
