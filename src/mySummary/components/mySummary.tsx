import { SectionTitle } from "../../components/SectionTitle";
import { useRecord } from "../../context/StudyRecordContext";
import type { StudyRecord } from "../../types/appTypes";

interface MySummaryType {
  type: string;
  value: string;
}

export const useMySummary = (): MySummaryType[] | null => {
  const { studyRecords } = useRecord();

  if (studyRecords.length === 0) {
    return null;
  }

  // 総学習時間計算式
  const total = studyRecords.reduce((sum, record) => sum + record.studyTime, 0);

  // 同じ日をまとめる
  const uniqueMap = new Map(
    studyRecords.map((record) => [record.date, record]),
  );
  const totalCount = uniqueMap.size;

  // 1日の平均学習時間
  const average = total / totalCount;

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
      value: `${average}`,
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

export const MySummary = () => {
  const mySummaryData = useMySummary();

  return (
    <div>
      <SectionTitle img={"/mySummary.png"} text={"マイサマリー"} />
      {!mySummaryData && (
        <p>保存されたレコードが存在しません。早速学習を始めよう!</p>
      )}
      {mySummaryData !== null && (
        <ul className="flex gap-2 flex-wrap">
          {mySummaryData.map((item) => {
            return (
              <li
                className="py-3 px-5 border-[1px] border-solid border-lineGray shadow-md rounded-xs w-[200px] text-center"
                key={item.type}
              >
                <p>{item.type}</p>
                <p>
                  <span className="font-bold text-[32px] text-customBlue mr-1">
                    {item.value}
                  </span>
                  h
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
