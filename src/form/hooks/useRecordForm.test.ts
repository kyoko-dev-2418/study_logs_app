import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useRecordForm } from "./useRecordForm";
import { act } from "react";

// vi.hoisted を使うことで、vi.mock と同じタイミングで最上部に引き上げられます
const { mockPostStudyRecords } = vi.hoisted(() => {
  return {
    mockPostStudyRecords: vi.fn().mockResolvedValue({
      id: "4",
      category: "frontEnd",
      date: "2026-7-17",
      memo: "復習した",
      studyTime: 1.5,
      userId:"1"
    }),
  };
});

const { mockPutStudyRecord } = vi.hoisted(() => {
  return {
    mockPutStudyRecord: vi.fn().mockResolvedValue({
      id: "2",
      category: "frontEnd",
      date: "2026-7-17",
      memo: "復習した",
      studyTime: 1.5,
      userId:"1"
    }),
  };
});

vi.mock("../../api/FetchApi", () => ({
  postStudyRecords: mockPostStudyRecords,
  putStudyRecord: mockPutStudyRecord,
}));

const defaultStudyRecords = [
  {
    id: "1",
    date: "2026-07-09",
    studyTime: 1,
    category: "frontEnd",
    memo: "",
    userId:"1"
  },
  {
    id: "2",
    date: "2026-07-10",
    studyTime: 0.5,
    category: "backEnd",
    memo: "",
    userId:"1"
  },
  {
    id: "3",
    date: "2026-06-11",
    studyTime: 1,
    category: "frontEnd",
    memo: "",
    userId:"1"
  },
];
const defaultEditRecord = null;

let mockStudyRecords = [...defaultStudyRecords];
const mockStudyRecord = vi.fn();
let mockEditRecord: string | null = defaultEditRecord;
const mockSetEditRecord = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();

  mockStudyRecords = [...defaultStudyRecords];
  mockEditRecord = defaultEditRecord;
});

