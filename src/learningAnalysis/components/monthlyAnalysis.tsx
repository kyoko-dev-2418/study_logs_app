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

interface monthlyDataType {
  date: string;
  value: number;
}
interface newMonthlyDataType {
  date: string;
  label: string;
  value: number;
}

const useMonthAnalysis = () => {
  const { studyRecords } = useRecord();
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
  
  const resultArray:monthlyDataType[] = monthArray.map((monthStr) => {
    const recordsInMonth =groupedByMonth[monthStr];
    if(recordsInMonth&&recordsInMonth.length>0){
      const totalTime=recordsInMonth.reduce((sum,record)=>sum+record.studyTime,0);
      return{
        date:monthStr,
        value:totalTime
      }
    }else{
      return{
        date:monthStr,
        value:0
      }
    } 
   });
   const newMonthlyData: newMonthlyDataType[] = resultArray.map((data) => {
  return { ...data, label: dateFormat(data.date) };
});

return newMonthlyData
};

const dateFormat = (date: string) => {
  const parts = date.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  return `${year}/${month}`;
};



export const MonthlyAnalysis = () => {
  const newMonthlyData=useMonthAnalysis();
  if (newMonthlyData === null) {
    return <p>過去１年の学習データがありません。早速記録を残しましょう。</p>;
  }
  return (
    <div className="p-5 bg-customWhite border-solid border-[1px] border-borderGray">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart style={{ backgroundColor: "#f5f5f5" }} data={newMonthlyData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--color-customBlue)"
          />
          <CartesianGrid strokeDasharray="0" stroke="#dbdcdd" />
          <XAxis dataKey="label" unit="月" />
          <YAxis dataKey="value" unit="h" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
