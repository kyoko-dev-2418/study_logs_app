import {
  ResponsiveContainer,
  CartesianGrid,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface dailyDataType{
    date:string;
    value:number;
}
interface newDailyDataType{
    date:string;
    label:string;
    value:number;
}

const dailyData:dailyDataType[] = [
  {
    date: "2026-05-01",
    value: 1,
  },
  {
    date: "2026-05-02",
    value: 2,
  },
  {
    date: "2026-05-03",
    value: 1,
  },
  {
    date: "2026-05-04",
    value: 1,
  },
  {
    date: "2026-05-05",
    value: 1,
  },
  {
    date: "2026-05-07",
    value: 1.5,
  },
  {
    date: "2026-05-08",
    value: 1,
  },
  {
    date: "2026-05-10",
    value: 1,
  },
  {
    date: "2026-05-11",
    value: 1,
  },
  {
    date: "2026-05-12",
    value: 1,
  },
  {
    date: "2026-05-14",
    value: 2,
  },
  {
    date: "2026-05-15",
    value: 1,
  },
  {
    date: "2026-05-16",
    value: 5,
  },
  {
    date: "2026-05-17",
    value: 1,
  },
  {
    date: "2026-05-19",
    value: 1,
  },
  {
    date: "2026-05-20",
    value: 2,
  },
  {
    date: "2026-05-21",
    value: 1,
  },
  {
    date: "2026-05-22",
    value: 1.5,
  },
  {
    date: "2026-05-24",
    value: 2,
  },
  {
    date: "2026-05-25",
    value: 1,
  },
  {
    date: "2026-05-26",
    value: 1,
  },
  {
    date: "2026-05-27",
    value: 1,
  },
  {
    date: "2026-05-29",
    value: 1,
  },
  {
    date: "2026-05-31",
    value: 1,
  },
];

const dateFormat=(date:string)=>{
    const parts= date.split('-');
    const month=Number(parts[1]);
    const day=Number(parts[2]);
    return `${month}/${day}`
}

const newDailyData:newDailyDataType[]=dailyData.map((data)=>{
return{...data,label:dateFormat(data.date)}
})


export const DailyAnalysis = () => {

    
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
