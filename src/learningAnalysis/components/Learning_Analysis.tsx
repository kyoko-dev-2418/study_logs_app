import { useState } from "react";
import { SectionTitle } from "../../components/SectionTitle";
import { DailyAnalysis } from "./Daily_Analysis";
import { MonthlyAnalysis } from "./Monthly_Analysis";
import { CategoryAnalysis } from "./CategoryAnalysis";
import type {
  learningAnalysisTabListType,
  learningAnalysisTabType,
} from "../types/LearningAnalysisType";

const TAB_LIST: learningAnalysisTabListType[] = [
  {
    title: "日別",
    type: "daily",
  },
  {
    title: "月別",
    type: "monthly",
  },
  {
    title: "カテゴリ別",
    type: "category",
  },
];

export const LearningAnalysis = () => {
  const [activeTab, setActiveTab] = useState<learningAnalysisTabType>("daily");
  const tabClass =
    "py-2 px-5 border-[2px] border-solid border-customBlue shadow-md rounded-md w-[33%]";

  return (
    <div className="mt-8 bg-customLightGray p-5 rounded-xs">
      <SectionTitle img={"/learning_analysis.png"} text={"学習分析"} />
      <div className="flex gap-1 mb-4">
        {TAB_LIST.map((item) => {
          return (
            <button
              key={item.type}
              onClick={() => setActiveTab(`${item.type}`)}
              className={`${tabClass} ${activeTab === `${item.type}` ? "bg-[#D0D1FE]" : "bg-customWhite"}`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {activeTab === "daily" && <DailyAnalysis />}
      {activeTab === "monthly" && <MonthlyAnalysis />}
      {activeTab === "category" && <CategoryAnalysis />}
    </div>
  );
};
