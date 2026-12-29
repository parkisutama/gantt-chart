import type { ReactNode } from "react";

/** The range `onTaskCreate` receives from a draw below the last row, the Add task button or `addTask()`; the chart adds no task itself. See https://gantt.jaeungkim.com/docs/task-creation */
export interface GanttTaskDraft {
  /** Start of the first tick covered on the current scale, as a UTC ISO string; `minDate` is not applied. */
  startDate: string;
  /** End of the last tick covered, as a UTC ISO string; exclusive, so a one-tick draft ends where the next tick starts. `maxDate` is not applied. */
  endDate: string;
}

/** Dates on a task's secondary bar, in the same UTC coordinate system as the primary bar. */
export interface GanttSecondaryDates {
  startDate: string;
  endDate: string;
}

/** An optional second range drawn beneath the primary bar of the same task. */
export interface GanttSecondaryBar extends GanttSecondaryDates {
  label?: string;
  /** Custom content inside the bar. Defaults to the plain-text label. */
  caption?: ReactNode;
  color?: string;
  className?: string;
  /** Allow moving the entire range. Defaults to `editable`. */
  canMove?: boolean;
  /** Allow changing the start. Defaults to `editable`. */
  canResizeStart?: boolean;
  /** Allow changing the end. Defaults to `editable`. */
  canResizeEnd?: boolean;
  /** Enable all three drag actions unless overridden individually. Default false. */
  editable?: boolean;
  /** Positive drag step in milliseconds. Defaults to the current time scale's step. */
  stepMs?: number;
  /** Minimum permitted resize duration in milliseconds. Defaults to zero. */
  minimumDurationMs?: number;
  /** Latest permitted end, expressed as a UTC date string. */
  maxEndDate?: string;
}

export type GanttSecondaryBarChange = (taskId: string, dates: GanttSecondaryDates) => void;
