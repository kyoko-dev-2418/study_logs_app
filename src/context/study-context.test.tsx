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
import { StudyRecordsOnly } from "./StudyRecordsOnly";
import { RecordsStateOnly } from "./RecordsStateOnly";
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

  it("例外が発生してもstudyRecordsが期待どおりの状態に復帰できること", async () => {
    mockGetStudyRecords.mockResolvedValueOnce({});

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
      expect(screen.getByTestId("studyRecords")).toHaveTextContent("0");
    });
  });
});

describe("useRecordsState", () => {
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

  it("Provider外でuseRecordsStateを使用するとエラーを投げる", () => {
    expect(() => {
      render(<RecordsStateOnly />);
    }).toThrow("useRecordsUiState must be used within a StudyUiStateProvider");
  });
});

describe("useStudyRecords", () => {
  it("APIでstudyRecordsを1件取得したら、1件が伝わる", async () => {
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
      expect(screen.getByTestId("studyRecords")).toHaveTextContent("1");
    });
  });

  it("Provider外でuseStudyRecordsを使用するとエラーを投げる", () => {
    expect(() => {
      render(<StudyRecordsOnly />);
    }).toThrow("useStudyRecords must be used within a StudyRecordProvider");
  });
});
