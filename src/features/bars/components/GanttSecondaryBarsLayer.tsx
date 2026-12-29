import { useState } from "react";
import GanttSecondaryBarView from "./GanttSecondaryBar";
import type { GanttSecondaryBar, GanttSecondaryBarChange } from "features/bars/types";
import type { GanttRow } from "features/rows/utils/rows";
import { msPerPx } from "features/timeline/utils/viewport";
import { GANTT_SCALE_CONFIG } from "shared/constants";
import { useGanttStore } from "shared/context";
import type { GanttGeometry } from "shared/types";
import type { VirtualItem } from "shared/virtual/window";

interface Props {
  rows: GanttRow[];
  virtualItems: VirtualItem[];
  isBarVisible: (left: number, width: number) => boolean;
  geometry: GanttGeometry;
  secondaryBars: Readonly<Record<string, GanttSecondaryBar | undefined>>;
  onSecondaryBarChange?: GanttSecondaryBarChange;
}

export default function GanttSecondaryBarsLayer({
  rows,
  virtualItems,
  isBarVisible,
  geometry,
  secondaryBars,
  onSecondaryBarChange,
}: Props) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const ticks = useGanttStore((store) => store.bottomRowCells);
  const scale = useGanttStore((store) => store.selectedScale);
  const origin = ticks[0]?.startDate.valueOf();
  const lastTick = ticks.at(-1);
  if (origin === undefined || !lastTick) return null;

  const msPerPixel = msPerPx(scale);
  const defaultStepMs = GANTT_SCALE_CONFIG[scale].basePxPerDragStep * msPerPixel;
  const timelineWidth = (lastTick.startDate.valueOf() - origin) / msPerPixel + lastTick.widthPx;
  const visibleRowIndexes = new Set(virtualItems.map((item) => item.index));
  const draggedIndex = draggedId === null ? -1
    : rows.findIndex((row) => row.tasks.some((task) => task.id === draggedId));
  if (draggedIndex >= 0) visibleRowIndexes.add(draggedIndex);

  return (
    <div className="gantt-secondary-bars">
      {[...visibleRowIndexes].flatMap((rowIndex) =>
        rows[rowIndex]?.tasks.map((task) => {
          const bar = secondaryBars[task.id];
          if (!bar) return null;

          const primaryHeight = task.isSummary ? geometry.summaryBarHeight : geometry.barHeight;
          const available = (geometry.rowHeight - primaryHeight) / 2 - 3;
          const height = Math.max(1, Math.min(20, available));
          const top = Math.max(rowIndex * geometry.rowHeight, (rowIndex + 1) * geometry.rowHeight - height - 3);
          return (
            <GanttSecondaryBarView
              key={task.id}
              id={task.id}
              bar={bar}
              origin={origin}
              msPerPixel={msPerPixel}
              defaultStepMs={defaultStepMs}
              timelineWidth={timelineWidth}
              top={top}
              height={height}
              isVisible={isBarVisible}
              onDragChange={setDraggedId}
              onChange={onSecondaryBarChange}
            />
          );
        }) ?? []
      )}
    </div>
  );
}
