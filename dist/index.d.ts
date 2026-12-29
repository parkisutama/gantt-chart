import { ForwardRefExoticComponent } from 'react';
import { ReactNode } from 'react';
import { RefAttributes } from 'react';

/** Builds the normalized `TaskTree` from each task's `parentId`; a cut link is not reported. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare function buildTaskTree(tasks: TaskNode[]): TaskTree;

/** The default calendar: every day counts, so arithmetic through it is plain calendar arithmetic. See https://gantt.jaeungkim.com/docs/ref/core-calendar */
export declare const CALENDAR_DAYS: WorkingCalendar;

/** The subtree's ids, root first and breadth first; an id that is not in the tree yields an empty array. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare function collectSubtreeIds(tasks: TaskNode[], rootId: string, tree?: TaskTree): string[];

/** A calendar that skips weekends and holidays (default Mon-Fri, no holidays). See https://gantt.jaeungkim.com/docs/ref/core-calendar */
export declare function createWorkingCalendar(options?: WorkingCalendarOptions): WorkingCalendar;

/** Which bar ends a dependency joins, the predecessor's first: F is finish, S is start. See https://gantt.jaeungkim.com/docs/ref/task */
export declare type DependencyType = 'FS' | 'SS' | 'FF' | 'SF';

/** The span the timeline renders, as `onRangeChange` reports it. See https://gantt.jaeungkim.com/docs/timeline */
export declare interface GanttDateRange {
    /** Start of the first cell. */
    start: Date;
    /** End of the last cell, exclusive: the instant a next cell would start. */
    end: Date;
}

/** A link the user drew or chose to delete, passed to `onDependencyCreate` or `onDependencyDelete` before it is applied. See https://gantt.jaeungkim.com/docs/dependencies */
export declare interface GanttDependencyChange {
    /** The task the link starts from, which the successor's `dependencies` entry stores as `targetId`. */
    predecessorId: string;
    /** The task whose `dependencies` gains the entry, or on delete loses every entry naming `predecessorId`. */
    successorId: string;
    /** The predecessor's edge, then the successor's: `S` for start, `F` for finish, so finish-to-start is `FS`. */
    type: DependencyType;
}

/** Opening and closing the detail panel from outside the chart. */
export declare interface GanttDetailApi {
    /** Opens the detail panel on a task; unknown ids and a panel-less chart (no `renderDetail`/`showDetail`) are ignored. */
    openDetail: (taskId: string) => void;
    /** Closes the detail panel; a no-op while it is already closed. */
    closeDetail: () => void;
}

/** Draws the detail panel's body in place of the built-in fields and close button. See https://gantt.jaeungkim.com/docs/ref/renderers */
export declare type GanttDetailRenderer = (props: GanttDetailRenderProps) => ReactNode;

/** What `renderDetail` receives for the open task. See https://gantt.jaeungkim.com/docs/ref/renderers */
export declare interface GanttDetailRenderProps {
    /** The open task, as the chart laid it out. */
    task: TaskTransformed;
    /** Closes the panel; with `detailTaskId` controlled it only calls `onDetailChange(null)`. */
    close: () => void;
    /** The scale the timeline shows. */
    scale: GanttScaleKey;
    /** Merges a patch into the open task, in the chart and through `onTasksChange`; no permission check or date bound applies. */
    update: (patch: Partial<Omit<Task, 'id'>>) => void;
}

/** The `formats` prop: label overrides per scale, which win over `locale` and the built-in labels. See https://gantt.jaeungkim.com/docs/ref/scales */
export declare type GanttFormatOverrides = Partial<Record<GanttScaleKey, GanttScaleFormat>>;

/** Imperative API exposed through the ref. See https://gantt.jaeungkim.com/docs/ref/handle */
export declare interface GanttHandle extends GanttScrollApi, GanttDetailApi, GanttTaskCreateApi {
}

