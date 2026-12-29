import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes } from "react";
import { useGanttStoreApi } from "shared/context";
import type { Task, TaskTransformed } from "shared/task";
import { normalizeProgress } from "shared/task";

export function useBarProgress(
  task: TaskTransformed,
  recorded: number | null,
  editable: boolean,
  onTasksChange?: (tasks: Task[]) => void
) {
  const store = useGanttStoreApi();
  const [draft, setDraft] = useState<number | null>(null);
  const gesture = useRef<{ id: number; initialX: number; value: number } | null>(null);
  const progress = (editable ? draft : null) ?? recorded;

  useLayoutEffect(() => {
    if (!editable) return;
    return () => {
      if (!gesture.current) return;
      gesture.current = null;
      setDraft(null);
    };
  }, [editable]);

  const commit = (progress: number) => {
    const tasks = store.getState().rawTasks;
    const current = tasks.find((entry) => entry.id === task.id);
    if (!current || normalizeProgress(current.progress) === progress) return;
    const updated = tasks.map((entry) =>
      entry === current ? { ...entry, progress } : entry
    );
    store.setState({ rawTasks: updated });
    onTasksChange?.(updated);
  };

  const cancel = () => {
    gesture.current = null;
    setDraft(null);
  };

  if (!editable) return { progress };
  const value = progress ?? 0;

  const readPointer = (target: HTMLElement, clientX: number) => {
    const current = gesture.current;
    const width = target.parentElement?.getBoundingClientRect().width;
    if (!current || !width) return null;
    return Math.min(100, Math.max(0, Math.round(
      current.value + (clientX - current.initialX) * 100 / width
    )));
  };

  const handle: HTMLAttributes<HTMLSpanElement> = {
    role: "slider",
    tabIndex: 0,
    "aria-label": `Progress for ${task.name}`,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-valuenow": value,
    "aria-valuetext": `${value}%`,
    style: { "--gantt-progress-position": `${value}%` } as CSSProperties,
    onPointerDown(event) {
      event.stopPropagation();
      if (!event.isPrimary || event.button !== 0 || gesture.current) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      gesture.current = { id: event.pointerId, initialX: event.clientX, value };
    },
    onPointerMove(event) {
      if (event.pointerId !== gesture.current?.id) return;
      setDraft(readPointer(event.currentTarget, event.clientX));
    },
    onPointerUp(event) {
      if (event.pointerId !== gesture.current?.id) return;
      const value = readPointer(event.currentTarget, event.clientX);
      const moved = event.clientX !== gesture.current.initialX;
      cancel();
      if (moved && value !== null) commit(value);
    },
    onPointerCancel(event) {
      if (event.pointerId === gesture.current?.id) cancel();
    },
    onLostPointerCapture(event) {
      if (event.pointerId === gesture.current?.id) cancel();
    },
    onClick(event) {
      event.stopPropagation();
    },
    onDoubleClick(event) {
      event.stopPropagation();
    },
    onKeyDown(event) {
      const values: Record<string, number> = {
        ArrowDown: value - 1,
        ArrowLeft: value - 1,
        ArrowRight: value + 1,
        ArrowUp: value + 1,
        Home: 0,
        End: 100,
      };
      if (event.key === "Escape" && gesture.current) {
        event.stopPropagation();
        cancel();
        return;
      }
      const next = values[event.key];
      if (!Object.prototype.hasOwnProperty.call(values, event.key) || gesture.current) return;
      event.preventDefault();
      event.stopPropagation();
      commit(Math.min(100, Math.max(0, Math.round(next))));
    },
  };
  return { progress, handle };
}
