import {
  render,
  renderHook,
  waitFor,
  screen,
  cleanup,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RecordProvider } from "./RecordProvider";
import { useStudyRecords } from "./useRecords";
import { TestComponent } from "./TestComponent";
afterEach(() => {
  cleanup();
});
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

// const { mockStudyState } = vi.hoisted(() => ({
//   mockStudyState: {
//     editRecord: null,
//     setEditRecord: vi.fn(),
//     loading: false,
//     error: null,
//   },
// }));
vi.mock("../api/FetchApi", () => ({
  getStudyRecords: mockGetStudyRecords,
}));
// vi.mock("./useRecords", () => ({
//   useRecordsState: () => mockStudyState,
// }));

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

  it("例外が発生してもProviderが期待どおりの状態に復帰できること", async () => {
    mockGetStudyRecords.mockResolvedValueOnce({});
    const { result } = renderHook(() => useStudyRecords(), {
      wrapper: RecordProvider,
    });

    expect(mockGetStudyRecords).toHaveBeenCalled();
    await waitFor(() => {
      expect(result.current.studyRecords).toEqual([]);
    });

    // expect(mockStudyState).toHaveBeenCalled();
    // await waitFor(() => {
    //   expect(result.current.error).toEqual("学習履歴の取得に失敗しました");
    //   expect(stateResult.current.loading).toEqual(false);
    // });
  });
});

describe("StudyProvider", () => {
  it("API取得成功後、loadingがfalseになりerrorは空になる", async () => {
    mockGetStudyRecords.mockResolvedValueOnce([
      {
        id: "1",
        date: "2026-07-09",
        studyTime: 1,
        category: "frontEnd",
        memo: "aaa",
      },
    ]);

    render(
      <RecordProvider>
        <TestComponent />
      </RecordProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("loading")).toHaveTextContent("false");
      expect(screen.getByTestId("error")).toBeEmptyDOMElement();
    });
  });

  it("API取得失敗時、errorが設定されloadingがfalseになる", async () => {
    mockGetStudyRecords.mockRejectedValueOnce(
      new Error("データの取得処理でエラーが発生しました。"),
    );

    render(
      <RecordProvider>
        <TestComponent />
      </RecordProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("loading")).toHaveTextContent("false");

      expect(screen.getByTestId("error")).toHaveTextContent(
        "学習履歴の取得に失敗しました",
      );
    });
  });
});
