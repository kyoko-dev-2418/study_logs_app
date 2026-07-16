import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useRecordForm } from "./useRecordForm";


const defaultStudyRecords = [
  {
    id: "1",
    date: "2026-07-09",
    studyTime: 1,
    category: "frontEnd",
    memo: "",
  },
  {
    id: "2",
    date: "2026-07-10",
    studyTime: 0.5,
    category: "backEnd",
    memo: "",
  },
  {
    id: "3",
    date: "2026-06-11",
    studyTime: 1,
    category: "frontEnd",
    memo: "",
  },
];
const defaultEditRecord = null;

let mockStudyRecords = [...defaultStudyRecords];
const mockStudyRecord = vi.fn();
let mockEditRecord = defaultEditRecord;
const mockSetEditRecord = vi.fn();

vi.mock("../../context/useRecords", () => ({
  useStudyRecords: () => ({
    studyRecords: mockStudyRecords,
    setStudyRecords: mockStudyRecord,
  }),
  useRecordsState: () => ({
    editRecord: mockEditRecord,
    setEditRecord: mockSetEditRecord,
  }),
}));

describe("useRecordForm", () => {
  it("データがある場合", () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = defaultEditRecord;
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    expect(result.current.learningRecord).toEqual(
      {
        category: "frontEnd",
        date: "",
        memo: "",
        studyTime: "",
      },
    );
  });

  //   it("データがない場合はnullがかえる", () => {
  //     mockStudyRecords = [];
  //     const { result } = renderHook(() => useMySummary());
  //     expect(result.current).toBeNull();
  //   });
  //   it("今月のデータがない場合は今月学習時間が0になる", () => {
  //     mockStudyRecords = [
  //       {
  //         id: "3",
  //         date: "2026-06-11",
  //         studyTime: 1,
  //         category: "frontEnd",
  //         memo: "",
  //       },
  //       {
  //         id: "4",
  //         date: "2026-06-01",
  //         studyTime: 1,
  //         category: "frontEnd",
  //         memo: "",
  //       },
  //       {
  //         id: "5",
  //         date: "2026-05-01",
  //         studyTime: 2.5,
  //         category: "frontEnd",
  //         memo: "",
  //       },
  //     ];
  //     const { result } = renderHook(() => useMySummary());
  //     expect(result.current).not.toBeNull();
  //     expect(result.current).toEqual([
  //       {
  //         type: "総学習時間",
  //         value: "4.5",
  //       },
  //       {
  //         type: "1日の平均学習時間",
  //         value: "1.5",
  //       },
  //       {
  //         type: "今月学習時間",
  //         value: "0",
  //       },
  //       {
  //         type: "前月比",
  //         value: "-2",
  //       },
  //     ]);
  //   });
});
