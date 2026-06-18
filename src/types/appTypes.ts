import type {  CategoryRecord } from "../constants/category";

export type StudyRecord = {
  id: string;
  date: string;
  studyTime: number;
  category: CategoryRecord;
  memo: string;
};

export type StudyRecordRequest = {
  date: string;
  studyTime: number;
  category: CategoryRecord;
  memo: string;
};



export interface RecordFormType {
  date: string;
  studyTime: string;
  category: string;
  memo: string;
}
