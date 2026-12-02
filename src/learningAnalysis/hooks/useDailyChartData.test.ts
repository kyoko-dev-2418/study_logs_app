import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { useDailyChartData } from "./useDailyChartData";
import { useStudyRecords } from "../../context/useRecords";

beforeEach(() => {
  // 日時のモックを有効化
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026/07/13 12:00:00"));
});

afterEach(() => {
  // 実際の日時に戻す
  vi.useRealTimers();
});

// vi.mock("../../context/useRecords", () => ({
//   useStudyRecords: () => ({
//     studyRecords: [
//       {
//         id: "1",
//         date: "2026-07-09",
//         studyTime: 1,
//         category: "frontEnd",
//         memo: "",
//       },
//       {
//         id: "2",
//         date: "2026-07-10",
//         studyTime: 0.5,
//         category: "backEnd",
//         memo: "",
//       },
//       {
//         id: "3",
//         date: "2026-07-11",
//         studyTime: 1.5,
//         category: "frontEnd",
//         memo: "",
//       },
//     ],
//   }),
// }));

// describe("useDailyChartData", () => {
//   it("日ごとの学習時間を集計できる", () => {
//     const { result } = renderHook(() => useDailyChartData());
//     expect(result.current).not.toBeNull();

//     expect(result.current).toEqual([
//       {
//         date: "2026-07-06",
//         label: "7/6",
//         value: 0,
//       },
//       {
//         date: "2026-07-07",
//         label: "7/7",
//         value: 0,
//       },
//       {
//         date: "2026-07-08",
//         label: "7/8",
//         value: 0,
//       },
//       {
//         date: "2026-07-09",
//         label: "7/9",
//         value: 1,
//       },
//       {
//         date: "2026-07-10",
//         label: "7/10",
//         value: 0.5,
//       },
//       {
//         date: "2026-07-11",
//         label: "7/11",
//         value: 1.5,
//       },
//       {
//         date: "2026-07-12",
//         label: "7/12",
//         value: 0,
//       },
//       {
//         date: "2026-07-13",
//         label: "7/13",
//         value: 0,
//       },
//     ]);
//   });
// });

vi.mock("../../context/useRecords", () => ({
  useStudyRecords: vi.fn(),
}));

describe("useDailyChartDataのテスト", () => {
  // 2. 各テストの前にデフォルトの戻り値をセットする
  beforeEach(() => {
    vi.mocked(useStudyRecords).mockReturnValue({
      studyRecords: [
        {
          id: "1",
          date: "2026-07-09",
          studyTime: 1,
          category: "frontEnd",
          memo: "",
          userId: "1",
        },
        {
          id: "2",
          date: "2026-07-10",
          studyTime: 0.5,
          category: "backEnd",
          memo: "",
          userId: "1",
        },
        {
          id: "3",
          date: "2026-07-11",
          studyTime: 1.5,
          category: "frontEnd",
          memo: "",
          userId: "1",
        },
      ],
      setStudyRecords: vi.fn(),
    });
  });

  it("日付重複がない場合のテスト", () => {
    const { result } = renderHook(() => useDailyChartData());
    expect(result.current).not.toBeNull();
    expect(result.current).toEqual([
      {
        date: "2026-07-06",
        label: "7/6",
        value: 0,
      },
      {
        date: "2026-07-07",
        label: "7/7",
        value: 0,
      },
      {
        date: "2026-07-08",
        label: "7/8",
        value: 0,
      },
      {
        date: "2026-07-09",
        label: "7/9",
        value: 1,
      },
      {
        date: "2026-07-10",
        label: "7/10",
        value: 0.5,
      },
      {
        date: "2026-07-11",
        label: "7/11",
        value: 1.5,
      },
      {
        date: "2026-07-12",
        label: "7/12",
        value: 0,
      },
      {
        date: "2026-07-13",
        label: "7/13",
        value: 0,
      },
    ]);
  });

  it("日付重複ありの場合のテスト", () => {
    // テストの中で好きな値に書き換える！

    vi.mocked(useStudyRecords).mockReturnValue({
      studyRecords: [
        {
          id: "1",
          date: "2026-07-09",
          studyTime: 1,
          category: "frontEnd",
          memo: "",
          userId: "1",
        },
        {
          id: "2",
          date: "2026-07-10",
          studyTime: 0.5,
          category: "backEnd",
          memo: "",
          userId: "1",
        },
        {
          id: "3",
          date: "2026-07-11",
          studyTime: 1.5,
          category: "frontEnd",
          memo: "",
          userId: "1",
        },
        {
          id: "4",
          date: "2026-07-11",
          studyTime: 1.5,
          category: "backEnd",
          memo: "",
          userId: "1",
        },
      ],
      setStudyRecords: vi.fn(),
    });

    const { result } = renderHook(() => useDailyChartData());
    expect(result.current).not.toBeNull();
    expect(result.current).toEqual([
      {
        date: "2026-07-06",
        label: "7/6",
        value: 0,
      },
      {
        date: "2026-07-07",
        label: "7/7",
        value: 0,
      },
      {
        date: "2026-07-08",
        label: "7/8",
        value: 0,
      },
      {
        date: "2026-07-09",
        label: "7/9",
        value: 1,
      },
      {
        date: "2026-07-10",
        label: "7/10",
        value: 0.5,
      },
      {
        date: "2026-07-11",
        label: "7/11",
        value: 3,
      },
      {
        date: "2026-07-12",
        label: "7/12",
        value: 0,
      },
      {
        date: "2026-07-13",
        label: "7/13",
        value: 0,
      },
    ]);
  });
});
