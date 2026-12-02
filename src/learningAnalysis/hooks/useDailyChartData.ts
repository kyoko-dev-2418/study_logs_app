import { useStudyRecords } from "../../context/useRecords";
import { dateFormatForDay } from "../../utils/date";
import type {
  DailyDataType,
  NewDailyDataType,
} from "../types/LearningAnalysisType";

export const useDailyChartData = () => {
  const { studyRecords } = useStudyRecords();

  if (studyRecords.length === 0) {
    return null;
  }

  const weekArray = Array.from({ length: 8 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (7 - i));
    return d.toISOString().split("T")[0];
  });
  const resultArray: DailyDataType[] = weekArray.map((dateStr) => {
    //   const foundObj = studyRecords.find((record) => dateStr === record.date);
    //   return { date: dateStr, value: foundObj ? foundObj.studyTime : 0 };
    // });
    const filterObj = studyRecords.filter((record) => dateStr === record.date);
    return {
      date: dateStr,
      value: filterObj.reduce((sum, record) => sum + record.studyTime, 0)
    };
  });

  const newDailyData: NewDailyDataType[] = resultArray.map((data) => {
    return { ...data, label: dateFormatForDay(data.date) };
  });

  return newDailyData;
};
