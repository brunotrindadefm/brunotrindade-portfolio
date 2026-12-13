import { NextResponse, type NextRequest } from 'next/server';

function parseQuality(params: string[]): number {
  for (const param of params) {
    const [key, value] = param.split('=').map((part) => part.trim());
    if (key.toLowerCase() === 'q' && value !== undefined) {
      const parsed = Number.parseFloat(value);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) {
        return parsed;
      }
    }
  }
  return 1;
}

function wantsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader || !acceptHeader.toLowerCase().includes('text/markdown')) {
    return false;
  }

  let markdownQ = 0;
  let htmlQ = 0;

  for (const rawEntry of acceptHeader.split(',')) {
    const [rawMediaType, ...params] = rawEntry.split(';');
    const mediaType = rawMediaType?.trim().toLowerCase();
    if (!mediaType) continue;

    if (mediaType === 'text/markdown') {
      markdownQ = Math.max(markdownQ, parseQuality(params));
    } else if (mediaType === 'text/html') {
      htmlQ = Math.max(htmlQ, parseQuality(params));
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

function ensureVaryAccept(response: NextResponse): NextResponse {
  const existing = response.headers.get('vary');
  if (!existing) {
    response.headers.set('Vary', 'Accept');
    return response;
  }

  const values = existing
    .split(',')
    .map((entry) => entry.trim().toLowerCase());
  if (!values.includes('accept')) {
    response.headers.set('Vary', `${existing}, Accept`);
  }

  return response;
}

export function proxy(request: NextRequest): NextResponse {
  if (request.nextUrl.pathname !== '/') {
    return NextResponse.next();
  }

  if (wantsMarkdown(request.headers.get('accept'))) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = '/index.md';
    return ensureVaryAccept(NextResponse.rewrite(rewriteUrl));
  }

  return ensureVaryAccept(NextResponse.next());
}

export const config = {
  matcher: ['/'],
};