/** The chart-wide interaction props as one type (there is no `interaction` prop); a task's own field of the same name wins. See https://gantt.jaeungkim.com/docs/ref/interaction-config */
export declare interface GanttInteractionConfig {
    /** Blocks every edit on every task (default false). Any `allowX` flag or a task's own `readOnly` beats it, and it never blocks reordering. */
    readOnly?: boolean;
    /** Dragging a bar along the timeline; allowed unless `readOnly`. */
    allowMove?: boolean;
    /** Dragging either bar edge and editing the detail panel's dates; allowed unless `readOnly`, never on a summary row. */
    allowResize?: boolean;
    /** Editing progress in the detail panel, as bars have no progress handle; allowed unless `readOnly`, never on a summary row. */
    allowProgressChange?: boolean;
    /** Drawing a dependency from or onto a bar; allowed unless `readOnly`, and the task at each end must allow it. */
    allowLinkCreate?: boolean;
    /** Selecting and deleting a dependency arrow, where the successor's flag decides; allowed unless `readOnly`. */
    allowLinkDelete?: boolean;
    /** Drawing a task below the last row, the Add task button and `addTask()`; allowed unless `readOnly`, chart-wide only, and needs `onTaskCreate`. */
    allowTaskCreate?: boolean;
    /** Dragging a task-list row to a new position or parent; opt-in (default `false`), and never a row lane-mates share. A move rewrites `sequence`, and `parentId` on a re-parent. */
    allowReorder?: boolean;
    /** Earliest date a drag or a built-in detail-panel edit can reach, as an ISO string read in UTC. A task's own value wins. */
    minDate?: string;
    /** Latest date a drag or a built-in detail-panel edit can reach, as an ISO string read in UTC. A task's own value wins. */
    maxDate?: string;
}

/** Options `validateMove` and `moveTask` share. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare interface GanttMoveOptions {
    /** Whether the `parentId` hierarchy is on; off, depth comes from `sequence` and a reparent is refused. */
    hierarchy: boolean;
    /** Whether this task may be moved at all; `false` is refused as `"read-only"`, and left out, every task may. */
    canReorder?: (task: Task) => boolean;
}

