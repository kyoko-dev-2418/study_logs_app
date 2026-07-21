import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RecordProvider } from "./RecordProvider";
import { useStudyRecords } from "./useRecords";

const { mockGetStudyRecords } = vi.hoisted(() => {
  return {
    mockGetStudyRecords: vi.fn().mockResolvedValue([
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "aaa",
      },
      {
        id: "2",
        date: "2026-07-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "aaa",
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1,
        category: "frontEnd",
        memo: "aaa",
      },
    ]),
  };
});

vi.mock("../api/FetchApi", () => ({
  getStudyRecords: mockGetStudyRecords,
}));

describe("RecordProvider", () => {
  it("APIからのデータの取得に成功し、データが問題があればそのデータ以外のデータでstudyRecordsがセットされる", async () => {
    mockGetStudyRecords.mockResolvedValueOnce([
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1,
        category: "frontEnd",
        memo: "aaa",
      },
    ]);
    const { result } = renderHook(() => useStudyRecords(), {
      wrapper: RecordProvider,
    });
    expect(mockGetStudyRecords).toHaveBeenCalled();
    await waitFor(() => {
      expect(result.current.studyRecords).toEqual([
        {
          id: "3",
          date: "2026-06-11",
          studyTime: 1,
          category: "frontEnd",
          memo: "aaa",
        },
      ]);
    });
  });

  it("APIからのデータの取得に成功し、データが問題なければ、そのままstudyRecordsにセットされる", async () => {
    const { result } = renderHook(() => useStudyRecords(), {
      wrapper: RecordProvider,
    });
    expect(mockGetStudyRecords).toHaveBeenCalled();
    await waitFor(() => {
      expect(result.current.studyRecords).toEqual([
        {
          id: "1",
          date: "2026-07-09",
          studyTime: 1,
          category: "frontEnd",
          memo: "aaa",
        },
        {
          id: "2",
          date: "2026-07-10",
          studyTime: 0.5,
          category: "backEnd",
          memo: "aaa",
        },
        {
          id: "3",
          date: "2026-06-11",
          studyTime: 1,
          category: "frontEnd",
          memo: "aaa",
        },
      ]);
    });
  });
});
