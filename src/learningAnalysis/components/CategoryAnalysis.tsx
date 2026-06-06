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
import { useRecord } from "../../context/StudyRecordContext";

interface categoryDataType {
  displayName: string;
  label: string;
  value: number;
}

const CATEGORY_LIST = ["frontEnd", "infrastructure", "backEnd"] as const;
const CATEGORY_MAP = {
  frontEnd: "フロントエンド",
  infrastructure: "インフラ",
  backEnd: "バックエンド",
};

const useCategoryAnalysis = () => {
  const { studyRecords } = useRecord();
  if (studyRecords.length === 0) {
    return null;
  }
  const categoryData: categoryDataType[] = CATEGORY_LIST.map((category) => {
    const recordsInCategory = studyRecords.filter(
      (record) => record.category === category,
    );
    if (recordsInCategory && recordsInCategory.length > 0) {
      const totalTime = recordsInCategory.reduce(
        (sum, record) => sum + record.studyTime,
        0,
      );
      return {
        label: category,
        displayName: CATEGORY_MAP[category],
        value: totalTime,
      };
    } else {
      return {
        label: category,
        displayName: CATEGORY_MAP[category],
        value: 0,
      };
    }
  });

  console.log(categoryData);
  return categoryData;
};

// const categoryData: categoryDataType[] = [
//   {
//     label: "フロントエンド",
//     value: 170,
//   },
//   {
//     label: "インフラ",
//     value: 80,
//   },
//   {
//     label: "バックエンド",
//     value: 10,
//   },
// ];
const COLORS = ["#62CAE6", "#FF9900", "#3178C6"];

const RenderCustomBar = (props) => {
  const { index } = props;
  return <Rectangle {...props} fill={COLORS[index]} />;
};

export const CategoryAnalysis = () => {
  const categoryData = useCategoryAnalysis();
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
