import { describe, expect, it, vi } from "vitest";
import { useCategoryChartData } from "./useCategoryChartData";
import { renderHook } from "@testing-library/react";
// import { useStudyRecords } from "../../context/useRecords";
import { CATEGORY_MAP } from "../../constants/category";





vi.mock("../../context/useRecords", () => ({
  useStudyRecords: () => ({
    studyRecords: [
      {
        id: "1",
        date: "2026-07-10",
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
        date: "2026-07-11",
        studyTime: 1.5,
        category: "frontEnd",
        memo: "",
      },
    ],
  }),
}));

describe("useCategoryChartDate",()=>{
it("カテゴリごとの学習時間を集計できる",()=>{
    const {result}=renderHook(()=>useCategoryChartData())
  expect(result.current).not.toBeNull();

    expect(result.current).toEqual([
    {
        label: "frontEnd",
        displayName: CATEGORY_MAP.frontEnd,
        value: 2.5,
      },
      {
        label: "infrastructure",
        displayName: CATEGORY_MAP.infrastructure,
        value: 0,
      },
      {
        label: "backEnd",
        displayName: CATEGORY_MAP.backEnd,
        value: 0.5,
      },
      
])

})
})