import {
  ResponsiveContainer,
  CartesianGrid,
  Bar,
  BarChart,
  Tooltip,
  XAxis,
  YAxis,
  Rectangle,
} from "recharts";

interface categoryDataType {
  label: string;
  value: number;
}

const categoryData: categoryDataType[] = [
  {
    label: "フロントエンド",
    value: 170,
  },
  {
    label: "インフラ",
    value: 80,
  },
  {
    label: "バックエンド",
    value: 10,
  },
];
const COLORS = ["#62CAE6", "#FF9900", "#3178C6"];

const RenderCustomBar=(props)=>{
  const {index}=props;
return <Rectangle {...props} fill={COLORS[index]} />
}
export const CategoryAnalysis = () => {
  
  return (
    <div className="p-5 bg-customWhite border-solid border-[1px] border-borderGray">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart style={{ backgroundColor: "#f5f5f5" }} data={categoryData}>
        
          <CartesianGrid strokeDasharray="0" stroke="#dbdcdd" />
          <XAxis dataKey="label" />
          <YAxis dataKey="value" unit="h" />
          <Bar dataKey="value" shape={RenderCustomBar} barSize={60} stroke="none"/>

          <Tooltip />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
