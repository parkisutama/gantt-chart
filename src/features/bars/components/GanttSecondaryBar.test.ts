// @vitest-environment happy-dom
import { createElement } from "react";
import { expect, it, vi } from "vitest";
import Gantt from "Gantt";
import { msPerPx } from "features/timeline/utils/viewport";
import { keydown, pointer, render } from "shared/testing/dom";
import type { Task } from "core/types";

const day = 86_400_000;
const task: Task = {
  id: "task",
  name: "Task",
  sequence: "1",
  parentId: null,
  startDate: "2026-01-02",
  endDate: "2026-01-05",
};

it("includes secondary dates in the time range and commits only the secondary edit", async () => {
  const commit = vi.fn();
  const changeTasks = vi.fn();
  const rangeChange = vi.fn();
  const { host } = await render(createElement(Gantt, {
    tasks: [task],
    rowHeight: 80,
    barHeight: 26,
    onTasksChange: changeTasks,
    onRangeChange: rangeChange,
    onSecondaryBarChange: commit,
    secondaryBars: {
      task: { startDate: "2026-01-09", endDate: "2026-01-10", label: "Second range",
        editable: true, stepMs: day, maxEndDate: "2026-01-11" },
    },
  }));
  const bar = host.querySelector<HTMLElement>('[data-secondary-task-id="task"]')!;
  expect(bar.textContent).toBe("Second range");
  expect(rangeChange.mock.lastCall?.[0].end.valueOf()).toBeGreaterThan(Date.parse("2026-01-10"));
  await pointer("pointerdown", bar, 50, 0);
  await pointer("pointermove", document, 50 + day * 2 / msPerPx("month"), 0);
  expect(commit).not.toHaveBeenCalled();
  await pointer("pointerup", document, 50 + day * 2 / msPerPx("month"), 0);
  expect(commit).toHaveBeenCalledExactlyOnceWith("task", {
    startDate: "2026-01-10T00:00:00.000Z",
    endDate: "2026-01-11T00:00:00.000Z",
  });
  expect(changeTasks).not.toHaveBeenCalled();

  await pointer("pointerdown", bar, 50, 0);
  await keydown("Escape");
  await pointer("pointerup", document, 50 + day * 2 / msPerPx("month"), 0);
  expect(commit).toHaveBeenCalledTimes(1);
});

it("leaves secondary bars with collapsed tasks and does not require the task list", async () => {
  const child = { ...task, id: "child", parentId: "task", sequence: "1.1" };
  const config = {
    tasks: [task, child],
    hierarchy: true,
    showTaskList: false,
    secondaryBars: {
      child: { startDate: "2026-01-03", endDate: "2026-01-03", label: "Observation" },
    },
  };
  const { host, rerender } = await render(createElement(Gantt, config));
  expect(host.querySelector('[data-secondary-task-id="child"]')?.classList.contains("point")).toBe(true);
  await rerender(createElement(Gantt, { ...config, collapsedIds: ["task"] }));
  expect(host.querySelector('[data-secondary-task-id="child"]')).toBeNull();
});
