import { expect, test } from "vitest";
import {
  convertStudyRecords,
  toStudyRecordEntity,
  toStudyRecordRequestModel,
} from "./FetchApi";

test("convertStudyRecordsに配列を渡すとDB型 → アプリ型に変換した配列を返してくれる", () => {
  expect(
    convertStudyRecords([
      {
        id: "1",
        date: "2026-08-08",
        study_time: 1,
        category: "frontEnd",
        memo: "テスト作成",
        user_id: "1",
      },
    ]),
  ).toEqual([
    {
      id: "1",
      date: "2026-08-08",
      studyTime: 1,
      category: "frontEnd",
      memo: "テスト作成",
      userId: "1",
    },
  ]);
});

test("toStudyRecordEntityに値を渡すとデータベースの型に変換した値を返してくれる", () => {
  expect(
    toStudyRecordEntity({
      date: "2026-08-08",
      studyTime: 1,
      category: "frontEnd",
      memo: "テスト作成",
      userId: "1",
    }),
  ).toEqual({
    date: "2026-08-08",
    study_time: 1,
    category: "frontEnd",
    memo: "テスト作成",
    user_id: "1",
  });
});

test("toStudyRecordRequestModelに値を渡すとデータベースの型からアプリの型に変換した値を返してくれる", () => {
  expect(
    toStudyRecordRequestModel({
      id: "1",
      date: "2026-08-08",
      study_time: 1,
      category: "frontEnd",
      memo: "テスト作成",
      user_id: "1",
    }),
  ).toEqual({
    id: "1",
    date: "2026-08-08",
    studyTime: 1,
    category: "frontEnd",
    memo: "テスト作成",
    userId: "1",
  });
});
