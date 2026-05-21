import { useState } from "react";
import { SectionTitle } from "../../components/SectionTitle";

type tabType = "daily" | "monthly" | "category";
type tabListType = {
  title: "日別" | "月別" | "カテゴリ別";
  type: "daily" | "monthly" | "category";
};

export const LearningAnalysis = () => {
  const [activeTab, setActiveTab] = useState<tabType>("daily");
  const tabClass =
    "py-2 px-5 border-[2px] border-solid border-customBlue shadow-md rounded-md w-[33%]";
  const tabList: tabListType[] = [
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
      type: "monthly",
    },
  ];

  const handleTabClick = (tab: tabType) => {
    setActiveTab(tab);
  };
  return (
    <div className="mt-10 bg-customLightGray p-5 rounded-xs">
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

        <button
          onClick={() => handleTabClick("monthly")}
          className={`${tabClass} ${activeTab === "monthly" ? "bg-[#D0D1FE]" : "bg-customWhite"}`}
        >
          月別
        </button>
        <button
          onClick={() => handleTabClick("category")}
          className={`${tabClass} ${activeTab === "category" ? "bg-[#D0D1FE]" : "bg-customWhite"}`}
        >
          カテゴリ別
        </button>
      </div>

      {activeTab === "daily" && <div>日別</div>}
      {activeTab === "monthly" && <div>月別</div>}
      {activeTab === "category" && <div>カテゴリ別</div>}
    </div>
  );
};
