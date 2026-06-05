import {
  ResponsiveContainer,
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useRecord } from "../../context/StudyRecordContext";
import type { StudyRecord } from "../../types/appTypes";

interface dailyDataType {
  date: string;
  value: number;
}
interface newDailyDataType {
  date: string;
  label: string;
  value: number;
}

export const useDailyAnalysis = () => {
  const { studyRecords } = useRecord();

  if (studyRecords.length === 0) {
    return null;
  }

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

  // 今月のデータ
  const thisMonthRecords: StudyRecord[] | undefined =
    groupedByMonth[formattedMonth];

  if (thisMonthRecords === undefined) {
    return null;
  }
  const dailyData: dailyDataType[] = thisMonthRecords.map((record) => {
    return {
      date: record.date,
      value: record.studyTime,
    };
  });
  
  const newDailyData: newDailyDataType[] = dailyData.map((data) => {
  return { ...data, label: dateFormat(data.date) };
});

return newDailyData;
};

// const dailyData: dailyDataType[] = [
//   {
//     date: "2026-05-01",
//     value: 1,
//   },
//   {
//     date: "2026-05-02",
//     value: 2,
//   },
//   {
//     date: "2026-05-03",
//     value: 1,
//   },
//   {
//     date: "2026-05-04",
//     value: 1,
//   },
//   {
//     date: "2026-05-05",
//     value: 1,
//   },
//   {
//     date: "2026-05-07",
//     value: 1.5,
//   },
//   {
//     date: "2026-05-08",
//     value: 1,
//   },
//   {
//     date: "2026-05-10",
//     value: 1,
//   },
//   {
//     date: "2026-05-11",
//     value: 1,
//   },
//   {
//     date: "2026-05-12",
//     value: 1,
//   },
//   {
//     date: "2026-05-14",
//     value: 2,
//   },
//   {
//     date: "2026-05-15",
//     value: 1,
//   },
//   {
//     date: "2026-05-16",
//     value: 5,
//   },
//   {
//     date: "2026-05-17",
//     value: 1,
//   },
//   {
//     date: "2026-05-19",
//     value: 1,
//   },
//   {
//     date: "2026-05-20",
//     value: 2,
//   },
//   {
//     date: "2026-05-21",
//     value: 1,
//   },
//   {
//     date: "2026-05-22",
//     value: 1.5,
//   },
//   {
//     date: "2026-05-24",
//     value: 2,
//   },
//   {
//     date: "2026-05-25",
//     value: 1,
//   },
//   {
//     date: "2026-05-26",
//     value: 1,
//   },
//   {
//     date: "2026-05-27",
//     value: 1,
//   },
//   {
//     date: "2026-05-29",
//     value: 1,
//   },
//   {
//     date: "2026-05-31",
//     value: 1,
//   },
// ];

const dateFormat = (date: string) => {
  const parts = date.split("-");
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  return `${month}/${day}`;
};



export const DailyAnalysis = () => {
  const newDailyData=useDailyAnalysis();
  if(newDailyData===null){
    return(
      <p>今月の学習データがありません。早速記録を残しましょう。</p>
    )
  }
  return (
    <div className="p-5 bg-customWhite border-solid border-[1px] border-borderGray">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart style={{ backgroundColor: "#f5f5f5" }} data={newDailyData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--color-customBlue)"
          />
          <CartesianGrid strokeDasharray="0" stroke="#dbdcdd" />
          <XAxis dataKey="label" />
          <YAxis dataKey="value" unit="h" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
