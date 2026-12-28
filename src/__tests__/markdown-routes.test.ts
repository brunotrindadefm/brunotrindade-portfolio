import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { GET as getIndexMd } from '@/app/index.md/route';
import { GET as getLlmsTxt } from '@/app/llms.txt/route';
import { PROJECTS } from '@/content/portfolio';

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
    expect(body).toContain('kashi-mcp');
    expect(body).toContain('https://github.com/brunotrindadefm/kashi-mcp');
    expect(body).toContain('https://kashi-mcp.vercel.app');
    expect(body).toContain('HMAC-SHA256');
    expect(body).toContain('- **pchess**');
    expect(body).toContain('https://github.com/brunotrindadefm/pchess');
    expect(body).toContain('https://pchess-bt.vercel.app');
    expect(body).toContain('- **Clínica Fácil**');
    for (const project of PROJECTS) {
      expect(body).toContain(`- **${project.name}**`);
    }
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
    expect(body).toContain('kashi-mcp');
    expect(body).toContain('https://github.com/brunotrindadefm/kashi-mcp');
    expect(body).toContain('https://kashi-mcp.vercel.app');
    expect(body).toContain('HMAC-SHA256');
    expect(body).toContain('- **pchess**');
    expect(body).toContain('https://github.com/brunotrindadefm/pchess');
    expect(body).toContain('https://pchess-bt.vercel.app');
    expect(body).toContain('- **Clínica Fácil**');
    for (const project of PROJECTS) {
      expect(body).toContain(`- **${project.name}**`);
    }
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
    expect(body).toContain('6. **Servidor MCP (kashi-mcp)**');
    expect(body).toContain('https://github.com/brunotrindadefm/kashi-mcp');
    expect(body).toContain('https://kashi-mcp.vercel.app');
    expect(body).toContain('### pchess');
    expect(body).toContain('https://github.com/brunotrindadefm/pchess');
    expect(body).toContain('https://pchess-bt.vercel.app');
    expect(body).toContain('### Clínica Fácil');
    for (const project of PROJECTS) {
      expect(body).toContain(`### ${project.name}`);
    }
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
    expect(body).toContain('6. **MCP Server (kashi-mcp)**');
    expect(body).toContain('https://github.com/brunotrindadefm/kashi-mcp');
    expect(body).toContain('https://kashi-mcp.vercel.app');
    expect(body).toContain('### pchess');
    expect(body).toContain('https://github.com/brunotrindadefm/pchess');
    expect(body).toContain('https://pchess-bt.vercel.app');
    expect(body).toContain('### Clínica Fácil');
    for (const project of PROJECTS) {
      expect(body).toContain(`### ${project.name}`);
    }
  });
});
