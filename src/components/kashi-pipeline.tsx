'use client';

import { Fragment, useRef, useState, type KeyboardEvent } from 'react';
import {
  KASHI_PIPELINE_STAGES,
  UI_COPY,
  type Locale,
  type PipelineStageId,
} from '@/content/portfolio';
import { PipelineArrowIcon } from './icons';

interface KashiPipelineProps {
  lang: Locale;
}

export function KashiPipeline({ lang }: KashiPipelineProps) {
  const [activeStageId, setActiveStageId] =
    useState<PipelineStageId>('android');
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copy = UI_COPY[lang];

  const activeStage =
    KASHI_PIPELINE_STAGES.find((stage) => stage.id === activeStageId) ??
    KASHI_PIPELINE_STAGES[0];

  function focusStageAt(nextIndex: number): void {
    const stage = KASHI_PIPELINE_STAGES[nextIndex];
    if (!stage) return;
    setActiveStageId(stage.id);
    buttonRefs.current[nextIndex]?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void {
    const count = KASHI_PIPELINE_STAGES.length;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      focusStageAt((index + 1) % count);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      focusStageAt((index - 1 + count) % count);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusStageAt(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusStageAt(count - 1);
    }
  }

  return (
    <div
      className="pipeline-box"
      role="region"
      aria-label={copy.pipelineRegionLabel}
    >
      <div className="pipeline-header">
        <span className="pipeline-title">{copy.pipelineTitle}</span>
        <span className="pipeline-hint">{copy.pipelineHint}</span>
      </div>

      <div
        className="pipeline-track"
        role="group"
        aria-label={copy.pipelineTrackLabel}
      >
        {KASHI_PIPELINE_STAGES.map((stage, index) => (
          <Fragment key={stage.id}>
            <button
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              type="button"
              className="pipeline-node"
              aria-pressed={stage.id === activeStage.id}
              onClick={() => setActiveStageId(stage.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span className="node-name">{stage.name}</span>
              <span className="node-sub">{stage.sub[lang]}</span>
            </button>

            {index < KASHI_PIPELINE_STAGES.length - 1 ? (
              <span className="pipeline-connector" aria-hidden="true">
                <PipelineArrowIcon />
              </span>
            ) : null}
          </Fragment>
        ))}
      </div>

      <div className="pipeline-detail" aria-live="polite">
        <span className="pipeline-detail-label">
          {activeStage.detailLabel[lang]}
        </span>
        <p className="pipeline-detail-text">{activeStage.detailText[lang]}</p>
      </div>
    </div>
  );
}
