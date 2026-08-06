import { useState } from "react";
import { SectionTitle } from "../../components/SectionTitle";
import { EditForm } from "./EditForm";
import type { LearningHistoryTabType } from "../types/learningHistoryListType";
import { CATEGORY_MAP } from "../../constants/category";
import { useRecordsState } from "../../context/useRecords";
import { useLearningHistoryList } from "../hooks/useLearningHistoryList";

interface LearningHistoryListProps{
  userId:string;
}

const learningHistoryTabList = [
    {
      title: "全て",
      type: "all",
      border: "border-customBlue",
      color: "bg-customBlue",
    },
    {
      title: CATEGORY_MAP["frontEnd"],
      type: "frontEnd",
      border: "border-customLightBlue",
      color: "bg-customLightBlue",
    },
    {
      title: CATEGORY_MAP["infrastructure"],
      type: "infrastructure",
      border: "border-customOrange",
      color: "bg-customOrange",
    },
    {
      title: CATEGORY_MAP["backEnd"],
      type: "backEnd",
      border: "border-customDarkBlue",
      color: "bg-customDarkBlue",
    },
  ] as const;


export const LearningHistoryList = ({userId}:LearningHistoryListProps) => {
  const { studyRecordsList, deleteRecordList, listLoading } =
    useLearningHistoryList();
  const [activeTab, setActiveTab] = useState<LearningHistoryTabType>("all");
  const { editRecord, setEditRecord } = useRecordsState();
  const tabClass = "p-2 border-[2px] border-solid shadow-md rounded-md w-[25%]";
  const buttonClass =
    "p-[6px] border-solid border-[1px] border-customBlue rounded-md duration-300  hover:bg-[#D0D1FE]";
  
  const handleTabClick = (tab: LearningHistoryTabType) => {
    setActiveTab(tab);
  };

  const handleCloseModal = () => {
    setEditRecord(null);
  };

  const filterLearningHistoryList =
    activeTab !== "all"
      ? studyRecordsList.filter((data) => {
          return data.category === activeTab;
        })
      : studyRecordsList;

  return (
    <div className="mt-8">
      <SectionTitle img={"/learning_history.png"} text={"学習履歴"} />
      {listLoading && (
        <div className="section-loading-overlay">
          <p className="text-center mb-2">削除中...</p>
          <div className="spinner"></div>
        </div>
      )}
      <div className="flex gap-1 mb-4">
        {learningHistoryTabList.map((item) => {
          return (
            <button
              key={item.type}
              onClick={() => handleTabClick(item.type)}
              className={`${tabClass}  ${item.border}  ${activeTab === `${item.type}` ? "bg-customWhite text-textBlack" : `${item.color} text-customWhite`} `}
            >
              {item.title}
            </button>
          );
        })}
      </div>
      {filterLearningHistoryList.length === 0 && (
        <p className="text-center">保存された項目はありません。</p>
      )}
      {filterLearningHistoryList.length > 0 && (
        <table className="max-lg:text-sm max-sm:text-xs">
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
                  <td>{item.type}</td>
                  <td className="text-right ">{item.studyTime}</td>
                  <td>
                    <div className="h-full flex gap-1 justify-between items-center">
                      {item.memo}
                      <div className="flex gap-1 max-sm:flex-col">
                        <button
                          type="button"
                          className={`${buttonClass} bg-customBlue`}
                          onClick={() => setEditRecord(item.id)}
                        >
                          <img
                            className="w-[15px] h-[15px]"
                            src="/edit.png"
                            alt="編集アイコン"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                            e.preventDefault();
                            deleteRecordList(item.id);
                          }}
                          className={`${buttonClass} bg-customWhite`}
                        >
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
      )}

      {editRecord !== null && (
        <EditForm handleCloseModal={handleCloseModal} editRecord={editRecord} userId={userId} />
      )}
    </div>
  );
};
