import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import dayjs from "core/dates";
import type { GanttSecondaryBar, GanttSecondaryBarChange } from "features/bars/types";
import { useLatestRef } from "shared/hooks/useLatestRef";
import { armPointerGesture, suppressTouchScroll } from "shared/utils/pointerGesture";

interface Props {
  id: string;
  bar: GanttSecondaryBar;
  origin: number;
  msPerPixel: number;
  defaultStepMs: number;
  timelineWidth: number;
  top: number;
  height: number;
  isVisible: (left: number, width: number) => boolean;
  onDragChange: (id: string | null) => void;
  onChange?: GanttSecondaryBarChange;
}

type Range = { start: number; end: number };

export default function GanttSecondaryBarView({
  id,
  bar,
  origin,
  msPerPixel,
  defaultStepMs,
  timelineWidth,
  top,
  height,
  isVisible,
  onDragChange,
  onChange,
}: Props) {
  const source = {
    start: bar.startDate ? dayjs(bar.startDate).valueOf() : NaN,
    end: bar.endDate ? dayjs(bar.endDate).valueOf() : NaN,
  };
  const [draft, setDraft] = useState<Range | null>(null);
  const cancelRef = useRef<(() => void) | undefined>(undefined);
  const pendingRef = useRef<(() => void) | null>(null);
  const props = useLatestRef({ origin, onChange });

  useEffect(() => () => {
    pendingRef.current?.();
    cancelRef.current?.();
  }, [bar.startDate, bar.endDate, msPerPixel]);

  const range = draft ?? source;
  const left = (range.start - origin) / msPerPixel;
  const right = (range.end - origin) / msPerPixel;
  const point = range.end === range.start;
  const width = Math.max(point ? height : 1, right - left);
  const visualLeft = point ? left - width / 2 : left;

  if (!Number.isFinite(left) || !Number.isFinite(right) || right < left ||
      (!draft && (visualLeft + width < 0 || visualLeft > timelineWidth ||
        !isVisible(visualLeft, width)))) {
    return null;
  }

  const move = Boolean(onChange && (bar.canMove ?? bar.editable));
  const resizeStart = Boolean(onChange && !point && (bar.canResizeStart ?? bar.editable));
  const resizeEnd = Boolean(onChange && !point && (bar.canResizeEnd ?? bar.editable));

  const startGesture = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0 || cancelRef.current) return;
    const element = e.currentTarget;
    const layer = element.parentElement;
    const doc = element.ownerDocument;
    const win = doc.defaultView;
    if (!layer) return;

    const edge = (e.target as HTMLElement).dataset.secondaryResize;
    const mode = edge === "start" && resizeStart ? "start"
      : edge === "end" && resizeEnd ? "end" : move ? "move" : null;
    if (!mode) return;

    e.stopPropagation();
    const { pointerId, pointerType, clientX, clientY } = e;
    pendingRef.current?.();
    const pending = armPointerGesture(
      { pointerId, pointerType, clientX, clientY },
      (anchorX) => {
        const anchorDate = props.current.origin +
          (anchorX - layer.getBoundingClientRect().left) * msPerPixel;
        const requestedStep = bar.stepMs ?? defaultStepMs;
        const step = Number.isFinite(requestedStep) && requestedStep > 0 ? requestedStep : defaultStepMs;
        const minimum = Math.min(source.end - source.start, Math.max(0, bar.minimumDurationMs ?? 0));
        const maxEnd = bar.maxEndDate ? dayjs(bar.maxEndDate).valueOf() : NaN;
        const endLimit = Number.isFinite(maxEnd) ? Math.max(source.end, maxEnd) : Infinity;
        const unsuppress = pointerType === "mouse" ? undefined : suppressTouchScroll(doc);
        let latest = source;
        onDragChange(id);
        setDraft(source);

        const dateRangeAt = (x: number): Range => {
          const date = props.current.origin +
            (x - layer.getBoundingClientRect().left) * msPerPixel;
          const delta = Math.round((date - anchorDate) / step) * step;
          if (mode === "move") {
            const shift = Math.min(delta, endLimit - source.end);
            return { start: source.start + shift, end: source.end + shift };
          }
          if (mode === "start") {
            return { start: Math.min(source.start + delta, source.end - minimum), end: source.end };
          }
          return {
            start: source.start,
            end: Math.min(endLimit, Math.max(source.start + minimum, source.end + delta)),
          };
        };

        function update(ev: PointerEvent) {
          if (ev.pointerId !== pointerId) return;
          latest = dateRangeAt(ev.clientX);
          setDraft(latest);
        }

        function finish(ev: PointerEvent) {
          if (ev.pointerId !== pointerId) return;
          if (ev.type === "pointerup") latest = dateRangeAt(ev.clientX);
          cleanup();
          if (ev.type === "pointerup" && (latest.start !== source.start || latest.end !== source.end)) {
            props.current.onChange?.(id, {
              startDate: dayjs(latest.start).toISOString(),
              endDate: dayjs(latest.end).toISOString(),
            });
          }
        }

        function escape(ev: KeyboardEvent) {
          if (ev.key === "Escape") cleanup();
        }

        function cleanup() {
          doc.removeEventListener("pointermove", update);
          doc.removeEventListener("pointerup", finish);
          doc.removeEventListener("pointercancel", finish);
          doc.removeEventListener("keydown", escape);
          win?.removeEventListener("blur", cleanup);
          unsuppress?.();
          cancelRef.current = undefined;
          onDragChange(null);
          setDraft(null);
        }

        doc.addEventListener("pointermove", update);
        doc.addEventListener("pointerup", finish);
        doc.addEventListener("pointercancel", finish);
        doc.addEventListener("keydown", escape);
        win?.addEventListener("blur", cleanup);
        cancelRef.current = cleanup;
      },
      doc
    );
    pendingRef.current = pending;
  };

  return (
    <div
      className={[
        "gantt-secondary-bar",
        point && "point",
        (move || resizeStart || resizeEnd) && "editable",
        bar.className,
      ].filter(Boolean).join(" ")}
      data-secondary-task-id={id}
      title={bar.label}
      aria-label={bar.label}
      onPointerDown={startGesture}
      onClick={(e) => e.stopPropagation()}
      style={{
        left: visualLeft,
        top,
        width,
        height,
        backgroundColor: bar.color,
        cursor: move ? "grab" : resizeStart || resizeEnd ? "ew-resize" : undefined,
      }}
    >
      <span className="gantt-secondary-caption">{bar.caption ?? bar.label}</span>
      {resizeStart && <span className="gantt-secondary-resize" data-secondary-resize="start" />}
      {resizeEnd && <span className="gantt-secondary-resize" data-secondary-resize="end" />}
    </div>
  );
}
