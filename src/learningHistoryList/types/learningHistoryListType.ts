import type { CategoryRecord } from "../../types/appTypes";

export type LearningHistoryTabType = "all" | "frontEnd" | "infrastructure" | "backEnd";

export type LearningHistoryDataType = {
  id: number;
  date: string;
  studyTime: string;
  category: CategoryRecord;
  type: "フロントエンド" | "インフラ" | "バックエンド";
  memo: string;
};