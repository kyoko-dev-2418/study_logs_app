import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useMonthlyChartData } from "./useMonthlyChartData";


beforeEach(() => {
  // 日時のモックを有効化
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026/07/13 12:00:00"));
});

afterEach(() => {
  // 実際の日時に戻す
  vi.useRealTimers();
});

vi.mock("../../context/useRecords", () => ({
  useStudyRecords: () => ({
    studyRecords: [
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "2",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
      },
      {
        id: "3",
        date: "2026-05-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "4",
        date: "2026-04-01",
        studyTime: 1.0,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "5",
        date: "2026-03-11",
        studyTime: 2.5,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "6",
        date: "2026-02-11",
        studyTime: 10,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "7",
        date: "2026-01-11",
        studyTime: 11,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "8",
        date: "2025-12-11",
        studyTime: 9,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "9",
        date: "2025-11-11",
        studyTime: 11,
        category: "frontEnd",
        memo: "",
      },
    ],
  }),
}));

describe("useMonthlyChartData", () => {
  it("月ごとの学習時間を集計できる", () => {
    const { result } = renderHook(() => useMonthlyChartData());
    expect(result.current).not.toBeNull();

    expect(result.current).toEqual([
      {
        date: "2025-07",
        label: "2025/7",
        value: 0,
      },
      {
        date: "2025-08",
        label: "2025/8",
        value: 0,
      },
      {
        date: "2025-09",
        label: "2025/9",
        value: 0,
      },
      {
        date: "2025-10",
        label: "2025/10",
        value: 0,
      },
      {
        date: "2025-11",
        label: "2025/11",
        value: 11,
      },
      {
        date: "2025-12",
        label: "2025/12",
        value: 9,
      },
      {
        date: "2026-01",
        label: "2026/1",
        value: 11,
      },
      {
        date: "2026-02",
        label: "2026/2",
        value: 10,
      },
      {
        date: "2026-03",
        label: "2026/3",
        value: 2.5,
      },
      {
        date: "2026-04",
        label: "2026/4",
        value: 1,
      },
      {
        date: "2026-05",
        label: "2026/5",
        value: 1.5,
      },
      {
        date: "2026-06",
        label: "2026/6",
        value: 0.5,
      },
      {
        date: "2026-07",
        label: "2026/7",
        value: 1,
      },
    ]);
  });
});
