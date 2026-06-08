import { useRecord } from "../../context/StudyRecordContext";
import type { CategoryDataType } from "../types/LearningAnalysisType";



const CATEGORY_LIST = ["frontEnd", "infrastructure", "backEnd"] as const;
const CATEGORY_MAP = {
  frontEnd: "フロントエンド",
  infrastructure: "インフラ",
  backEnd: "バックエンド",
};

export const useCategoryAnalysis = () => {
  const { studyRecords } = useRecord();
  if (studyRecords.length === 0) {
    return null;
  }
  const categoryData: CategoryDataType[] = CATEGORY_LIST.map((category) => {
    const recordsInCategory = studyRecords.filter(
      (record) => record.category === category,
    );
    if (recordsInCategory && recordsInCategory.length > 0) {
      const totalTime = recordsInCategory.reduce(
        (sum, record) => sum + record.studyTime,
        0,
      );
      return {
        label: category,
        displayName: CATEGORY_MAP[category],
        value: totalTime,
      };
    } else {
      return {
        label: category,
        displayName: CATEGORY_MAP[category],
        value: 0,
      };
    }
  });

  console.log(categoryData);
  return categoryData;
};