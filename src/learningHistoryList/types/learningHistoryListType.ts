import type { CategoryLabel, CategoryRecord } from "../../constants/category";

export type LearningHistoryTabType = CategoryRecord | "all";

export type LearningHistoryDataType = {
  id: string;
  date: string;
  studyTime: string;
  category: CategoryRecord;
  type: CategoryLabel;
  memo: string;
};
