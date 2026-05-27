import { useState } from "react";
import { SectionTitle } from "../../components/SectionTitle";
import { DailyAnalysis } from "./DailyAnalysis";
import { MonthlyAnalysis } from "./MonthlyAnalysis";
import { CategoryAnalysis } from "./CategoryAnalysis";

type learningAnalysisTabType = "daily" | "monthly" | "category";
type learningAnalysisTabListType = {
  title: "日別" | "月別" | "カテゴリ別";
  type: "daily" | "monthly" | "category";
};

export const LearningAnalysis = () => {
  const [activeTab, setActiveTab] = useState<learningAnalysisTabType>("daily");
  const tabClass =
    "py-2 px-5 border-[2px] border-solid border-customBlue shadow-md rounded-md w-[33%]";
  const tabList: learningAnalysisTabListType[] = [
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

  const handleTabClick = (tab: learningAnalysisTabType) => {
    setActiveTab(tab);
  };
  return (
    <div className="mt-8 bg-customLightGray p-5 rounded-xs">
      <SectionTitle img={"/learning_analysis.png"} text={"学習分析"} />
      <div className="flex gap-1 mb-4">
        {tabList.map((item) => {
          return (
            <button
              key={item.type}
              onClick={() => handleTabClick(`${item.type}`)}
              className={`${tabClass} ${activeTab === `${item.type}` ? "bg-[#D0D1FE]" : "bg-customWhite"}`}
            >
              {item.title}
            </button>
          );
        })}

       
      </div>

      {activeTab === "daily" && <DailyAnalysis/>}
      {activeTab === "monthly" && <MonthlyAnalysis/>}
      {activeTab === "category" && <CategoryAnalysis/>}
    </div>
  );
};
