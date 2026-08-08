import type { CategoryRecord } from "../constants/category";
import supabase from "../lib/supabase";
import type { StudyRecord, StudyRecordRequest } from "../types/appTypes";


type StudyRecordResponse = {
  id: string;
  date: string;
  study_time: number;
  category: CategoryRecord;
  memo: string;
  user_id:string
};
type StudyRecordEntity = {
  date: string;
  study_time: number;
  category: CategoryRecord;
  memo: string;
  user_id:string
};
export const convertStudyRecords = (
  records: StudyRecordResponse[],
): StudyRecord[] => {
  return records.map((record) => {
    return {
      id: record.id,
      date: record.date,
      studyTime: record.study_time,
      category: record.category,
      memo: record.memo,
      userId:record.user_id
    }
  });
};
export const toStudyRecordEntity = (
  record: StudyRecordRequest,
): StudyRecordEntity => {
    return {
      date: record.date,
      study_time: record.studyTime,
      category: record.category,
      memo: record.memo,
      user_id:record.userId
    }
};
export const toStudyRecordRequestModel = (
  record: StudyRecordResponse,
): StudyRecord => {
    return {
      id: record.id,
      date: record.date,
      studyTime: record.study_time,
      category: record.category,
      memo: record.memo,
      userId:record.user_id
    }
};

// GET
export const getStudyRecords = async (): Promise<StudyRecord[]> => {
  try {
    const { data, error } = await supabase.from("study_records").select("*");
    if (error||!data) throw error;
    console.log(data);
    return convertStudyRecords(data);
  } catch (error) {
    console.error(error);
    throw new Error("データの取得処理でエラーが発生しました。", {
      cause: error,
    });
  }
};

// POST
export const postStudyRecords = async (
  record: StudyRecordRequest,
): Promise<StudyRecord> => {
  try {
    const { data, error } = await supabase.from("study_records").insert(toStudyRecordEntity(record)).select().single();
    if (error||!data) throw error;
    console.log(data);
    return toStudyRecordRequestModel(data);
  } catch (error) {
    console.error(error);
    throw new Error("データの登録処理でエラーが発生しました。", {
      cause: error,
    });
  }
};

// PUT
export const putStudyRecord = async (
  record: StudyRecord,
  id: string,
): Promise<StudyRecord> => {
  try {
    const { data, error } = await supabase.from("study_records").update(toStudyRecordEntity(record)).eq('id',id).select().single();
    if (error||!data) throw error;
    console.log(data);
    return toStudyRecordRequestModel(data);
  } catch (error) {
    console.error(error);
    throw new Error("データの更新処理でエラーが発生しました。", {
      cause: error,
    });
  }
};

// DELETE
export const deleteStudyRecord = async (id: string): Promise<StudyRecord> => {
  try {
    const { data, error } = await supabase.from("study_records").delete().eq('id',id).select().single();
    if (error||!data) throw error;
    console.log(data);
    return toStudyRecordRequestModel(data);
  } catch (error) {
    console.error(error);
    throw new Error("データの削除処理でエラーが発生しました", { cause: error });
  }
};
