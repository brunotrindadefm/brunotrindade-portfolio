'use client';

import { useEffect, useRef, useState } from 'react';
import { UI_COPY, type Locale } from '@/content/portfolio';
import { copyToClipboard } from '@/lib/clipboard';
import { CheckIcon, CloseIcon, CopyIcon, ExternalLinkIcon } from './icons';

interface LlmsModalProps {
  isOpen: boolean;
  lang: Locale;
  markdown: string;
  onClose: () => void;
  onAnnounce: (message: string) => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter(
    (el) =>
      !el.hasAttribute('disabled') &&
      el.getAttribute('aria-hidden') !== 'true',
  );
}

export function LlmsModal({
  isOpen,
  lang,
  markdown,
  onClose,
  onAnnounce,
}: LlmsModalProps) {
  const [isCopied, setIsCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleCopyMarkdown(): Promise<void> {
    await copyToClipboard(markdown);
    setIsCopied(true);
    onAnnounce(copy.markdownCopiedAnnouncement);

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setIsCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  }

  return (
    <div
      className={`modal-backdrop${isOpen ? ' is-open' : ''}`}
      id="llms-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="llms-modal-title"
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel" ref={panelRef}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-filename" id="llms-modal-title">
              /llms.txt
            </span>
            <span className="modal-subtitle">{copy.llmsSubtitle}</span>
          </div>

          <div className="modal-actions">
            <a
              href={lang === 'en' ? '/llms.txt?lang=en' : '/llms.txt'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-subtle btn-mono"
              aria-label={copy.openRawLlmsAria}
              title={copy.openRawLlms}
            >
              <span>/llms.txt</span>
              <ExternalLinkIcon size={12} />
            </a>

            <button
              type="button"
              className={`btn-subtle${isCopied ? ' is-copied' : ''}`}
              onClick={handleCopyMarkdown}
            >
              <CopyIcon size={13} className="copy-icon" />
              <CheckIcon size={13} className="check-icon" />
              <span className="copy-label">
                {isCopied ? copy.copied : copy.copyMarkdown}
              </span>
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label={copy.closeLlmsLabel}
            >
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        <div className="modal-headers-bar">
          <span>HTTP/2 200 OK</span>
          <span>Content-Type: text/markdown; charset=utf-8</span>
          <span>Vary: Accept</span>
        </div>

        <div
          className="modal-body"
          tabIndex={0}
          role="region"
          aria-label={copy.llmsPreviewLabel}
        >
          <pre className="llms-pre">{markdown}</pre>
        </div>
      </div>
    </div>
  );
}