afterEach(() => {
  vi.restoreAllMocks();
});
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

  // createInitialFormDataのテスト
  it("編集対象の日付が不正な場合はlearningRecord.dateが空文字になる", async () => {
    mockStudyRecords = [
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "hello",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "復習した",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ];
    mockEditRecord = "2";
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    expect(result.current.learningRecord).toEqual({
      date: "",
      studyTime: "1.5",
      category: "frontEnd",
      memo: "復習した",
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
  it("setLearningRecordValueにメモと学習時間が空の状態でセットしたら、formErrorsにエラーが追加される", async () => {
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
      await result.current.saveLearningRecordValue("1");
    });
    expect(result.current.formErrors).toEqual([
      "学習時間を入力してください。",
      "メモを入力してください。",
    ]);
    expect(result.current.formLoading).toBe(false);
  });

  it("setLearningRecordValueのstudyTimeが数字ではない不正な値の状態でセットしたら、formErrorsにエラーが追加される", async () => {
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();
    await act(async () => {
      result.current.setLearningRecordValue({
        category: "frontEnd",
        date: "2026-7-17",
        memo: "aaa",
        studyTime: "aaa",
      });
    });
    await act(async () => {
      await result.current.saveLearningRecordValue("1");
    });
    expect(result.current.formErrors).toEqual([
      "時間：無効な数値です。入力し直してください。",
    ]);
    expect(result.current.formLoading).toBe(false);
  });
  it("setLearningRecordValueのカテゴリではない不正な値の状態でセットしたら、formErrorsにエラーが追加される", async () => {
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();
    await act(async () => {
      result.current.setLearningRecordValue({
        category: "あああ",
        date: "2026-7-17",
        memo: "aaa",
        studyTime: "1",
      });
    });
    await act(async () => {
      await result.current.saveLearningRecordValue("1");
    });
    expect(result.current.formErrors).toEqual([
      "カテゴリ：無効な値です。入力し直してください。",
    ]);
    expect(result.current.formLoading).toBe(false);
  });

  it("editRecordがnull、質問項目をすべて埋めた状態で保存したら、POSTが成功する", async () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = defaultEditRecord;
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    act(() => {
      result.current.setLearningRecordValue({
        category: "frontEnd",
        date: "2026-7-17",
        memo: "復習した",
        studyTime: "1.5",
      });
    });

    await act(async () => {
      await result.current.saveLearningRecordValue("1");
    });
    const updater = mockStudyRecord.mock.calls[0][0];
    const nextState = updater(defaultStudyRecords);
    expect(nextState).toEqual([
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2026-07-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "4",
        category: "frontEnd",
        date: "2026-7-17",
        memo: "復習した",
        studyTime: 1.5,
        userId:"1"
      },
    ]);
    expect(mockStudyRecord).toHaveBeenCalledWith = () => [
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2026-07-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "4",
        category: "frontEnd",
        date: "2026-7-17",
        memo: "復習した",
        studyTime: 1.5,
        userId:"1"
      },
    ];

    expect(result.current.formErrors).toEqual([]);
    expect(result.current.learningRecord).toEqual({
      date: "",
      studyTime: "",
      category: "frontEnd",
      memo: "",
    });

    expect(mockPostStudyRecords).toHaveBeenCalled();
    expect(mockSetEditRecord).toHaveBeenCalledWith(null);
    expect(result.current.formLoading).toBe(false);
  });

  it("editRecordが!null、質問項目をすべて埋めた状態で保存したら、PUTが成功する", async () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = "2";
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    act(() => {
      result.current.setLearningRecordValue({
        category: "frontEnd",
        date: "2026-7-17",
        memo: "復習した",
        studyTime: "1.5",
      });
    });

    await act(async () => {
      await result.current.saveLearningRecordValue("1");
    });
    console.log(mockStudyRecord.mock.calls.length);
    console.log(mockStudyRecord.mock.calls);
    const updater = mockStudyRecord.mock.calls[0][0];
    const nextState = updater(defaultStudyRecords);
    expect(nextState).toEqual([
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2026-7-17",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "復習した",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]);

    expect(mockStudyRecord).toHaveBeenCalledWith = () => [
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2026-7-17",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "復習した",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ];

    expect(mockPutStudyRecord).toHaveBeenCalled();
    expect(mockSetEditRecord).toHaveBeenCalledWith(null);
    expect(result.current.formLoading).toBe(false);
  });

  it("POSTした際に失敗したらcatchに入る", async () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = defaultEditRecord;
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    act(() => {
      result.current.setLearningRecordValue({
        category: "frontEnd",
        date: "2026-7-17",
        memo: "復習した",
        studyTime: "1.5",
      });
    });

    mockPostStudyRecords.mockRejectedValueOnce(new Error("APIエラー発生"));
    await act(async () => {
      await result.current.saveLearningRecordValue("1");
    });
    expect(mockPostStudyRecords).toHaveBeenCalled();
    expect(result.current.formErrors).toEqual([
      "APIエラー発生",
    ]);
    expect(result.current.formLoading).toBe(false);
  });

  it("PUTした際に失敗したらcatchに入る", async () => {
    mockStudyRecords = [...defaultStudyRecords];
    mockEditRecord = "2";
    const { result } = renderHook(() => useRecordForm());
    expect(result.current).not.toBeNull();

    act(() => {
      result.current.setLearningRecordValue({
        category: "frontEnd",
        date: "2026-7-17",
        memo: "復習した",
        studyTime: "1.5",
      });
    });

    mockPutStudyRecord.mockRejectedValueOnce(new Error("APIエラー発生"));
    await act(async () => {
      await result.current.saveLearningRecordValue("1");
    });
    expect(mockPutStudyRecord).toHaveBeenCalled();
    expect(result.current.formErrors).toEqual([
      "APIエラー発生",
    ]);
    expect(result.current.formLoading).toBe(false);
  });

});
