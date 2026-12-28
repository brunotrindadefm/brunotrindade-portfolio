'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  UI_COPY,
  type Locale,
  type ProjectDemoData,
} from '@/content/portfolio';
import { ExpandIcon, PauseIcon, PlayIcon } from './icons';

export const PROJECT_DEMO_MODAL_ID = 'project-demo-modal';

export interface ProjectDemoProps {
  demo: ProjectDemoData;
  lang: Locale;
  isModalOpen: boolean;
  onOpenModal: () => void;
  modalId?: string;
}

type PlaybackIntent = 'auto' | 'playing' | 'paused';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', callback);
  return () => {
    mq.removeEventListener('change', callback);
  };
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

const getServerReducedMotionSnapshot = (): boolean => false;

export function ProjectDemo({
  demo,
  lang,
  isModalOpen,
  onOpenModal,
  modalId = PROJECT_DEMO_MODAL_ID,
}: ProjectDemoProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const [shouldLoad, setShouldLoad] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackIntent, setPlaybackIntent] = useState<PlaybackIntent>('auto');

  const copy = UI_COPY[lang];

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (
          entries.some((entry) => entry.isIntersecting) &&
          !prefersReducedMotion
        ) {
          setShouldLoad(true);
        }
      },
      { rootMargin: '200px 0px' },
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setIsInView(visible);
      },
      { threshold: 0.25 },
    );

    loadObserver.observe(node);
    visibilityObserver.observe(node);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const shouldPlay =
      isInView &&
      !isModalOpen &&
      (playbackIntent === 'playing' ||
        (playbackIntent === 'auto' && !prefersReducedMotion));

    if (shouldPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore autoplay rejections when browser blocks playback.
        });
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [isInView, isModalOpen, playbackIntent, prefersReducedMotion]);

  function handleTogglePlay(): void {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      setPlaybackIntent('paused');
      video.pause();
      return;
    }

    setPlaybackIntent('playing');
    setShouldLoad(true);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Ignore playback rejections if media is still buffering.
      });
    }
  }

  return (
    <figure
      ref={containerRef}
      className="demo-card"
      aria-label={demo.regionLabel[lang]}
    >
      <div
        className="demo-stage"
        style={{ aspectRatio: `${demo.media.width} / ${demo.media.height}` }}
      >
        <video
          ref={videoRef}
          className="demo-video"
          width={demo.media.width}
          height={demo.media.height}
          poster={demo.media.posterPath}
          muted
          loop
          playsInline
          preload={
            shouldLoad || playbackIntent === 'playing' ? 'metadata' : 'none'
          }
          disablePictureInPicture
          aria-label={demo.videoLabel[lang]}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src={demo.media.webmPath} type="video/webm" />
          <source src={demo.media.mp4Path} type="video/mp4" />
          {copy.demoFallback}
        </video>

        <button
          type="button"
          className="demo-stage-trigger"
          aria-haspopup="dialog"
          aria-controls={modalId}
          aria-label={demo.expandAria[lang]}
          onClick={onOpenModal}
        />
      </div>

      <figcaption className="demo-bar">
        <span className="demo-caption">{demo.caption[lang]}</span>

        <div className="demo-controls">
          <button
            type="button"
            className="demo-ctrl-btn"
            aria-pressed={isPlaying}
            aria-label={
              isPlaying ? demo.pauseAria[lang] : demo.playAria[lang]
            }
            onClick={handleTogglePlay}
          >
            {isPlaying ? <PauseIcon size={11} /> : <PlayIcon size={11} />}
            <span>{isPlaying ? copy.demoPause : copy.demoPlay}</span>
          </button>

          <button
            type="button"
            className="demo-ctrl-btn"
            aria-haspopup="dialog"
            aria-controls={modalId}
            aria-label={demo.expandAria[lang]}
            onClick={onOpenModal}
          >
            <ExpandIcon size={11} />
            <span>{copy.demoExpand}</span>
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