/** Why a move was refused; `validateMove` returns null for an allowed one. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare type GanttMoveRejection = "unknown-task" | "unknown-parent" | "read-only" | "cycle" | "reparent-disabled" | "no-op";

/** Props of `ReactGanttChart`, every one optional. See https://gantt.jaeungkim.com/docs/ref/props */
export declare interface GanttProps extends GanttInteractionConfig {
    /** Task data (default `[]`). Applied only when its contents change, so a new array with equal contents is ignored. */
    tasks?: Task[];
    /** Called with the whole updated array after every committed edit, which the chart has already applied. */
    onTasksChange?: (updatedTasks: Task[]) => void;
    /** Displays the recorded percentage on task bars (default false). */
    showProgressLabel?: boolean;
    /** Enables direct progress editing on task bars where `allowProgressChange` permits it (default false). */
    editProgressOnBar?: boolean;
    /** Optional secondary ranges keyed by task ID. */
    secondaryBars?: Readonly<Record<string, GanttSecondaryBar | undefined>>;
    /** Receives a committed secondary range edit. The caller owns secondary bar state. */
    onSecondaryBarChange?: GanttSecondaryBarChange;
    /** Chart height, a number in px or any CSS length (default 600). A defined `style.height` wins. */
    height?: number | string;
    /** Chart width, a number in px or any CSS length (default `"100%"`). A defined `style.width` wins. */
    width?: number | string;
    /** Row height in px (default 38). Anything but a positive finite number keeps the default. */
    rowHeight?: number;
    /** Bar height in px (default 28, scaled with `rowHeight`), capped at `rowHeight - 4`. */
    barHeight?: number;
    /** `'light'`, `'dark'` or `'system'` (the OS setting); omitted, the host page's `color-scheme` decides. */
    theme?: GanttTheme;
    /** Scale the chart starts at (default `"month"`). Read once on mount; use `setScale` on the ref to change it later. */
    defaultScale?: GanttScaleKey;
    /** Called after every scale change from any source (`setScale`, `zoomToFit()`, Ctrl/Cmd + wheel), but not on mount. */
    onScaleChange?: (scale: GanttScaleKey) => void;
    /** Extra class name on the root element, after `gantt-container`. */
    className?: string;
    /** Inline style for the root element, where `--gantt-*` tokens go as strings. A defined `height` or `width` beats the props. */
    style?: React.CSSProperties & {
        [token: `--${string}`]: string | undefined;
    };
    /** Shades non-working days and shows holiday names (default true). `workingCalendar` snapping does not depend on it. */
    showNonWorkingDays?: boolean;
    /** Worked weekdays as UTC day numbers, 0 = Sunday (default Mon-Fri). Compared by identity, so pass a stable array. */
    workingWeekdays?: number[];
    /** Days off on top of `workingWeekdays`, as `YYYY-MM-DD` strings or `Holiday` objects. Compared by identity, so pass a stable array. */
    holidays?: (string | Holiday)[];
    /** Where the chart opens, `"today"` or a date string, and where it opens again when an empty chart gets its first tasks. Once set, changing it does not scroll the chart. Omitted, it opens at `visibleStart` or at its earliest task. */
    initialScrollTo?: "today" | string;
    /** Pins the timeline's start to this ISO date instead of fitting the tasks; `infiniteScroll` then never extends that side. */
    visibleStart?: string;
    /** Pins the timeline's end to this ISO date instead of fitting the tasks; `infiniteScroll` then never extends that side. */
    visibleEnd?: string;
    /** BCP 47 tag for every date label via `Intl.DateTimeFormat`, e.g. `"ko-KR"`. Omitted or unusable, the built-in English labels are used. */
    locale?: string;
    /** Per-scale `tick`, `header` and `tooltip` label overrides. They win over `locale`, and the `Date` they get is meant to be read in UTC. */
    formats?: GanttFormatOverrides;
    /** First day of the week, 0 = Sunday to 6 = Saturday. Set, the week scale's top header groups by week instead of by month. */
    firstDayOfWeek?: number;
    /** Shows the task-list pane on the left (default false). It lists names only; per-task detail belongs in `renderDetail`. */
    showTaskList?: boolean;
    /** Prints each row's `sequence` in a leading column of the task list (default false). */
    showRowNumbers?: boolean;
    /** Builds a tree from `parentId` (default false). Parents become summary rows that roll up dates and progress and drag their subtree. */
    hierarchy?: boolean;
    /** Ids of collapsed parents. Given, the chart shows exactly this list and only reports toggles through `onCollapsedChange`. */
    collapsedIds?: string[];
    /** Initial collapsed ids when `collapsedIds` is not given (default `[]`). Read once on mount. */
    defaultCollapsedIds?: string[];
    /** Called with the new collapsed ids on every change, controlled or not. Dropping a row into a collapsed parent expands it too. */
    onCollapsedChange?: (collapsedIds: string[]) => void;
    /** Called with a drawn link before it is applied. Return `false` to reject it; self-links, duplicates and cycles never reach it. */
    onDependencyCreate?: (change: GanttDependencyChange) => boolean | void;
    /** Called with the arrow being deleted before it is removed. Return `false` to keep it. */
    onDependencyDelete?: (change: GanttDependencyChange) => boolean | void;
    /** Called with a draft range from the "Add task" button, `addTask()` or a drag below the last row. The chart adds no task itself. */
    onTaskCreate?: (draft: GanttTaskDraft) => void;
    /** Called with a row move before it is applied. Return `false` synchronously to reject it; moves the chart refuses never reach it. */
    onTaskMove?: (change: GanttTaskMoveChange) => boolean | void;
    /** Fires on a bar or task-list row click, but not on the click that ends a drag. */
    onTaskClick?: (task: TaskTransformed, event: React.MouseEvent) => void;
    /** Fires on a bar or row double click. The two clicks that make it up still fire `onTaskClick`. */
    onTaskDoubleClick?: (task: TaskTransformed, event: React.MouseEvent) => void;
    /** Fires when the selection changes, with `null` on an empty-timeline click. Passing it turns selection on. */
    onTaskSelect?: (task: TaskTransformed | null) => void;
    /** Whether a bar or row click selects its task. Omitted, selection is on when `onTaskSelect` is given or the detail panel is on. */
    selectable?: boolean;
    /** Renders the detail panel's body and turns the panel on (default: the built-in field list). It gets `task`, `close`, `scale` and `update`. */
    renderDetail?: GanttDetailRenderer;
    /** Docks a detail panel that a bar or row click opens (default `renderDetail !== undefined`). It also turns selection on unless `selectable` is set. */
    showDetail?: boolean;
    /** Id of the task whose panel is open, `null` for closed. Given, the panel is controlled and clicks only report through `onDetailChange`. */
    detailTaskId?: string | null;
    /** Called on every open and close, controlled or not. Not called when the open task leaves `tasks`, which closes the panel silently. */
    onDetailChange?: (task: TaskTransformed | null) => void;
    /** Shows a bar's hover card (default true). The dates written in the header during a drag show either way. */
    showTooltip?: boolean;
    /** Lets Ctrl/Cmd + wheel step through the scales (default false), keeping the date under the cursor in place. */
    zoomOnWheel?: boolean;
    /** Grows the rendered range about a viewport at a time as a scroll nears either end (default false). A scale change resets it. */
    infiniteScroll?: boolean;
    /** Called with the rendered date range when the timeline first renders and whenever it changes. */
    onRangeChange?: (range: GanttDateRange) => void;
    /** Scrolls the timeline when a bar drag reaches a viewport edge (default true). */
    autoScrollOnDrag?: boolean;
    /** Snaps a bar drag's result forward off non-working days from `workingWeekdays` and `holidays` (default false). Bars still span them. */
    workingCalendar?: boolean;
}

