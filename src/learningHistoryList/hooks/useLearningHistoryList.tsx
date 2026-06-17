import { useState } from "react";
import { deleteStudyRecord } from "../../api/FetchApi";
import { useRecord } from "../../context/StudyRecordContext";
import type { StudyRecord } from "../../types/appTypes";
import type { LearningHistoryDataType } from "../types/learningHistoryListType";

const CATEGORY_MAP = {
  frontEnd: "フロントエンド",
  backEnd: "バックエンド",
  infrastructure: "インフラ",
} as const;

export const useLearningHistoryList = () => {
  const { studyRecords,setStudyRecords } = useRecord();
  const [listLoading, setListLoading] = useState(false);
  const studyRecordsList:LearningHistoryDataType[] =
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

        const deleteRecordList=async(id:string)=>{
          setListLoading(true);
          try{
            const deleteResult=await deleteStudyRecord(id);
          const newList:StudyRecord[]=studyRecords.filter((record)=> record.id!==deleteResult.id)
          setStudyRecords(newList)
          }catch(error){
            console.error("削除処理中にエラーが発生しました",error)
          }finally{
            setListLoading(false);
          }
          
        }

        
        console.log(studyRecordsList)
  return {studyRecordsList,deleteRecordList,listLoading};
};

const dateFormat = (date: string) => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2,'0');
  const day = String(newDate.getDate()).padStart(2,'0');
  return `${year}/${month}/${day}`;
};