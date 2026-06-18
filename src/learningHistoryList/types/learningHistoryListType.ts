import type { CATEGORY_LIST, CategoryRecord } from "../../constants/category";


export type LearningHistoryTabType = (typeof CATEGORY_LIST)[number] | "all";

export type LearningHistoryDataType = {
  id: string;
  date: string;
  studyTime: string;
  category: CategoryRecord;
  type: "フロントエンド" | "インフラ" | "バックエンド";
  memo: string;
};