/** One rendered row: one task, or several sharing a `lane`. See https://gantt.jaeungkim.com/docs/ref/rows */
export declare interface GanttRow {
    /** Stable key - the ids on the row, joined with "+" */
    id: string;
    /** The row's tasks, never empty; each one's `order` is rewritten to the 1-based row number */
    tasks: TaskTransformed[];
    /** Indentation level, 0-based, taken from the row's first task */
    depth: number;
}

/** Replaces one scale's labels; each function gets a `Date` to read in UTC, and a slot left out keeps the locale or built-in label. See https://gantt.jaeungkim.com/docs/ref/scales */
export declare interface GanttScaleFormat {
    /** Bottom header row, one label per cell. */
    tick?: (date: Date) => string;
    /** Top header row, one label per group; neighbouring groups that get the same label merge into one cell. */
    header?: (date: Date) => string;
    /** Every other date the chart prints: the bar's hover card, the header's drag readout and the detail panel's read-only Start and End. */
    tooltip?: (date: Date) => string;
}

/** Timeline zoom level, listed finest first; the chart starts at `'month'` unless `defaultScale` names another. See https://gantt.jaeungkim.com/docs/ref/scales */
export declare type GanttScaleKey = 'day' | 'week' | 'month' | 'quarter' | 'year';

