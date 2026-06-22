import { useStudyRecords } from "../../context/useRecords";
import type {
  DailyDataType,
  NewDailyDataType,
} from "../types/LearningAnalysisType";

export const useDailyAnalysis = () => {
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
    const foundObj = studyRecords.find((record) => dateStr === record.date);
    return { date: dateStr, value: foundObj ? foundObj.studyTime : 0 };
  });

  const newDailyData: NewDailyDataType[] = resultArray.map((data) => {
    return { ...data, label: dateFormat(data.date) };
  });

  return newDailyData;
};

const dateFormat = (date: string) => {
  const parts = date.split("-");
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  return `${month}/${day}`;
};
