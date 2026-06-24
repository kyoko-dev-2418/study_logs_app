import { useStudyRecords } from "../../context/useRecords";
import { getCurrentMonthKey, getPreviousYearMonth } from "../../utils/date";
import {
  getMonthlyStudyTime,
  getStudyDaysCount,
  getTotalStudyTime,
  groupRecordsByMonth,
} from "../utils/mySummaryUtils";

interface MySummaryType {
  type: string;
  value: string;
}

export const useMySummary = (): MySummaryType[] | null => {
  const { studyRecords } = useStudyRecords();

  if (studyRecords.length === 0) {
    return null;
  }

  // 総学習時間計算式
  const total = getTotalStudyTime(studyRecords);

  // 同じ日をまとめる
  const totalCount = getStudyDaysCount(studyRecords);

  // 1日の平均学習時間
  const average = total / totalCount;
  const averageFormat = average.toFixed(1);

  // 月ごとにまとめる
  const groupedByMonth = groupRecordsByMonth(studyRecords);

  // // 今月の合計
  const thisMonthRecords = groupedByMonth[getCurrentMonthKey()];
  const thisMonthTotal = getMonthlyStudyTime(thisMonthRecords);


  // 先月の合計
  const lastMonthRecords = groupedByMonth[getPreviousYearMonth()];
  const lastMonthTotal = getMonthlyStudyTime(lastMonthRecords)


  // 前月比
  const prevMonthDiff = thisMonthTotal - lastMonthTotal;

  const mySummaryData: MySummaryType[] = [
    {
      type: "総学習時間",
      value: `${total}`,
    },
    {
      type: "1日の平均学習時間",
      value: `${averageFormat}`,
    },
    {
      type: "今月学習時間",
      value: `${thisMonthTotal}`,
    },
    {
      type: "前月比",
      value: `${prevMonthDiff}`,
    },
  ];

  return mySummaryData;
};
