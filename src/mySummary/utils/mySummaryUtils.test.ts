import { expect, test } from "vitest";
import {
  getMonthlyStudyTime,
  getStudyDaysCount,
  getTotalStudyTime,
  groupRecordsByMonth,
} from "./mySummaryUtils";

// getTotalStudyTime
test("studyRecordsのstudyTimeの合計を返すこと", () => {
  expect(
    getTotalStudyTime([
      {
        id: "1",
        date: "2026-07-10",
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
        date: "2026-07-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(3);
});
test("studyRecordが1件の場合はそのstudyTimeを返すこと", () => {
  expect(
    getTotalStudyTime([
      {
        id: "1",
        date: "2026-07-10",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(1);
});
test("studyTimeが0の場合は0を返すこと", () => {
  expect(
    getTotalStudyTime([
      {
        id: "1",
        date: "2026-07-10",
        studyTime: 0,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(0);
});
test("studyRecordsが空の場合は0を返すこと", () => {
  expect(getTotalStudyTime([])).toBe(0);
});

// getStudyDaysCount
test("重複する日付を1日として学習日数を返すこと", () => {
  expect(
    getStudyDaysCount([
      {
        id: "1",
        date: "2026-07-10",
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
        date: "2026-07-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(2);
});
test("すべて異なるは日付件数を返すこと", () => {
  expect(
    getStudyDaysCount([
      {
        id: "1",
        date: "2026-07-12",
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
        date: "2026-07-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(3);
});
test("studyRecordsが1件の場合はその1を返すこと", () => {
  expect(
    getStudyDaysCount([
      {
        id: "1",
        date: "2026-07-10",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(1);
});
test("studyRecordsが空の場合は0を返すこと", () => {
  expect(getStudyDaysCount([])).toBe(0);
});

// groupRecordsByMonth
test("同じ月があれば月ごとにまとめる", () => {
  expect(
    groupRecordsByMonth([
      {
        id: "1",
        date: "2026-07-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toEqual({
    "2026-06": [
      {
        id: "2",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ],
    "2026-07": [
      {
        id: "1",
        date: "2026-07-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ],
  });
});
test("異なる月なら別々にまとめる", () => {
  expect(
    groupRecordsByMonth([
      {
        id: "1",
        date: "2026-07-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-05-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toEqual({
    "2026-06": [
      {
        id: "2",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
        userId:"1"
      },
    ],
    "2026-05": [
      {
        id: "3",
        date: "2026-05-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ],
    "2026-07": [
      {
        id: "1",
        date: "2026-07-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ],
  });
});
test("1件の場合は1つにまとめる", () => {
  expect(
    groupRecordsByMonth([
      {
        id: "1",
        date: "2026-07-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toEqual({
    "2026-07": [
      {
        id: "1",
        date: "2026-07-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ],
  });
});
test("年が違う場合は別々にまとめる", () => {
  expect(
    groupRecordsByMonth([
      {
        id: "1",
        date: "2026-12-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2025-12-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toEqual({
    "2026-12": [
      {
        id: "1",
        date: "2026-12-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ],
    "2025-12": [
      {
        id: "2",
        date: "2025-12-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ],
  });
});
test("空配列の場合は空配列で返ってくる", () => {
  expect(groupRecordsByMonth([])).toEqual({});
});

//getMonthlyStudyTime
test("合計学習時間を返すこと", () => {
  expect(
    getMonthlyStudyTime([
      {
        id: "1",
        date: "2026-06-12",
        studyTime: 1,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "2",
        date: "2026-06-10",
        studyTime: 0.5,
        category: "backEnd",
        memo: "",
        userId:"1"
      },
      {
        id: "3",
        date: "2026-06-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(3);
});
test("合計学習時間が0であれば0を返すこと", () => {
  expect(
    getMonthlyStudyTime([
      {
        id: "1",
        date: "2026-06-12",
        studyTime: 0,
        category: "frontEnd",
        memo: "",
        userId:"1"
      },
    ]),
  ).toBe(0);
});
test("空配列であれば0を返すこと", () => {
  expect(
    getMonthlyStudyTime([]),
  ).toBe(0);
});
test("undefinedであれば0を返すこと", () => {
  expect(getMonthlyStudyTime(undefined)).toBe(0);
});