/** The scroll and zoom methods of `GanttHandle`, the object a chart `ref` receives. See https://gantt.jaeungkim.com/docs/ref/handle */
export declare interface GanttScrollApi {
    /** Scrolls horizontally to a date; a date outside the rendered timeline is ignored. */
    scrollToDate: (date: string | Date, options?: GanttScrollOptions) => void;
    /** Scrolls horizontally to the current time; ignored while today is outside the rendered timeline. */
    scrollToToday: (options?: GanttScrollOptions) => void;
    /** Scrolls to a task's bar, and vertically only when its row is off screen; a task no row shows, such as one under a collapsed parent, is ignored. */
    scrollToTask: (taskId: string, options?: GanttScrollOptions) => void;
    /** Switches the scale, keeping the centre date centred; an unknown key is ignored. */
    setScale: (scale: GanttScaleKey) => void;
    /** Switches to the finest scale the tasks fit at and pins the earliest start to the left edge; no-op with no tasks. */
    zoomToFit: () => void;
    /** Returns the chart's scroll container element, or `null` while the chart is not mounted. */
    getScrollElement: () => HTMLDivElement | null;
}

/** Options for `scrollToDate`, `scrollToToday` and `scrollToTask`. See https://gantt.jaeungkim.com/docs/ref/handle */
export declare interface GanttScrollOptions {
    /** Animates the scroll (default `true`); `false`, or a user preference for reduced motion, makes it instant, and so does `infiniteScroll` near the start of the timeline. */
    smooth?: boolean;
    /** Where the target lands horizontally: the left edge of the timeline area, or its centre (default `"center"`). */
    align?: "start" | "center";
}

/** An optional second range drawn beneath the primary bar of the same task. */
export declare interface GanttSecondaryBar extends GanttSecondaryDates {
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

export declare type GanttSecondaryBarChange = (taskId: string, dates: GanttSecondaryDates) => void;

/** Dates on a task's secondary bar, in the same UTC coordinate system as the primary bar. */
export declare interface GanttSecondaryDates {
    startDate: string;
    endDate: string;
}

/** Proposing a new task from outside the chart. */
export declare interface GanttTaskCreateApi {
    /** Sends a one-tick draft at today (the middle of the view while today is off the timeline) to `onTaskCreate`, as the "Add task" button does; no-op without it or while `allowTaskCreate` resolves false. */
    addTask: () => void;
}

/** The range `onTaskCreate` receives from a draw below the last row, the Add task button or `addTask()`; the chart adds no task itself. See https://gantt.jaeungkim.com/docs/task-creation */
export declare interface GanttTaskDraft {
    /** Start of the first tick covered on the current scale, as a UTC ISO string; `minDate` is not applied. */
    startDate: string;
    /** End of the last tick covered, as a UTC ISO string; exclusive, so a one-tick draft ends where the next tick starts. `maxDate` is not applied. */
    endDate: string;
}

/** Where a task is going: a parent, and a slot among that parent's children. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare interface GanttTaskMove {
    /** The task to move; its subtree moves with it. */
    taskId: string;
    /** New parent, null for the root level. */
    toParentId: string | null;
    /** Slot among the new parent's children, counted in the list as it stands after the move; out-of-range values clamp. */
    toIndex: number;
}

/** The move as applied, with the clamped `toIndex`; `afterId`/`beforeId` give the same slot for a position-based API. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare interface GanttTaskMoveChange extends GanttTaskMove {
    /** Parent before the move, null for the root level. */
    fromParentId: string | null;
    /** Slot among that parent's children before the move. */
    fromIndex: number;
    /** Sibling the task now follows; null when it is the first child. */
    afterId: string | null;
    /** Sibling the task now precedes; null when it is the last child. */
    beforeId: string | null;
}

/** Chart palette: `'system'` follows the OS setting, and leaving `theme` unset follows the host page's `color-scheme`. See https://gantt.jaeungkim.com/docs/ref/scales */
export declare type GanttTheme = 'light' | 'dark' | 'system';

/** A day off beyond the weekend, shaded on the day, week and month scales; a bare `YYYY-MM-DD` string is one with no label. See https://gantt.jaeungkim.com/docs/ref/scales */
export declare interface Holiday {
    /** First day off as UTC `YYYY-MM-DD`; an entry whose date does not parse is dropped. */
    date: string;
    /** Inclusive last day, capped at 366 days in all; one before `date` or unparseable leaves a single day. */
    endDate?: string;
    /** Written in the tick row over the band when the band is 44px or wider, otherwise shown on hover. */
    label?: string;
    /** Any CSS color, tinted at 14% in place of the usual non-working shade. */
    color?: string;
}

