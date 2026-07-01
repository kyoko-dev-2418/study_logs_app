import { useStudyRecords } from "../../context/useRecords";
import type { StudyRecord } from "../../types/appTypes";
import { dateFormatForMonth } from "../../utils/date";
import type {
  MonthlyDataType,
  NewMonthlyDataType,
} from "../types/LearningAnalysisType";

export const useMonthlyChartData = () => {
  const { studyRecords } = useStudyRecords();
  if (studyRecords.length === 0) {
    return null;
  }
  const monthArray = Array.from({ length: 13 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (12 - i));
    return d.toISOString().split("T")[0].substring(0, 7);
  });
  //  1. 今日から1年前までの「月」の配列を作る（13ヶ月分）
  const groupedByMonth = Object.groupBy(studyRecords, (record: StudyRecord) => {
    return record.date.slice(0, 7);
  });

  const resultArray: MonthlyDataType[] = monthArray.map((monthStr) => {
    const recordsInMonth = groupedByMonth[monthStr];
    if (recordsInMonth && recordsInMonth.length > 0) {
      const totalTime = recordsInMonth.reduce(
        (sum, record) => sum + record.studyTime,
        0,
      );
      return {
        date: monthStr,
        value: totalTime,
      };
    } else {
      return {
        date: monthStr,
        value: 0,
      };
    }
  });
  const newMonthlyData: NewMonthlyDataType[] = resultArray.map((data) => {
    return { ...data, label: dateFormatForMonth(data.date) };
  });

  return newMonthlyData;
};

