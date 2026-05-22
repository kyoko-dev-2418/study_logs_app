import {
  ResponsiveContainer,
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface monthlyDataType {
  date: string;
  value: number;
}
interface newMonthlyDataType {
  date: string;
  label: string;
  value: number;
}

const monthlyData: monthlyDataType[] = [
  {
    date: "2025-6",
    value: 10,
  },
  {
    date: "2025-7",
    value: 20,
  },
  {
    date: "2025-8",
    value: 15,
  },
  {
    date: "2025-9",
    value: 10,
  },
  {
    date: "2025-10",
    value: 25,
  },
  {
    date: "2025-11",
    value: 10,
  },
  {
    date: "2025-12",
    value: 20.5,
  },
  {
    date: "2026-01",
    value: 20,
  },
  {
    date: "2026-02",
    value: 24,
  },
  {
    date: "2026-03",
    value: 30,
  },
  {
    date: "2026-04",
    value: 20,
  },
  {
    date: "2026-05",
    value: 40,
  },
];

const dateFormat = (date: string) => {
  const parts = date.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  return `${year}/${month}`;
};

const newMonthlyData: newMonthlyDataType[] = monthlyData.map((data) => {
  return { ...data, label: dateFormat(data.date) };
});

export const MonthlyAnalysis = () => {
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