/** Applies a move, renumbering every `sequence` from the row order that results; null when `validateMove` refuses it. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare function moveTask(tasks: Task[], move: GanttTaskMove, options: GanttMoveOptions): {
    /** Every task in input order; unchanged ones keep their identity, and only the moved task's `parentId` can change. */
    tasks: Task[];
    /** The move as applied. */
    change: GanttTaskMoveChange;
} | null;

/** Gantt chart component. Creates a store per instance, so two charts on one page cannot share state. */
export declare const ReactGanttChart: ForwardRefExoticComponent<GanttProps & RefAttributes<GanttHandle>>;

/** The tasks with every parent recomputed as a summary row: dates always span its children, and a missing progress becomes their duration-weighted average. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare function rollUpTasks(tasks: Task[], tree?: TaskTree): Task[];

/** Sorts a copy of the tasks by `sequence`, comparing segments as numbers; this is the chart's row order before lanes pack rows. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare function sortTasksBySequence<T extends Pick<Task, "sequence">>(tasks: T[]): T[];

/** One task in the `tasks` prop; the first six fields are required. See https://gantt.jaeungkim.com/docs/ref/task */
export declare interface Task {
    /** Unique id that `parentId`, `dependencies` and the callbacks refer to; uniqueness is not checked. */
    id: string;
    /** Label shown in the task list, on the bar and in its tooltip. */
    name: string;
    /** Start, as any string `dayjs.utc()` parses; a date-only value is midnight UTC. */
    startDate: string;
    /** End, in the same format; it is an instant, so a date-only end leaves that day out. Equal to `startDate`, it draws a milestone. */
    endDate: string;
    /** Parent's id, null for a root; the chart reads it only with `hierarchy` on, and an unknown parent or a cycle makes the task a root. */
    parentId: string | null;
    /** Row order as a dotted path ("2.1" is the first child of "2"); segments compare as numbers, so 1.10 follows 1.2. */
    sequence: string;
    /** Progress 0-100 (%), clamped to that range; omitted means no progress display, except on a summary row, which rolls it up from its children. */
    progress?: number;
    /** Bar color (any CSS color); the hover shade, progress fill and label color derive from it, and with `progress` set, the unfinished part may be lighter than this color. Omitted, the `--gantt-*` tokens decide. */
    color?: string;
    /** Extra class name put on this task's bar and its task-list row. */
    className?: string;
    /** Lane this task shares a row with; lane-mates draw side by side, and overlaps stack onto extra rows. */
    lane?: string;
    /** The tasks this one waits on, each drawn as an arrow into this bar. */
    dependencies?: TaskDependency[];
    /** Blocks every gesture on this task and its detail-panel edits, and overrides the chart's props; the task's own `allowX` flags still win. */
    readOnly?: boolean;
    /** Allows or blocks dragging this bar along the timeline. Overrides `readOnly` and the chart's props. */
    allowMove?: boolean;
    /** Allows or blocks resizing this bar and editing its dates in the detail panel. Overrides `readOnly` and the chart's props, but a summary row never resizes. */
    allowResize?: boolean;
    /** Allows or blocks editing this task's progress in the detail panel. Overrides `readOnly` and the chart's props, but a summary row's progress is never editable. */
    allowProgressChange?: boolean;
    /** Allows or blocks drawing a dependency from or onto this bar. Overrides `readOnly` and the chart's props. */
    allowLinkCreate?: boolean;
    /** Allows or blocks selecting and deleting the arrows of this task's own `dependencies`. Overrides `readOnly` and the chart's props. */
    allowLinkDelete?: boolean;
    /** Allows or blocks dragging this row to a new position or parent. Opt-in: off unless this or the chart's `allowReorder` turns it on. */
    allowReorder?: boolean;
    /** Earliest date (ISO string) this bar may be dragged or edited to. Overrides the chart's `minDate`. */
    minDate?: string;
    /** Latest date (ISO string) this bar may be dragged or edited to. Overrides the chart's `maxDate`. */
    maxDate?: string;
}

