import { useState } from "react";
import { SectionTitle } from "../../components/SectionTitle";

type learningHistoryTabType = "all" | "frontEnd" | "infrastructure" | "backEnd";
type learningHistoryTabListType =
  | {
      title: "全て";
      type: "all";
      border: "border-customBlue";
      color: "bg-customBlue";
    }
  | {
      title: "フロントエンド";
      type: "frontEnd";
      border: "border-customLightBlue";
      color: "bg-customLightBlue";
    }
  | {
      title: "インフラ";
      type: "infrastructure";
      border: "border-customOrange";
      color: "bg-customOrange";
    }
  | {
      title: "バックエンド";
      type: "backEnd";
      border: "border-customDarkBlue";
      color: "bg-customDarkBlue";
    };




    

export const LearningHistoryList = () => {
  const [activeTab, setActiveTab] = useState<learningHistoryTabType>("all");
  const tabClass =
    "p-2 border-[2px] border-solid shadow-md rounded-md w-[25%]";
  const learningHistoryTabList: learningHistoryTabListType[] = [
    {
      title: "全て",
      type: "all",
      border: "border-customBlue",
      color: "bg-customBlue",
    },
    {
      title: "フロントエンド",
      type: "frontEnd",
      border: "border-customLightBlue",
      color: "bg-customLightBlue",
    },
    {
      title: "インフラ",
      type: "infrastructure",
      border: "border-customOrange",
      color: "bg-customOrange",
    },
    {
      title: "バックエンド",
      type: "backEnd",
      border: "border-customDarkBlue",
      color: "bg-customDarkBlue",
    },
  ];

  const handleTabClick = (tab: learningHistoryTabType) => {
    setActiveTab(tab);
  };
  return (
    <div className="mt-8">
      <SectionTitle img={"/learning_history.png"} text={"学習履歴"} />

      <div className="flex gap-1 mb-4">
        {learningHistoryTabList.map((item) => {
          return (
            <button
              key={item.type}
              onClick={() => handleTabClick(`${item.type}`)}
              className={`${tabClass}  ${item.border}  ${activeTab === `${item.type}` ? "bg-customWhite text-textBlack" : `${item.color} text-customWhite`} `}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* {activeTab === "daily" && <DailyAnalysis/>}
            {activeTab === "monthly" && <MonthlyAnalysis/>}
            {activeTab === "category" && <CategoryAnalysis/>} */}
    </div>
  );
};
