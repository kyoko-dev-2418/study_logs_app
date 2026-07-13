import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useLearningHistoryList } from "./useLearningHistoryList";
import { CATEGORY_MAP } from "../../constants/category";
// import { deleteStudyRecord } from "../../api/FetchApi";

vi.mock("../../api/FetchApi", () => ({
  deleteStudyRecord: vi.fn().mockResolvedValue({
    id: "2",
  }),
}));

// setStudyRecordsをモック
const mockSetStudyRecords = vi.fn();

vi.mock("../../context/useRecords", () => ({
  useStudyRecords: () => ({
    studyRecords: [
      {
        id: "1",
        date: "2025-12-11",
        studyTime: 9,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "2",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "3",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
      },
      {
        id: "4",
        date: "2025-11-11",
        studyTime: 11,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "5",
        date: "2026-05-11",
        studyTime: 1.5,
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
        date: "2026-03-11",
        studyTime: 2.5,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "8",
        date: "2026-04-01",
        studyTime: 1.0,
        category: "frontEnd",
        memo: "",
      },

      {
        id: "9",
        date: "2026-01-11",
        studyTime: 11,
        category: "frontEnd",
        memo: "",
      },
    ],
    setStudyRecords: mockSetStudyRecords,
  }),
}));

describe("useLearningHistoryList", () => {
  it("一覧表示できる", () => {
    const { result } = renderHook(() => useLearningHistoryList());
    console.log(result.current);
    expect(result.current).not.toBeNull();

    expect(result.current.studyRecordsList).toEqual([
      {
        id: "2",
        date: "2026/07/09",
        studyTime: "1",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
      {
        id: "3",
        date: "2026/06/10",
        studyTime: "0.5",
        category: "backEnd",
        type: CATEGORY_MAP.backEnd,
        memo: "",
      },
      {
        id: "5",
        date: "2026/05/11",
        studyTime: "1.5",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
      {
        id: "8",
        date: "2026/04/01",
        studyTime: "1",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
      {
        id: "7",
        date: "2026/03/11",
        studyTime: "2.5",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
      {
        id: "6",
        date: "2026/02/11",
        studyTime: "10",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
      {
        id: "9",
        date: "2026/01/11",
        studyTime: "11",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
      {
        id: "1",
        date: "2025/12/11",
        studyTime: "9",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
      {
        id: "4",
        date: "2025/11/11",
        studyTime: "11",
        category: "frontEnd",
        type: CATEGORY_MAP.frontEnd,
        memo: "",
      },
    ]);
  });
});

describe("useLearningHistoryList", () => {
  it("削除後にsetStudyRecordsが呼ばれる", async () => {
    const { result } = renderHook(() => useLearningHistoryList());
    expect(result.current).not.toBeNull();

    await act(async () => {
      await result.current.deleteRecordList("2");
    });
    expect(mockSetStudyRecords).toHaveBeenCalledWith([
      // {
      //   id: "4",
      //   date: "2025-11-11",
      //   studyTime: 11,
      //   category: "frontEnd",
      //   memo: "",
      // },
      // {
      //   id: "1",
      //   date: "2025-12-11",
      //   studyTime: 9,
      //   category: "frontEnd",
      //   memo: "",
      // },
      // {
      //   id: "9",
      //   date: "2026-01-11",
      //   studyTime: 11,
      //   category: "frontEnd",
      //   memo: "",
      // },
      // {
      //   id: "6",
      //   date: "2026-02-11",
      //   studyTime: 10,
      //   category: "frontEnd",
      //   memo: "",
      // },
      // {
      //   id: "7",
      //   date: "2026-03-11",
      //   studyTime: 2.5,
      //   category: "frontEnd",
      //   memo: "",
      // },
      // {
      //   id: "8",
      //   date: "2026-04-01",
      //   studyTime: 1,
      //   category: "frontEnd",
      //   memo: "",
      // },
      // {
      //   id: "5",
      //   date: "2026-05-11",
      //   studyTime: 1.5,
      //   category: "frontEnd",
      //   memo: "",
      // },
      // {
      //   id: "3",
      //   date: "2026-06-10",
      //   studyTime: 0.5,
      //   category: "backEnd",
      //   memo: "",
      // },
      {
        id: "1",
        date: "2025-12-11",
        studyTime: 9,
        category: "frontEnd",
        memo: "",
      },
    
      {
        id: "3",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
      },
      {
        id: "4",
        date: "2025-11-11",
        studyTime: 11,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "5",
        date: "2026-05-11",
        studyTime: 1.5,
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
        date: "2026-03-11",
        studyTime: 2.5,
        category: "frontEnd",
        memo: "",
      },
      {
        id: "8",
        date: "2026-04-01",
        studyTime: 1.0,
        category: "frontEnd",
        memo: "",
      },

      {
        id: "9",
        date: "2026-01-11",
        studyTime: 11,
        category: "frontEnd",
        memo: "",
      },
    ]);
  });
});
