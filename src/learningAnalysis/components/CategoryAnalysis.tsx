import {
  ResponsiveContainer,
  CartesianGrid,
  Bar,
  BarChart,
  Tooltip,
  XAxis,
  YAxis,
  Rectangle,
  type RectangleProps,
} from "recharts";
import { useCategoryChartData } from "../hooks/useCategoryChartData";

interface CustomBarProps extends RectangleProps{
  index:number;
}

const COLORS = ["#62CAE6", "#FF9900", "#3178C6"];

const RenderCustomBar = (props: CustomBarProps) => {
  const { index } = props;
  return <Rectangle {...props} fill={COLORS[index]} />;
};

export const CategoryAnalysis = () => {
  const categoryData = useCategoryChartData();
  if (categoryData === null) {
    return <p>学習データがありません。早速記録を残しましょう。</p>;
  }
  return (
    <div className="p-5 bg-customWhite border-solid border-[1px] border-borderGray">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart style={{ backgroundColor: "#f5f5f5" }} data={categoryData}>
          <CartesianGrid strokeDasharray="0" stroke="#dbdcdd" />
          <XAxis dataKey="displayName" />
          <YAxis dataKey="value" unit="h" />
          <Bar
            dataKey="value"
            shape={RenderCustomBar}
            barSize={60}
            stroke="none"
          />

          <Tooltip />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
