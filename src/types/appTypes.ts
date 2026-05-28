export type studyRecord={
    id:number;
    date:string;
    studyTime:number;
    category:"frontEnd"|"backEnd"|"infrastructure";
    memo:string;
}

export interface RecordFormType{
    id:number;
    date:string;
    studyTime:string;
    category:string;
    memo:string;
};