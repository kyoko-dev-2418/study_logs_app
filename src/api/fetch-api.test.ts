import {  expect,  test } from "vitest";
import { convertStudyRecords } from "./FetchApi";



test("StudyRecordResponse型がStudyRecord型に変換される", () => {
  expect(
    convertStudyRecords( [
      {
        id: "1",
        date: "2026-08-08",
        study_time: 1,
        category: "frontEnd",
        memo: "テスト作成",
        user_id: "1",
      },
    ] 
),
  ).toEqual([
      {
        id: "1",
        date: "2026-08-08",
        studyTime: 1,
        category: "frontEnd",
        memo: "テスト作成",
        userId: "1",
      }
    ])
});