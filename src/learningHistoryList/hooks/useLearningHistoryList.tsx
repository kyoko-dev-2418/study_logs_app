import { useMemo, useState } from "react";
import { deleteStudyRecord } from "../../api/FetchApi";
import type { StudyRecord } from "../../types/appTypes";
import type { LearningHistoryDataType } from "../types/learningHistoryListType";
import { CATEGORY_MAP } from "../../constants/category";
import { useStudyRecords } from "../../context/useRecords";
import { dateFormatForList } from "../../utils/date";

export const useLearningHistoryList = () => {
  const { studyRecords, setStudyRecords } = useStudyRecords();
  const [listLoading, setListLoading] = useState(false);
 
  const studyRecordsList:LearningHistoryDataType[] =useMemo(()=>{
    const sortedRecords=[...studyRecords].sort((a, b)=>new Date(b.date).getTime()-new Date(a.date).getTime())
    return sortedRecords.map((record) => {
          const time = String(record.studyTime);
          const date = dateFormatForList(record.date);
          const categoryType = CATEGORY_MAP[record.category];
          return {
            ...record,
            studyTime: time,
            date: date,
            type: categoryType,
          };
        });
  },[studyRecords])

  // const sortStudyRecordsList:LearningHistoryDataType[] =studyRecordsList.sort((a, b)=>new Date(b.date).getTime()-new Date(a.date).getTime());
 
    

  const deleteRecordList = async (id: string) => {
    setListLoading(true);
    try {
      const deleteResult = await deleteStudyRecord(id);
      const newList: StudyRecord[] = studyRecords.filter(
        (record) => record.id !== deleteResult.id,
      );
      setStudyRecords(newList);
    } catch (error) {
      console.error("削除処理中にエラーが発生しました", error);
    } finally {
      setListLoading(false);
    }
  };

  return { studyRecordsList, deleteRecordList, listLoading };
};

