import { useState } from "react";
import { SectionTitle } from "../../components/SectionTitle";
import { EditForm } from "./EditForm";
import { useRecord } from "../../context/StudyRecordContext";
import type { CategoryRecord, StudyRecord } from "../../types/appTypes";

type learningHistoryTabType = "all" | "frontEnd" | "infrastructure" | "backEnd";

type learningHistoryDataType = {
  id: number;
  date: string;
  studyTime: string;
  category: CategoryRecord;
  type: "フロントエンド" | "インフラ" | "バックエンド";
  memo: string;
};

const CATEGORY_MAP = {
  frontEnd: "フロントエンド",
  backEnd: "バックエンド",
  infrastructure: "インフラ",
} as const;

export const useLearningHistoryList = () => {
  const { studyRecords,setStudyRecords } = useRecord();
  const studyRecordsList:learningHistoryDataType[] =
    studyRecords.length === 0
      ? []
      : studyRecords.map((record) => {
          const time = String(record.studyTime);
          const date = dateFormat(record.date);
          const categoryType = CATEGORY_MAP[record.category];
          return {
            ...record,
            studyTime: time,
            date: date,
            type: categoryType,
          };
        });

        const deleteRecordList=(id:number)=>{
          const newList:StudyRecord[]=studyRecords.filter((record)=> record.id!==id)
          setStudyRecords(newList)
        }
        console.log(studyRecordsList)
  return {studyRecordsList,deleteRecordList};
};

const dateFormat = (date: string) => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();
  const month = newDate.getMonth() + 1;
  const day = newDate.getDate();
  return `${year}/${month}/${day}`;
};

// const learningHistoryListData: learningHistoryDataType[] = [
//   {
//     id: 1,
//     date: "2026/5/10",
//     time: 1,
//     category: "フロントエンド",
//     type: "frontEnd",
//     memo: "今日は基本構文を頑張った",
//   },
//   {
//     id: 2,
//     date: "2026/5/10",
//     time: 1,
//     category: "インフラ",
//     type: "infrastructure",
//     memo: "今日はテスト勉強を頑張った",
//   },
//   {
//     id: 3,
//     date: "2026/5/11",
//     time: 1,
//     category: "フロントエンド",
//     type: "frontEnd",
//     memo: "今日は基本構文を頑張った",
//   },
//   {
//     id: 4,
//     date: "2026/5/12",
//     time: 1,
//     category: "バックエンド",
//     type: "backEnd",
//     memo: "今日は基本構文を頑張った",
//   },
// ];

export const LearningHistoryList = () => {
  const {studyRecordsList,deleteRecordList} = useLearningHistoryList();
  const [activeTab, setActiveTab] = useState<learningHistoryTabType>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const tabClass = "p-2 border-[2px] border-solid shadow-md rounded-md w-[25%]";
  const buttonClass =
    "p-[6px] border-solid border-[1px] border-customBlue rounded-md duration-300  hover:bg-[#D0D1FE]";
  const learningHistoryTabList = [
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
  ] as const;

  const handleTabClick = (tab: learningHistoryTabType) => {
    setActiveTab(tab);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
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
      {filterLearningHistoryList.length === 0 && (
          <p className="text-center">保存された項目はありません。</p>
        )}
        {
          filterLearningHistoryList.length>0&&(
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
                <td className="text-right ">{item.studyTime}</td>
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
                      <button onClick={()=>deleteRecordList(item.id)} className={`${buttonClass} bg-customWhite`}>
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
          )
        }
      

      {isModalOpen === true && <EditForm handleCloseModal={handleCloseModal} />}
    </div>
  );
};