/** One entry of a task's `dependencies`: a predecessor the task waits on, and how the two link. See https://gantt.jaeungkim.com/docs/ref/task */
export declare interface TaskDependency {
    /** The predecessor's id; an id that is not in `tasks` draws no arrow. */
    targetId: string;
    /** Which bar ends the arrow joins; a value outside the four draws no arrow. */
    type: DependencyType;
}

/** The minimum a task needs for the tree math - TaskTransformed fits as-is */
declare type TaskNode = Pick<Task, "id" | "parentId">;

/** A `Task` plus the layout the chart computed, as the click, select and detail callbacks receive it; output only, so edit `tasks` instead. See https://gantt.jaeungkim.com/docs/ref/task */
export declare interface TaskTransformed extends Task {
    /** Bar's left edge in px from the timeline's start; `0` while the timeline has no cells or the task has no dates. */
    barLeft: number;
    /** Bar width in px, at least `1`; `0` while the timeline has no cells or the task has no dates. */
    barWidth: number;
    /** Nesting level, `0` at the root: from the `parentId` chain with `hierarchy` on, from the `sequence` path otherwise. */
    depth: number;
    /** 1-based row number, shared by tasks packed onto one row; in the copy `onDetailChange` and `renderDetail` receive, it equals `originalOrder`. */
    order: number;
    /** 1-based position in `sequence` order, before lanes or collapsed parents change the rows. */
    originalOrder: number;
    /** Whether the task has children while `hierarchy` is on; its dates roll up, so resize and progress editing are off and a move takes the subtree along. */
    isSummary?: boolean;
}

/** A normalized tree built from `parentId`: orphans, self-references and cycles lose their parent link and become roots. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare interface TaskTree {
    /** Parent id -> child ids, in input order; a leaf has no key. */
    childIds: Map<string, string[]>;
    /** Task id -> normalized parent id, null for a root, an orphan or a cycle. */
    parentOf: Map<string, string | null>;
    /** Task id -> depth, 0 for a root. */
    depthOf: Map<string, number>;
    /** Root ids, in input order; `childIds` has no key for this sibling list. */
    rootIds: string[];
}

/** Whether a move can be applied: null when it can, otherwise the reason it cannot. See https://gantt.jaeungkim.com/docs/ref/core-tree */
export declare function validateMove(tasks: Task[], move: GanttTaskMove, options: GanttMoveOptions): GanttMoveRejection | null;

/** Day arithmetic that can skip non-working days. See https://gantt.jaeungkim.com/docs/ref/core-calendar */
export declare interface WorkingCalendar {
    /** False for the default calendar (every day counts). */
    readonly skipsNonWorkingDays: boolean;
    /** Whether the date counts as a working day; always true for the default calendar. */
    isWorkingDay(date: Date): boolean;
    /** Moves `days` days forward (or backward), skipping non-working days. */
    addDays(date: Date, days: number): Date;
    /** Days from `from` to `to`, counted the same way `addDays` moves. Signed. */
    daysBetween(from: Date, to: Date): number;
    /** The date itself when it is a working day, otherwise the next one (time of day kept). */
    snapForward(date: Date): Date;
}

/** Which days `createWorkingCalendar` counts as working. See https://gantt.jaeungkim.com/docs/ref/core-calendar */
export declare interface WorkingCalendarOptions {
    /** Working weekdays as UTC day numbers, 0 = Sunday (default Mon-Fri). */
    workingWeekdays?: number[];
    /** Non-working dates as UTC `YYYY-MM-DD` strings, matched exactly (default none). */
    holidays?: string[];
}

export { }
