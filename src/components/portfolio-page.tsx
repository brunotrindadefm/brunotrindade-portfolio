'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EDUCATION,
  EXPERIENCES,
  KASHI_MCP,
  PROFILE,
  STACK_LAYERS,
  UI_COPY,
  getLlmsMarkdown,
  type Locale,
} from '@/content/portfolio';
import { copyToClipboard } from '@/lib/clipboard';
import {
  setLangPreference,
  setThemePreference,
  useLangPreference,
  useThemePreference,
} from '@/lib/preferences';
import {
  CheckIcon,
  CopyIcon,
  CvDocIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
} from './icons';
import { KashiDemo } from './kashi-demo';
import { KashiPipeline } from './kashi-pipeline';
import { LlmsModal } from './llms-modal';
import { ProjectDemoModal } from './project-demo-modal';
import { SiteHeader } from './site-header';

interface PortfolioPageProps {
  siteUrl: string;
}

export function PortfolioPage({ siteUrl }: PortfolioPageProps) {
  const lang = useLangPreference();
  const theme = useThemePreference();

  const [heroEmailCopied, setHeroEmailCopied] = useState(false);
  const [footerEmailCopied, setFooterEmailCopied] = useState(false);
  const [isLlmsOpen, setIsLlmsOpen] = useState(false);
  const [isKashiDemoOpen, setIsKashiDemoOpen] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const heroCopyTimerRef = useRef<number | null>(null);
  const footerCopyTimerRef = useRef<number | null>(null);
  const announceTimerRef = useRef<number | null>(null);

  const copy = UI_COPY[lang];
  const llmsMarkdown = getLlmsMarkdown(lang, siteUrl);

  useEffect(() => {
    document.title = copy.pageTitle;
  }, [copy.pageTitle]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      document.documentElement.classList.add('theme-ready');
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (heroCopyTimerRef.current !== null) {
        window.clearTimeout(heroCopyTimerRef.current);
      }
      if (footerCopyTimerRef.current !== null) {
        window.clearTimeout(footerCopyTimerRef.current);
      }
      if (announceTimerRef.current !== null) {
        window.clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const announce = useCallback((message: string) => {
    setLiveAnnouncement('');
    if (announceTimerRef.current !== null) {
      window.clearTimeout(announceTimerRef.current);
    }
    announceTimerRef.current = window.setTimeout(() => {
      setLiveAnnouncement(message);
      announceTimerRef.current = null;
    }, 20);
  }, []);

  const handleSelectLang = useCallback(
    (nextLang: Locale) => {
      if (nextLang !== lang) {
        setLangPreference(nextLang);
      }
    },
    [lang],
  );

  const handleToggleTheme = useCallback(() => {
    setThemePreference(theme === 'dark' ? 'light' : 'dark');
  }, [theme]);

  const handleCopyEmail = useCallback(
    async (target: 'hero' | 'footer') => {
      await copyToClipboard(PROFILE.email);
      announce(copy.emailCopiedAnnouncement);

      if (target === 'hero') {
        setHeroEmailCopied(true);
        if (heroCopyTimerRef.current !== null) {
          window.clearTimeout(heroCopyTimerRef.current);
        }
        heroCopyTimerRef.current = window.setTimeout(() => {
          setHeroEmailCopied(false);
          heroCopyTimerRef.current = null;
        }, 2000);
      } else {
        setFooterEmailCopied(true);
        if (footerCopyTimerRef.current !== null) {
          window.clearTimeout(footerCopyTimerRef.current);
        }
        footerCopyTimerRef.current = window.setTimeout(() => {
          setFooterEmailCopied(false);
          footerCopyTimerRef.current = null;
        }, 2000);
      }
    },
    [announce, copy.emailCopiedAnnouncement],
  );

  const handleCloseLlms = useCallback(() => {
    setIsLlmsOpen(false);
  }, []);

  const handleOpenKashiDemo = useCallback(() => {
    setIsKashiDemoOpen(true);
  }, []);

  const handleCloseKashiDemo = useCallback(() => {
    setIsKashiDemoOpen(false);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.skipToContent}
      </a>

      <SiteHeader
        lang={lang}
        theme={theme}
        onSelectLang={handleSelectLang}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" className="portfolio-container portfolio-main">
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-meta">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.location.display[lang]}</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            {copy.heroTitle}
          </h1>

          <p className="hero-subtitle">{copy.heroSubtitle}</p>

          <div className="hero-actions">
            <button
              type="button"
              className={`btn-primary${heroEmailCopied ? ' is-copied' : ''}`}
              onClick={() => handleCopyEmail('hero')}
            >
              <CopyIcon size={14} className="copy-icon" />
              <CheckIcon size={14} className="check-icon" />
              <span className="copy-label">
                {heroEmailCopied ? copy.copied : copy.copyEmail}
              </span>
            </button>

            <div className="social-links">
              <a
                className="social-icon-btn"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.githubAria}
                title="GitHub"
              >
                <GitHubIcon size={16} />
              </a>

              <a
                className="social-icon-btn"
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.linkedinAria}
                title="LinkedIn"
              >
                <LinkedInIcon size={15} />
              </a>

              <a
                className="cv-btn"
                href={PROFILE.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.cvAria}
                title={copy.cvTitle}
              >
                <CvDocIcon size={14} />
                <span>CV</span>
              </a>
            </div>

            <button
              type="button"
              className="email-readout"
              title={PROFILE.email}
              onClick={() => handleCopyEmail('hero')}
            >
              {PROFILE.email}
            </button>
          </div>
        </section>

        {/* Experience */}
        <section className="band" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="section-heading">
            {copy.secExperience}
          </h2>

          <div className="ledger-list">
            {EXPERIENCES.map((exp) => (
              <article key={exp.id} className="ledger-row">
                <div className="ledger-rail">
                  {exp.isCurrent ? (
                    <span className="rail-current">
                      <span className="status-dot" aria-hidden="true" />
                      <span>{exp.period[lang]}</span>
                    </span>
                  ) : (
                    <span>{exp.period[lang]}</span>
                  )}
                </div>

                <div className="ledger-body">
                  <div className="entry-head">
                    <h3 className="entry-title">{exp.company}</h3>
                    <span className="entry-role">{exp.role}</span>
                  </div>
                  <p className="entry-desc">{exp.description[lang]}</p>
                  <p className="entry-stack">{exp.stack[lang]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section
          className="band projects-band"
          aria-labelledby="projects-heading"
        >
          <div className="projects-section-head">
            <div className="projects-heading-group">
              <h2 id="projects-heading" className="projects-heading">
                {copy.secProjects}
              </h2>
              <p className="projects-subtitle">{copy.projectsSubtitle}</p>
            </div>
            <span className="projects-count">{copy.projectsCount}</span>
          </div>

          <div className="projects-stack">
            <article className="project-panel project-panel--primary">
              <div className="project-panel-head">
                <h3 className="project-title">Kashi</h3>
                <div className="project-meta">
                  <span className="project-tag">{copy.projKashiTag}</span>
                  <span className="project-status">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{copy.projKashiStatus}</span>
                  </span>
                </div>
              </div>

              <p className="project-desc">{copy.projKashiDesc}</p>

              <div className="project-links">
                <a
                  className="btn-subtle"
                  href={KASHI_MCP.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.kashiMcpRepoAria}
                >
                  <GitHubIcon size={13} />
                  <span>{copy.kashiMcpRepoLabel}</span>
                  <ExternalLinkIcon size={11} className="project-link-ext" />
                </a>

                <a
                  className="btn-subtle"
                  href={KASHI_MCP.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={copy.kashiMcpLiveAria}
                >
                  <span className="status-dot" aria-hidden="true" />
                  <span>{copy.kashiMcpLiveLabel}</span>
                  <ExternalLinkIcon size={11} className="project-link-ext" />
                </a>
              </div>

              <KashiDemo
                lang={lang}
                isModalOpen={isKashiDemoOpen}
                onOpenModal={handleOpenKashiDemo}
              />

              <KashiPipeline lang={lang} />

              <p className="project-stack project-stack--primary">
                {copy.projKashiStack}
              </p>
            </article>

            <article className="project-panel project-panel--secondary">
              <div className="project-panel-head">
                <h3 className="project-title">Clínica Fácil</h3>
                <span className="project-tag project-tag--quiet">
                  {copy.projClinicaTag}
                </span>
              </div>
              <p className="project-desc">{copy.projClinicaDesc}</p>
              <p className="project-stack">{copy.projClinicaStack}</p>
            </article>
          </div>
        </section>

        {/* Focus, Education & Stack */}
        <section className="band" aria-labelledby="focus-heading">
          <h2 id="focus-heading" className="section-heading">
            {copy.secFocus}
          </h2>

          <div className="ledger-list">
            <div className="ledger-row">
              <div className="ledger-rail">{copy.labelCurrentFocus}</div>
              <div className="ledger-body">
                <p className="entry-desc entry-desc--flush">{copy.focusDesc}</p>
              </div>
            </div>

            <div className="ledger-row">
              <div className="ledger-rail">
                <span>{copy.labelEducation}</span>
              </div>
              <div className="ledger-body">
                <div className="edu-list">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="edu-item">
                      <div className="edu-head">
                        <h3 className="entry-title">{edu.title[lang]}</h3>
                        <span className="edu-period">{edu.period}</span>
                      </div>
                      <p className="edu-inst">{edu.institution}</p>
                      {edu.note ? (
                        <p className="edu-note">{edu.note[lang]}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="ledger-row">
              <div className="ledger-rail">{copy.labelStack}</div>
              <div className="ledger-body">
                <div className="stack-grid">
                  {STACK_LAYERS.map((layer) => (
                    <div key={layer.id} className="stack-row">
                      <span className="stack-layer">{layer.label[lang]}</span>
                      <span className="stack-items">{layer.items[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="portfolio-container footer-inner">
          <span className="footer-meta">{PROFILE.location.footer[lang]}</span>

          <div className="footer-links">
            <button
              type="button"
              className={`btn-subtle${footerEmailCopied ? ' is-copied' : ''}`}
              onClick={() => handleCopyEmail('footer')}
            >
              <CopyIcon size={13} className="copy-icon" />
              <CheckIcon size={13} className="check-icon" />
              <span className="copy-label">
                {footerEmailCopied ? copy.copied : copy.copyEmail}
              </span>
            </button>

            <a
              className="social-icon-btn social-icon-btn--sm"
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.githubAria}
              title="GitHub"
            >
              <GitHubIcon size={14} />
            </a>

            <a
              className="social-icon-btn social-icon-btn--sm"
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.linkedinAria}
              title="LinkedIn"
            >
              <LinkedInIcon size={13.5} />
            </a>

            <a
              className="cv-btn cv-btn--sm"
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.cvAria}
              title={copy.cvTitle}
            >
              <CvDocIcon size={13} />
              <span>CV</span>
            </a>

            <button
              type="button"
              className="btn-subtle btn-mono"
              aria-haspopup="dialog"
              aria-controls="llms-modal"
              onClick={() => setIsLlmsOpen(true)}
            >
              llms.txt
            </button>
          </div>
        </div>
      </footer>

      <LlmsModal
        isOpen={isLlmsOpen}
        lang={lang}
        markdown={llmsMarkdown}
        onClose={handleCloseLlms}
        onAnnounce={announce}
      />

      <ProjectDemoModal
        isOpen={isKashiDemoOpen}
        lang={lang}
        onClose={handleCloseKashiDemo}
      />

      <div className="sr-only" aria-live="polite">
        {liveAnnouncement}
      </div>
    </>
  );
}
