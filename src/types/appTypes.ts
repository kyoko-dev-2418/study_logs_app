import type { CATEGORY_LIST } from "../constants/appConstants";

export type StudyRecord={
    id:string;
    date:string;
    studyTime:number;
    category:CategoryRecord;
    memo:string;
}

export type StudyRecordRequest={
    date:string;
    studyTime:number;
    category:CategoryRecord;
    memo:string;
}

// export type CategoryRecord="frontEnd"|"backEnd"|"infrastructure";
export type CategoryRecord=typeof CATEGORY_LIST[number];

export interface RecordFormType{
    date:string;
    studyTime:string;
    category:string;
    memo:string;
};