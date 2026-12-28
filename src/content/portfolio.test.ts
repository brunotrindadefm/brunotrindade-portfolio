import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import nextConfig from '../../next.config';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  STACK_LAYERS,
  UI_COPY,
  formatProjectsCount,
  getLlmsMarkdown,
  getPageMarkdown,
  getPortfolioJsonLd,
  type LocalizedText,
} from './portfolio';

const SITE_URL = 'https://brunotrindade.vercel.app';
const FORBIDDEN_PHONE_PATTERNS = ['9060-6032', '90606032', '(31)'];

function expectLocalizedText(text: LocalizedText) {
  expect(text.pt.trim().length).toBeGreaterThan(0);
  expect(text.en.trim().length).toBeGreaterThan(0);
}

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
      PROJECTS,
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
      expectLocalizedText(exp.period);
      expectLocalizedText(exp.description);
      expectLocalizedText(exp.stack);
    }

    for (const edu of EDUCATION) {
      expectLocalizedText(edu.title);
      if (edu.note) {
        expectLocalizedText(edu.note);
      }
    }

    for (const layer of STACK_LAYERS) {
      expectLocalizedText(layer.label);
      expectLocalizedText(layer.items);
    }
  });

  it('validates every entry in PROJECTS with PT/EN parity, links, demos, pipelines, and markdown output', () => {
    expect(PROJECTS.length).toBeGreaterThan(0);

    const publicDir = path.resolve(process.cwd(), 'public');
    const pagePt = getPageMarkdown('pt', SITE_URL);
    const pageEn = getPageMarkdown('en', SITE_URL);
    const llmsPt = getLlmsMarkdown('pt', SITE_URL);
    const llmsEn = getLlmsMarkdown('en', SITE_URL);

    const projectIds = new Set<string>();

    for (const project of PROJECTS) {
      expect(project.id.trim().length).toBeGreaterThan(0);
      expect(projectIds.has(project.id)).toBe(false);
      projectIds.add(project.id);

      expect(['primary', 'secondary']).toContain(project.tier);
      expect(project.name.trim().length).toBeGreaterThan(0);
      expectLocalizedText(project.tag);
      if (project.status) {
        expectLocalizedText(project.status);
      }
      expectLocalizedText(project.description);
      expectLocalizedText(project.stack);

      expect(llmsPt).toContain(project.name);
      expect(llmsEn).toContain(project.name);
      expect(pagePt).toContain(project.name);
      expect(pageEn).toContain(project.name);

      if (project.links) {
        const linkIds = new Set<string>();
        for (const link of project.links) {
          expect(link.id.trim().length).toBeGreaterThan(0);
          expect(linkIds.has(link.id)).toBe(false);
          linkIds.add(link.id);

          expect(['github', 'live', 'external']).toContain(link.kind);
          expect(link.url).toMatch(/^https:\/\//);
          expectLocalizedText(link.label);
          expectLocalizedText(link.ariaLabel);
          expectLocalizedText(link.markdownLabel);
          expect(pagePt).toContain(link.url);
          expect(pageEn).toContain(link.url);
        }
      }

      if (project.demo) {
        const { media } = project.demo;
        expect(media.width).toBeGreaterThan(0);
        expect(media.height).toBeGreaterThan(0);
        expect(media.durationSeconds).toBeGreaterThan(0);

        expectLocalizedText(project.demo.regionLabel);
        expectLocalizedText(project.demo.caption);
        expectLocalizedText(project.demo.playAria);
        expectLocalizedText(project.demo.pauseAria);
        expectLocalizedText(project.demo.expandAria);
        expectLocalizedText(project.demo.videoLabel);
        expectLocalizedText(project.demo.modalTitle);
        expectLocalizedText(project.demo.modalSubtitle);
        expectLocalizedText(project.demo.modalCloseAria);

        for (const assetPath of [
          media.webmPath,
          media.mp4Path,
          media.posterPath,
        ]) {
          expect(assetPath).toMatch(/^\/media\//);
          const diskPath = path.join(publicDir, assetPath.replace(/^\//, ''));
          const stat = fs.statSync(diskPath);
          expect(stat.isFile()).toBe(true);
          expect(stat.size).toBeGreaterThan(0);
        }
      }

      if (project.pipeline) {
        expectLocalizedText(project.pipeline.regionLabel);
        expectLocalizedText(project.pipeline.trackLabel);
        expectLocalizedText(project.pipeline.title);
        expect(project.pipeline.stages.length).toBeGreaterThan(0);

        const stageIds = new Set<string>();
        for (const stage of project.pipeline.stages) {
          expect(stage.id.trim().length).toBeGreaterThan(0);
          expect(stageIds.has(stage.id)).toBe(false);
          stageIds.add(stage.id);

          expect(stage.name.trim().length).toBeGreaterThan(0);
          expectLocalizedText(stage.sub);
          expectLocalizedText(stage.detailLabel);
          expectLocalizedText(stage.detailText);
          expect(pagePt).toContain(stage.detailLabel.pt);
          expect(pageEn).toContain(stage.detailLabel.en);
        }
      }

      if (project.llmsDetails) {
        for (const detail of project.llmsDetails) {
          expectLocalizedText(detail);
        }
      }
    }
  });

  it('formats localized project counts with proper singular and plural forms', () => {
    expect(formatProjectsCount(1, 'pt')).toBe('1 projeto');
    expect(formatProjectsCount(2, 'pt')).toBe('2 projetos');
    expect(formatProjectsCount(1, 'en')).toBe('1 project');
    expect(formatProjectsCount(3, 'en')).toBe('3 projects');
  });

  it('showcases Kashi and kashi-mcp with 6 pipeline stages, verified URLs, and PT/EN markdown parity', () => {
    const kashi = PROJECTS.find((p) => p.id === 'kashi');
    expect(kashi).toBeDefined();
    if (!kashi) return;

    const repoUrl = 'https://github.com/brunotrindadefm/kashi-mcp';
    const liveUrl = 'https://kashi-mcp.vercel.app';

    const repoLink = kashi.links?.find((link) => link.id === 'kashi-mcp-repo');
    const liveLink = kashi.links?.find((link) => link.id === 'kashi-mcp-live');
    expect(repoLink?.url).toBe(repoUrl);
    expect(liveLink?.url).toBe(liveUrl);

    expect(kashi.pipeline?.stages).toHaveLength(6);
    const mcpStage = kashi.pipeline?.stages[5];
    expect(mcpStage?.id).toBe('mcp');
    expect(mcpStage?.name).toBe('MCP');
    expect(mcpStage?.sub.pt).toBe('OAuth 2.1');
    expect(mcpStage?.sub.en).toBe('OAuth 2.1');
    expect(mcpStage?.detailText.pt).toContain('OAuth 2.1');
    expect(mcpStage?.detailText.pt).toContain('HMAC-SHA256');
    expect(mcpStage?.detailText.en).toContain('OAuth 2.1');
    expect(mcpStage?.detailText.en).toContain('HMAC-SHA256');

    expect(kashi.description.pt).toContain('kashi-mcp');
    expect(kashi.description.en).toContain('kashi-mcp');
    expect(kashi.stack.pt).toContain('MCP');
    expect(kashi.stack.pt).toContain('OAuth 2.1');
    expect(kashi.stack.en).toContain('MCP');
    expect(kashi.stack.en).toContain('OAuth 2.1');

    for (const lang of ['pt', 'en'] as const) {
      const llms = getLlmsMarkdown(lang, SITE_URL);
      const page = getPageMarkdown(lang, SITE_URL);

      for (const md of [llms, page]) {
        expect(md).toContain('kashi-mcp');
        expect(md).toContain(repoUrl);
        expect(md).toContain(liveUrl);
        expect(md).toContain('OAuth 2.1');
        expect(md).toContain('HMAC-SHA256');
      }
    }
  });

  it('showcases pchess with 6 pipeline stages, live demo media, verified URLs, and PT/EN markdown parity', () => {
    const pchess = PROJECTS.find((p) => p.id === 'pchess');
    expect(pchess).toBeDefined();
    if (!pchess) return;

    const repoUrl = 'https://github.com/brunotrindadefm/pchess';
    const liveUrl = 'https://pchess-bt.vercel.app';

    expect(pchess.tier).toBe('primary');
    expect(pchess.links?.find((link) => link.id === 'pchess-repo')?.url).toBe(
      repoUrl,
    );
    expect(pchess.links?.find((link) => link.id === 'pchess-live')?.url).toBe(
      liveUrl,
    );

    expect(pchess.demo?.media.width).toBe(1440);
    expect(pchess.demo?.media.height).toBe(900);
    expect(pchess.demo?.media.durationSeconds).toBe(25);

    expect(pchess.pipeline?.stages).toHaveLength(6);
    expect(pchess.pipeline?.stages.map((s) => s.id)).toEqual([
      'etl',
      'shards',
      'indexeddb',
      'stockfish',
      'api',
      'neon',
    ]);

    for (const lang of ['pt', 'en'] as const) {
      const llms = getLlmsMarkdown(lang, SITE_URL);
      const page = getPageMarkdown(lang, SITE_URL);

      for (const md of [llms, page]) {
        expect(md).toContain('pchess');
        expect(md).toContain(repoUrl);
        expect(md).toContain(liveUrl);
        expect(md).toContain('Stockfish 19');
        expect(md).toContain('Glicko-2');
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

  it('ships valid Kashi demo media dimensions and CSP allowances', async () => {
    const kashi = PROJECTS.find((p) => p.id === 'kashi');
    expect(kashi?.demo?.media.width).toBe(1440);
    expect(kashi?.demo?.media.height).toBe(900);
    expect(kashi?.demo?.media.durationSeconds).toBeGreaterThan(0);

    const headerRules = (await nextConfig.headers?.()) ?? [];
    const globalRule = headerRules.find((rule) => rule.source === '/:path*');
    const cspHeader = globalRule?.headers.find(
      (header) => header.key === 'Content-Security-Policy',
    );
    expect(cspHeader?.value).toContain("media-src 'self'");
    expect(cspHeader?.value).toContain("img-src 'self'");
  });
});
