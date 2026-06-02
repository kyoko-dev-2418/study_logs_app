export type StudyRecord={
    id:number;
    date:string;
    studyTime:number;
    category:CategoryRecord;
    memo:string;
}



export type CategoryRecord="frontEnd"|"backEnd"|"infrastructure";

export interface RecordFormType{
    date:string;
    studyTime:string;
    category:string;
    memo:string;
};