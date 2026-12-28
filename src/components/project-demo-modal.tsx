'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import {
  UI_COPY,
  type Locale,
  type ProjectDemoData,
} from '@/content/portfolio';
import { CloseIcon } from './icons';
import { PROJECT_DEMO_MODAL_ID } from './project-demo';

export interface ProjectDemoModalProps {
  projectId: string | null;
  demo: ProjectDemoData | null;
  isOpen: boolean;
  lang: Locale;
  onClose: () => void;
  modalId?: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter(
    (el) =>
      !el.hasAttribute('disabled') &&
      el.getAttribute('aria-hidden') !== 'true',
  );
}

export function ProjectDemoModal({
  projectId,
  demo,
  isOpen,
  lang,
  onClose,
  modalId = PROJECT_DEMO_MODAL_ID,
}: ProjectDemoModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copy = UI_COPY[lang];
  const open = isOpen && demo !== null;
  const titleId = `${modalId}-title`;
  const videoKey = demo ? (projectId ?? demo.media.webmPath) : null;

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.classList.add('modal-open');
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;

        const focusable = getFocusableElements(panel);
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !panel.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !panel.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    const video = videoRef.current;
    if (!open || videoKey === null) {
      if (video && !video.paused) {
        video.pause();
      }
      return;
    }

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (video && !prefersReduced) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore autoplay rejections; native controls allow manual play.
        });
      }
    }

    return () => {
      if (video && !video.paused) {
        video.pause();
      }
    };
  }, [open, videoKey]);

  return (
    <div
      className={`modal-backdrop${open ? ' is-open' : ''}`}
      id={modalId}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-hidden={!open}
      inert={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-panel modal-panel--media"
        ref={panelRef}
        style={
          demo
            ? ({
                '--demo-aspect-ratio': String(
                  demo.media.width / demo.media.height,
                ),
              } as CSSProperties)
            : undefined
        }
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-title" id={titleId}>
              {demo?.modalTitle[lang] ?? ''}
            </span>
            <span className="modal-subtitle">
              {demo?.modalSubtitle[lang] ?? ''}
            </span>
          </div>

          <div className="modal-actions">
            <button
              ref={closeBtnRef}
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label={demo?.modalCloseAria[lang]}
            >
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        <div className="modal-media-body">
          {demo && (
            <video
              key={projectId ?? demo.media.webmPath}
              ref={videoRef}
              className="modal-demo-video"
              width={demo.media.width}
              height={demo.media.height}
              style={{
                aspectRatio: `${demo.media.width} / ${demo.media.height}`,
              }}
              poster={demo.media.posterPath}
              controls
              muted
              loop
              playsInline
              preload={open ? 'auto' : 'none'}
              aria-label={demo.videoLabel[lang]}
            >
              <source src={demo.media.webmPath} type="video/webm" />
              <source src={demo.media.mp4Path} type="video/mp4" />
              {copy.demoFallback}
            </video>
          )}
        </div>
      </div>
    </div>
  );
}
