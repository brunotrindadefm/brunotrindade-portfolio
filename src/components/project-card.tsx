'use client';

import type { Locale, ProjectEntry } from '@/content/portfolio';
import { ExternalLinkIcon, GitHubIcon } from './icons';
import { PROJECT_DEMO_MODAL_ID, ProjectDemo } from './project-demo';
import { ProjectPipeline } from './project-pipeline';

export interface ProjectCardProps {
  project: ProjectEntry;
  lang: Locale;
  isDemoModalOpen: boolean;
  onOpenDemoModal: (projectId: string) => void;
  demoModalId?: string;
}

export function ProjectCard({
  project,
  lang,
  isDemoModalOpen,
  onOpenDemoModal,
  demoModalId = PROJECT_DEMO_MODAL_ID,
}: ProjectCardProps) {
  const tagClass =
    project.tier === 'secondary'
      ? 'project-tag project-tag--quiet'
      : 'project-tag';

  return (
    <article id={project.id} className={`project-panel project-panel--${project.tier}`}>
      <div className="project-panel-head">
        <h3 className="project-title">{project.name}</h3>
        {project.status ? (
          <div className="project-meta">
            <span className={tagClass}>{project.tag[lang]}</span>
            <span className="project-status">
              <span className="status-dot" aria-hidden="true" />
              <span>{project.status[lang]}</span>
            </span>
          </div>
        ) : (
          <span className={tagClass}>{project.tag[lang]}</span>
        )}
      </div>

      <p className="project-desc">{project.description[lang]}</p>

      {project.links && project.links.length > 0 ? (
        <div className="project-links">
          {project.links.map((link) => (
            <a
              key={link.id}
              className="btn-subtle"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel[lang]}
            >
              {link.kind === 'github' ? (
                <GitHubIcon size={13} />
              ) : link.kind === 'live' ? (
                <span className="status-dot" aria-hidden="true" />
              ) : null}
              <span>{link.label[lang]}</span>
              <ExternalLinkIcon size={11} className="project-link-ext" />
            </a>
          ))}
        </div>
      ) : null}

      {project.demo ? (
        <ProjectDemo
          demo={project.demo}
          lang={lang}
          isModalOpen={isDemoModalOpen}
          onOpenModal={() => onOpenDemoModal(project.id)}
          modalId={demoModalId}
        />
      ) : null}

      {project.pipeline ? (
        <ProjectPipeline pipeline={project.pipeline} lang={lang} />
      ) : null}

      <p
        className={`project-stack${project.tier === 'primary' ? ' project-stack--primary' : ''}`}
      >
        {project.stack[lang]}
      </p>
    </article>
  );
}
