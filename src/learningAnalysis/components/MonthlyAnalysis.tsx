import {
  ResponsiveContainer,
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useMonthlyChartData } from "../hooks/useMonthlyChartData";

export const MonthlyAnalysis = () => {
  const newMonthlyData = useMonthlyChartData();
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
