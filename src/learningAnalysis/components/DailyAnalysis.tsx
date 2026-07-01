import {
  ResponsiveContainer,
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDailyChartData } from "../hooks/useDailyChartData";



export const DailyAnalysis = () => {
  const newDailyData = useDailyChartData();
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
