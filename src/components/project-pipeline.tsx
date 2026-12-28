'use client';

import { Fragment, useRef, useState, type KeyboardEvent } from 'react';
import {
  UI_COPY,
  type Locale,
  type ProjectPipelineData,
} from '@/content/portfolio';
import { PipelineArrowIcon } from './icons';

export interface ProjectPipelineProps {
  pipeline: ProjectPipelineData;
  lang: Locale;
}

export function ProjectPipeline({ pipeline, lang }: ProjectPipelineProps) {
  const [activeStageId, setActiveStageId] = useState<string>(
    () => pipeline.stages[0]?.id ?? '',
  );
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const copy = UI_COPY[lang];

  if (pipeline.stages.length === 0) {
    return null;
  }

  const activeStage =
    pipeline.stages.find((stage) => stage.id === activeStageId) ??
    pipeline.stages[0];

  function focusStageAt(nextIndex: number): void {
    const stage = pipeline.stages[nextIndex];
    if (!stage) return;
    setActiveStageId(stage.id);
    buttonRefs.current[nextIndex]?.focus();
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void {
    const count = pipeline.stages.length;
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
      aria-label={pipeline.regionLabel[lang]}
    >
      <div className="pipeline-header">
        <span className="pipeline-title">{pipeline.title[lang]}</span>
        <span className="pipeline-hint">{copy.pipelineHint}</span>
      </div>

      <div
        className="pipeline-track"
        role="group"
        aria-label={pipeline.trackLabel[lang]}
      >
        {pipeline.stages.map((stage, index) => (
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

            {index < pipeline.stages.length - 1 ? (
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
