import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { GET as getIndexMd } from '@/app/index.md/route';
import { GET as getLlmsTxt } from '@/app/llms.txt/route';

describe('/llms.txt route', () => {
  it('serves Portuguese markdown by default with expected headers', async () => {
    const request = new NextRequest('https://example.com/llms.txt');
    const response = getLlmsTxt(request);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
    expect(response.headers.get('cache-control')).toBe('public, max-age=3600');
    expect(response.headers.get('vary')).toBe('Accept');
    expect(body).toContain('# Bruno Trindade');
    expect(body).toContain('## Resumo');
    expect(body).toContain('Product Engineer na Morada.ai');
  });

  it('serves English markdown when ?lang=en is provided', async () => {
    const request = new NextRequest('https://example.com/llms.txt?lang=en');
    const response = getLlmsTxt(request);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
    expect(response.headers.get('vary')).toBe('Accept');
    expect(body).toContain('## Overview');
    expect(body).toContain('Product Engineer at Morada.ai');
  });

  it('falls back to Portuguese for unsupported lang query values', async () => {
    const request = new NextRequest('https://example.com/llms.txt?lang=es');
    const response = getLlmsTxt(request);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain('## Resumo');
  });
});

describe('/index.md route', () => {
  it('serves Portuguese full-page markdown by default with expected headers', async () => {
    const request = new NextRequest('https://example.com/index.md');
    const response = getIndexMd(request);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
    expect(response.headers.get('cache-control')).toBe('public, max-age=3600');
    expect(response.headers.get('vary')).toBe('Accept');
    expect(body).toContain('# Bruno Trindade — Product Engineer');
    expect(body).toContain('## Experiência');
    expect(body).toContain('### Kashi');
  });

  it('serves English full-page markdown when ?lang=en is provided', async () => {
    const request = new NextRequest('https://example.com/index.md?lang=en');
    const response = getIndexMd(request);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
    expect(response.headers.get('vary')).toBe('Accept');
    expect(body).toContain('## Experience');
    expect(body).toContain('### Kashi');
  });
});
