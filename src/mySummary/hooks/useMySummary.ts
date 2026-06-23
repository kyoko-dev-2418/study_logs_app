import { useStudyRecords } from "../../context/useRecords";
import type { StudyRecord } from "../../types/appTypes";
import { getTotalStudyTime } from "../utils/mySummaryUtils";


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
  const uniqueMap = new Map(
    studyRecords.map((record) => [record.date, record]),
  );
  const totalCount = uniqueMap.size;

  // 1日の平均学習時間
  const average = total / totalCount;
  const averageFormat = average.toFixed(1); ;

  // 月ごとにまとめる
  const groupedByMonth = Object.groupBy(studyRecords, (record: StudyRecord) => {
    return record.date.slice(0, 7);
  });

  // 月の計算
  const nowDate = new Date();

  // 今月
  const currentYear = nowDate.getFullYear();
  const currentMonth = String(nowDate.getMonth() + 1).padStart(2, "0");

  const formattedMonth = `${currentYear}-${currentMonth}`;

  // 先月
  const lastMonthDate = new Date();
  lastMonthDate.setMonth(nowDate.getMonth() - 1);

  const lastYear = lastMonthDate.getFullYear();
  const lastMonth = String(lastMonthDate.getMonth() + 1).padStart(2, "0");
  const formattedLastMonth = `${lastYear}-${lastMonth}`;

  // 今月の合計
  const thisMonthRecords = groupedByMonth[formattedMonth];
  const thisMonthTotal =
    thisMonthRecords != null
      ? thisMonthRecords.reduce((sum, record) => sum + record.studyTime, 0)
      : 0;

  // 先月の合計
  const lastMonthRecords = groupedByMonth[formattedLastMonth];
  const lastMonthTotal =
    lastMonthRecords != null
      ? lastMonthRecords.reduce((sum, record) => sum + record.studyTime, 0)
      : 0;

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