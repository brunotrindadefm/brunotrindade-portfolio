import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { config, proxy } from './proxy';

describe('proxy content negotiation', () => {
  it('matches only the root route', () => {
    expect(config.matcher).toEqual(['/']);
  });

  it('rewrites / to /index.md when Accept prefers text/markdown', () => {
    const request = new NextRequest('https://example.com/', {
      headers: { accept: 'text/markdown' },
    });

    const response = proxy(request);

    expect(response.headers.get('x-middleware-rewrite')).toBe(
      'https://example.com/index.md',
    );
    expect(response.headers.get('vary')).toBe('Accept');
  });

  it('respects Accept quality weights and preserves query params', () => {
    const markdownPreferred = new NextRequest('https://example.com/?lang=en', {
      headers: { accept: 'text/html;q=0.8, text/markdown;q=0.9' },
    });
    const markdownResponse = proxy(markdownPreferred);
    expect(markdownResponse.headers.get('x-middleware-rewrite')).toBe(
      'https://example.com/index.md?lang=en',
    );
    expect(markdownResponse.headers.get('vary')).toBe('Accept');

    const htmlPreferred = new NextRequest('https://example.com/?lang=en', {
      headers: { accept: 'text/html;q=1.0, text/markdown;q=0.5' },
    });
    const htmlResponse = proxy(htmlPreferred);
    expect(htmlResponse.headers.get('x-middleware-rewrite')).toBeNull();
    expect(htmlResponse.headers.get('vary')).toBe('Accept');
  });

  it('prefers markdown on equal quality weights and ignores q=0', () => {
    const tieRequest = new NextRequest('https://example.com/', {
      headers: { accept: 'text/html, text/markdown' },
    });
    expect(proxy(tieRequest).headers.get('x-middleware-rewrite')).toBe(
      'https://example.com/index.md',
    );

    const zeroWeightRequest = new NextRequest('https://example.com/', {
      headers: { accept: 'text/markdown;q=0' },
    });
    const zeroWeightResponse = proxy(zeroWeightRequest);
    expect(zeroWeightResponse.headers.get('x-middleware-rewrite')).toBeNull();
    expect(zeroWeightResponse.headers.get('vary')).toBe('Accept');

    const invalidWeightRequest = new NextRequest('https://example.com/', {
      headers: { accept: 'text/markdown;q=invalid, text/html;q=0.9' },
    });
    expect(proxy(invalidWeightRequest).headers.get('x-middleware-rewrite')).toBe(
      'https://example.com/index.md',
    );
  });

  it('passes through standard browser HTML and missing Accept requests with Vary: Accept', () => {
    const browserRequest = new NextRequest('https://example.com/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });
    const browserResponse = proxy(browserRequest);
    expect(browserResponse.headers.get('x-middleware-rewrite')).toBeNull();
    expect(browserResponse.headers.get('vary')).toBe('Accept');

    const bareRequest = new NextRequest('https://example.com/');
    const bareResponse = proxy(bareRequest);
    expect(bareResponse.headers.get('x-middleware-rewrite')).toBeNull();
    expect(bareResponse.headers.get('vary')).toBe('Accept');
  });

  it('passes through non-root paths without rewriting', () => {
    const request = new NextRequest('https://example.com/llms.txt', {
      headers: { accept: 'text/markdown' },
    });

    const response = proxy(request);

    expect(response.headers.get('x-middleware-rewrite')).toBeNull();
  });
});
