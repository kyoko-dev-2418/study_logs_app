import type { CategoryRecord } from "../../types/appTypes";

export type LearningHistoryTabType = "all" | "frontEnd" | "infrastructure" | "backEnd";

export type LearningHistoryDataType = {
  id: string;
  date: string;
  studyTime: string;
  category: CategoryRecord;
  type: "フロントエンド" | "インフラ" | "バックエンド";
  memo: string;
};