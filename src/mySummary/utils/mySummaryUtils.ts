import type { StudyRecord } from "../../types/appTypes";

export const getTotalStudyTime = (records: StudyRecord[]) => {
  const total = records.reduce((sum, record) => sum + record.studyTime, 0);
  return total;
};

export const getStudyDaysCount = (records: StudyRecord[]) => {
  const uniqueMap = new Map(records.map((record) => [record.date, record]));
  return uniqueMap.size;
};

export const groupRecordsByMonth = (records: StudyRecord[]) => {
  return Object.groupBy(records, (record: StudyRecord) => {
    return record.date.slice(0, 7);
  });
};

  // 今月の合計
export const getMonthlyStudyTime = (records:StudyRecord[] | undefined) => {
  return records != null
    ? records.reduce((sum, record) => sum + record.studyTime, 0)
    : 0;
};

