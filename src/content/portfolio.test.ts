import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import nextConfig from '../../next.config';
import {
  EDUCATION,
  EXPERIENCES,
  KASHI_DEMO_MEDIA,
  KASHI_MCP,
  KASHI_PIPELINE_STAGES,
  PROFILE,
  STACK_LAYERS,
  UI_COPY,
  getLlmsMarkdown,
  getPageMarkdown,
  getPortfolioJsonLd,
} from './portfolio';

const SITE_URL = 'https://brunotrindade.vercel.app';
const FORBIDDEN_PHONE_PATTERNS = ['9060-6032', '90606032', '(31)'];

describe('portfolio content and metadata', () => {
  it('exposes sanitized profile links and contact fields', () => {
    expect(PROFILE.githubUrl).toMatch(/^https:\/\//);
    expect(PROFILE.linkedinUrl).toMatch(/^https:\/\//);
    expect(PROFILE.cvPath).toBe('/CV_BrunoTrindade.pdf');
    expect(PROFILE.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('does not leak personal phone numbers in any public data or markdown', () => {
    const serialized = JSON.stringify({
      PROFILE,
      UI_COPY,
      EXPERIENCES,
      KASHI_PIPELINE_STAGES,
      EDUCATION,
      STACK_LAYERS,
      llmsPt: getLlmsMarkdown('pt', SITE_URL),
      llmsEn: getLlmsMarkdown('en', SITE_URL),
      pagePt: getPageMarkdown('pt', SITE_URL),
      pageEn: getPageMarkdown('en', SITE_URL),
      jsonLd: getPortfolioJsonLd(SITE_URL),
    });

    for (const pattern of FORBIDDEN_PHONE_PATTERNS) {
      expect(serialized).not.toContain(pattern);
    }
  });

  it('keeps Morada.ai aligned as Product Engineer', () => {
    expect(PROFILE.role).toBe('Product Engineer');
    expect(PROFILE.company).toBe('Morada.ai');
    expect(EXPERIENCES[0]?.company).toBe('Morada.ai');
    expect(EXPERIENCES[0]?.role).toBe('Product Engineer');
  });

  it('maintains PT/EN key and field parity across UI copy and structured entries', () => {
    const ptKeys = Object.keys(UI_COPY.pt).sort();
    const enKeys = Object.keys(UI_COPY.en).sort();
    expect(ptKeys).toEqual(enKeys);

    for (const key of ptKeys as Array<keyof typeof UI_COPY.pt>) {
      expect(UI_COPY.pt[key].trim().length).toBeGreaterThan(0);
      expect(UI_COPY.en[key].trim().length).toBeGreaterThan(0);
    }

    for (const exp of EXPERIENCES) {
      expect(exp.period.pt.trim().length).toBeGreaterThan(0);
      expect(exp.period.en.trim().length).toBeGreaterThan(0);
      expect(exp.description.pt.trim().length).toBeGreaterThan(0);
      expect(exp.description.en.trim().length).toBeGreaterThan(0);
      expect(exp.stack.pt.trim().length).toBeGreaterThan(0);
      expect(exp.stack.en.trim().length).toBeGreaterThan(0);
    }

    for (const stage of KASHI_PIPELINE_STAGES) {
      expect(stage.sub.pt.trim().length).toBeGreaterThan(0);
      expect(stage.sub.en.trim().length).toBeGreaterThan(0);
      expect(stage.detailLabel.pt.trim().length).toBeGreaterThan(0);
      expect(stage.detailLabel.en.trim().length).toBeGreaterThan(0);
      expect(stage.detailText.pt.trim().length).toBeGreaterThan(0);
      expect(stage.detailText.en.trim().length).toBeGreaterThan(0);
    }

    for (const edu of EDUCATION) {
      expect(edu.title.pt.trim().length).toBeGreaterThan(0);
      expect(edu.title.en.trim().length).toBeGreaterThan(0);
      if (edu.note) {
        expect(edu.note.pt.trim().length).toBeGreaterThan(0);
        expect(edu.note.en.trim().length).toBeGreaterThan(0);
      }
    }

    for (const layer of STACK_LAYERS) {
      expect(layer.label.pt.trim().length).toBeGreaterThan(0);
      expect(layer.label.en.trim().length).toBeGreaterThan(0);
      expect(layer.items.pt.trim().length).toBeGreaterThan(0);
      expect(layer.items.en.trim().length).toBeGreaterThan(0);
    }
  });

  it('showcases kashi-mcp with 6 pipeline stages, verified URLs, and PT/EN parity', () => {
    expect(KASHI_MCP.repoUrl).toBe(
      'https://github.com/brunotrindadefm/kashi-mcp',
    );
    expect(KASHI_MCP.liveUrl).toBe('https://kashi-mcp.vercel.app');

    expect(KASHI_PIPELINE_STAGES).toHaveLength(6);
    const mcpStage = KASHI_PIPELINE_STAGES[5];
    expect(mcpStage?.id).toBe('mcp');
    expect(mcpStage?.name).toBe('MCP');
    expect(mcpStage?.sub.pt).toBe('OAuth 2.1');
    expect(mcpStage?.sub.en).toBe('OAuth 2.1');
    expect(mcpStage?.detailText.pt).toContain('OAuth 2.1');
    expect(mcpStage?.detailText.pt).toContain('HMAC-SHA256');
    expect(mcpStage?.detailText.en).toContain('OAuth 2.1');
    expect(mcpStage?.detailText.en).toContain('HMAC-SHA256');

    expect(UI_COPY.pt.projKashiDesc).toContain('kashi-mcp');
    expect(UI_COPY.en.projKashiDesc).toContain('kashi-mcp');
    expect(UI_COPY.pt.projKashiStack).toContain('MCP');
    expect(UI_COPY.pt.projKashiStack).toContain('OAuth 2.1');
    expect(UI_COPY.en.projKashiStack).toContain('MCP');
    expect(UI_COPY.en.projKashiStack).toContain('OAuth 2.1');

    for (const lang of ['pt', 'en'] as const) {
      const llms = getLlmsMarkdown(lang, SITE_URL);
      const page = getPageMarkdown(lang, SITE_URL);

      for (const md of [llms, page]) {
        expect(md).toContain('kashi-mcp');
        expect(md).toContain(KASHI_MCP.repoUrl);
        expect(md).toContain(KASHI_MCP.liveUrl);
        expect(md).toContain('OAuth 2.1');
        expect(md).toContain('HMAC-SHA256');
      }
    }
  });

  it('produces valid schema.org JSON-LD and normalizes trailing slashes', () => {
    const jsonLd = getPortfolioJsonLd(`${SITE_URL}/`);

    expect(jsonLd['@context']).toBe('https://schema.org');
    expect(jsonLd['@graph']).toHaveLength(2);

    const [profilePage, person] = jsonLd['@graph'];
    expect(profilePage['@type']).toBe('ProfilePage');
    expect(profilePage.url).toBe(SITE_URL);
    expect(person['@type']).toBe('Person');
    expect(person.jobTitle).toBe('Product Engineer');
    expect(person.worksFor?.name).toBe('Morada.ai');
    expect(person.sameAs).toEqual([PROFILE.githubUrl, PROFILE.linkedinUrl]);
  });

  it('ships valid Kashi demo media assets and CSP allowances', async () => {
    expect(KASHI_DEMO_MEDIA.width).toBe(1440);
    expect(KASHI_DEMO_MEDIA.height).toBe(900);
    expect(KASHI_DEMO_MEDIA.durationSeconds).toBeGreaterThan(0);

    const publicDir = path.resolve(process.cwd(), 'public');
    for (const assetPath of [
      KASHI_DEMO_MEDIA.webmPath,
      KASHI_DEMO_MEDIA.mp4Path,
      KASHI_DEMO_MEDIA.posterPath,
    ]) {
      expect(assetPath).toMatch(/^\/media\//);
      const diskPath = path.join(publicDir, assetPath.replace(/^\//, ''));
      const stat = fs.statSync(diskPath);
      expect(stat.isFile()).toBe(true);
      expect(stat.size).toBeGreaterThan(0);
    }

    const headerRules = (await nextConfig.headers?.()) ?? [];
    const globalRule = headerRules.find((rule) => rule.source === '/:path*');
    const cspHeader = globalRule?.headers.find(
      (header) => header.key === 'Content-Security-Policy',
    );
    expect(cspHeader?.value).toContain("media-src 'self'");
    expect(cspHeader?.value).toContain("img-src 'self'");
  });
});
