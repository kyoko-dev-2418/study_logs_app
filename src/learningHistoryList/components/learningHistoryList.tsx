import { useState } from "react";
import { SectionTitle } from "../../components/SectionTitle";
import { EditForm } from "./EditForm";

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

type learningHistoryDataType = {
  id: number;
  date: string;
  time: number;
  category: "フロントエンド" | "インフラ" | "バックエンド";
  type: "frontEnd" | "infrastructure" | "backEnd";
  memo: string;
};

const learningHistoryListData: learningHistoryDataType[] = [
  {
    id: 1,
    date: "2026/5/10",
    time: 1,
    category: "フロントエンド",
    type: "frontEnd",
    memo: "今日は基本構文を頑張った",
  },
  {
    id: 2,
    date: "2026/5/10",
    time: 1,
    category: "インフラ",
    type: "infrastructure",
    memo: "今日はテスト勉強を頑張った",
  },
  {
    id: 3,
    date: "2026/5/11",
    time: 1,
    category: "フロントエンド",
    type: "frontEnd",
    memo: "今日は基本構文を頑張った",
  },
  {
    id: 4,
    date: "2026/5/12",
    time: 1,
    category: "バックエンド",
    type: "backEnd",
    memo: "今日は基本構文を頑張った",
  },
];

export const LearningHistoryList = () => {
  const [activeTab, setActiveTab] = useState<learningHistoryTabType>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const tabClass = "p-2 border-[2px] border-solid shadow-md rounded-md w-[25%]";
  const buttonClass =
    "p-[6px] border-solid border-[1px] border-customBlue rounded-md duration-300  hover:bg-[#D0D1FE]";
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

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const filterLearningHistoryList =
    activeTab !== "all"
      ? learningHistoryListData.filter((data) => {
          return data.type === activeTab;
        })
      : learningHistoryListData;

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
      <table>
        <thead>
          <tr className="bg-lineGray">
            <th className="w-[15%]">日付</th>
            <th className="w-[15%]">カテゴリ</th>
            <th className="w-[10%]">学習時間</th>
            <th className="w-[60%]">メモ</th>
          </tr>
        </thead>

        <tbody>
          {filterLearningHistoryList.map((item) => {
            return (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.category}</td>
                <td className="text-right ">{item.time}</td>
                <td>
                  <div className="h-full flex gap-1 justify-between">
                    {item.memo}
                    <div className="flex gap-1">
                      <button
                        className={`${buttonClass} bg-customBlue`}
                        onClick={() => setIsModalOpen((prev) => !prev)}
                      >
                        <img
                          className="w-[15px] h-[15px]"
                          src="/edit.png"
                          alt="編集アイコン"
                        />
                      </button>
                      <button className={`${buttonClass} bg-customWhite`}>
                        <img
                          className="w-[15px] h-[15px]"
                          src="trash-box.png"
                          alt="ゴミ箱アイコン"
                        />
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {isModalOpen === true && <EditForm handleCloseModal={handleCloseModal} />}
    </div>
  );
};
