import { CATEGORY_LIST, CATEGORY_MAP } from "../../constants/category";
import { useStudyRecords } from "../../context/useRecords";
import type { CategoryDataType } from "../types/LearningAnalysisType";


export const useCategoryAnalysis = () => {
  const { studyRecords } = useStudyRecords();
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
