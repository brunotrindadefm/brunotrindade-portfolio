'use client';

import { useEffect, useRef } from 'react';
import { KASHI_DEMO_MEDIA, UI_COPY, type Locale } from '@/content/portfolio';
import { CloseIcon } from './icons';

interface ProjectDemoModalProps {
  isOpen: boolean;
  lang: Locale;
  onClose: () => void;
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
  isOpen,
  lang,
  onClose,
}: ProjectDemoModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copy = UI_COPY[lang];

  useEffect(() => {
    const video = videoRef.current;
    if (!isOpen) {
      if (video && !video.paused) {
        video.pause();
      }
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.classList.add('modal-open');
    closeBtnRef.current?.focus();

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
      if (video && !video.paused) {
        video.pause();
      }
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal-backdrop${isOpen ? ' is-open' : ''}`}
      id="kashi-demo-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kashi-demo-modal-title"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel modal-panel--media" ref={panelRef}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-title" id="kashi-demo-modal-title">
              {copy.kashiDemoModalTitle}
            </span>
            <span className="modal-subtitle">{copy.kashiDemoModalSubtitle}</span>
          </div>

          <div className="modal-actions">
            <button
              ref={closeBtnRef}
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label={copy.kashiDemoModalCloseAria}
            >
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        <div className="modal-media-body">
          <video
            ref={videoRef}
            className="modal-demo-video"
            width={KASHI_DEMO_MEDIA.width}
            height={KASHI_DEMO_MEDIA.height}
            poster={KASHI_DEMO_MEDIA.posterPath}
            controls
            muted
            loop
            playsInline
            preload={isOpen ? 'auto' : 'none'}
            aria-label={copy.kashiDemoVideoLabel}
          >
            <source src={KASHI_DEMO_MEDIA.webmPath} type="video/webm" />
            <source src={KASHI_DEMO_MEDIA.mp4Path} type="video/mp4" />
            {copy.kashiDemoFallback}
          </video>
        </div>
      </div>
    </div>
  );
}
