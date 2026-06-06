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


  const weekArray = Array.from({ length: 8 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (7 - i));
    return d.toISOString().split("T")[0];
  });
  const resultArray:dailyDataType[] = weekArray.map((dateStr) => {
    const foundObj = studyRecords.find((record) => dateStr === record.date);
    return { date: dateStr, value: foundObj ? foundObj.studyTime : 0 };
  }
);
 
    const newDailyData: newDailyDataType[] = resultArray.map((data) => {
    return { ...data, label: dateFormat(data.date) };
  });

  return newDailyData 
};


const dateFormat = (date: string) => {
  const parts = date.split("-");
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  return `${month}/${day}`;
};

export const DailyAnalysis = () => {
  const newDailyData = useDailyAnalysis();
  if (newDailyData === null) {
    return <p>今月の学習データがありません。早速記録を残しましょう。</p>;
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
