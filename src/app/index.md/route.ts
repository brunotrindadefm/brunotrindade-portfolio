import type { NextRequest } from 'next/server';
import { getPageMarkdown, type Locale } from '@/content/portfolio';
import { getSiteUrl } from '@/lib/site';

export function GET(request: NextRequest): Response {
  const langParam = request.nextUrl.searchParams.get('lang');
  const lang: Locale = langParam === 'en' ? 'en' : 'pt';
  const markdown = getPageMarkdown(lang, getSiteUrl());

  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      Vary: 'Accept',
    },
  });
}
