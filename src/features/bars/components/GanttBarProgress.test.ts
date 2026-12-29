// @vitest-environment happy-dom
import { createElement } from "react";
import { expect, it, vi } from "vitest";
import Gantt from "Gantt";
import type { Task } from "core/types";
import { keydown, pointer, render } from "shared/testing/dom";

const task: Task = {
  id: "design",
  name: "Design",
  startDate: "2026-09-01",
  endDate: "2026-09-07",
  parentId: null,
  sequence: "1",
  progress: 40,
};

it("previews drag progress and commits once without moving the task", async () => {
  const onTasksChange = vi.fn<(tasks: Task[]) => void>();
  const { host } = await render(createElement(Gantt, {
    tasks: [task],
    showProgressLabel: true,
    editProgressOnBar: true,
    onTasksChange,
  }));
  const handle = host.querySelector<HTMLElement>('[role="slider"]')!;
  vi.spyOn(handle.parentElement!, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(10, 20, 100, 28));
  handle.setPointerCapture = vi.fn();

  await pointer("pointerdown", handle, 50, 40);
  await pointer("pointermove", handle, 75, 40);
  expect(handle.getAttribute("aria-valuenow")).toBe("65");
  expect(host.querySelector(".gantt-progress-label")?.textContent?.trim()).toBe("65%");
  expect(onTasksChange).not.toHaveBeenCalled();
  await pointer("pointerup", handle, 75, 40);
  expect(onTasksChange).toHaveBeenCalledExactlyOnceWith([{ ...task, progress: 65 }]);

  await pointer("pointerdown", handle, 75, 40);
  await pointer("pointermove", handle, 100, 40);
  await pointer("pointercancel", handle, 100, 40);
  expect(handle.getAttribute("aria-valuenow")).toBe("65");
  expect(onTasksChange).toHaveBeenCalledTimes(1);
});

it("supports keyboard endpoints and keeps read-only tasks free of edit handles", async () => {
  const onTasksChange = vi.fn<(tasks: Task[]) => void>();
  const { host } = await render(createElement(Gantt, {
    tasks: [
      { ...task, progress: undefined },
      { ...task, id: "read-only", sequence: "2", readOnly: true },
    ],
    editProgressOnBar: true,
    onTasksChange,
  }));
  const handle = host.querySelector<HTMLElement>("[data-task-id='design'] [role='slider']")!;
  expect(host.querySelector("[data-task-id='read-only'] [role='slider']")).toBeNull();
  await keydown("End", handle);
  await keydown("Home", handle);
  expect(onTasksChange.mock.calls.map(([tasks]) => tasks[0].progress)).toEqual([100, 0]);
});

it("cancels the preview when progress editing is disabled during a drag", async () => {
  const onTasksChange = vi.fn<(tasks: Task[]) => void>();
  const chart = (editProgressOnBar: boolean) => createElement(Gantt, {
    tasks: [task],
    showProgressLabel: true,
    editProgressOnBar,
    onTasksChange,
  });
  const { host, rerender } = await render(chart(true));
  const slider = () => host.querySelector<HTMLElement>('[role="slider"]')!;
  const handle = slider();
  vi.spyOn(handle.parentElement!, "getBoundingClientRect")
    .mockReturnValue(new DOMRect(10, 20, 100, 28));
  handle.setPointerCapture = vi.fn();
  await pointer("pointerdown", handle, 50, 40);
  await pointer("pointermove", handle, 75, 40);
  expect(handle.getAttribute("aria-valuenow")).toBe("65");

  await rerender(chart(false));
  expect(slider()).toBeNull();
  expect(host.querySelector(".gantt-progress-label")?.textContent?.trim()).toBe("40%");
  await rerender(chart(true));
  const newHandle = slider();
  expect(newHandle.getAttribute("aria-valuenow")).toBe("40");
  newHandle.setPointerCapture = vi.fn();
  await pointer("pointerdown", newHandle, 50, 40);
  await pointer("pointerup", newHandle, 75, 40);
  expect(onTasksChange).toHaveBeenCalledExactlyOnceWith([{ ...task, progress: 65 }]);
});
