import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useRecordForm } from "./useRecordForm";
import { act } from "react";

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
let mockEditRecord: string | null = defaultEditRecord;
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
  // learningRecordのテスト
  it("editRecordがnullの場合のlearningRecordがデフォルトの初期値になる", () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = defaultEditRecord;
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    expect(result.current.learningRecord).toEqual({
      category: "frontEnd",
      date: "",
      memo: "",
      studyTime: "",
    });
  });

  it("editRecordがあり、対象のレコードが存在する場合のlearningRecordにおなじIDのレコードがセットされる", () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = "3";
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    expect(result.current.learningRecord).toEqual({
      date: "2026-06-11",
      studyTime: "1",
      category: "frontEnd",
      memo: "",
    });
  });

  it("editRecordがあり、対象のレコードが存在しない場合learningRecordがデフォルトの初期値になる", () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = "999";
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    expect(result.current.learningRecord).toEqual({
      category: "frontEnd",
      date: "",
      memo: "",
      studyTime: "",
    });
  });

  // setLearningRecordValue
  it("setLearningRecordValueにセットしたらlearningRecordが更新される", async () => {
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    act(() => {
      result.current.setLearningRecordValue({
        category: "frontEnd",
        date: "2026-7-17",
        memo: "",
        studyTime: "1.5",
      });
    });
    expect(result.current.learningRecord).toEqual({
      category: "frontEnd",
      date: "2026-7-17",
      memo: "",
      studyTime: "1.5",
    });
  });

  // saveLearningRecordValue
  it("setLearningRecordValueにセットしたらlearningRecordが更新される", async () => {
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();
    await act(async () => {
      result.current.setLearningRecordValue({
        category: "frontEnd",
        date: "2026-7-17",
        memo: "",
        studyTime: "",
      });
    });
    await act(async () => {
      await result.current.saveLearningRecordValue();
    });
    expect(result.current.formErrors).toEqual([
      "学習時間を入力してください。",
      "メモを入力してください。",
    ]);
  });
});
