export type studyRecord={
    id:number;
    date:string;
    studyTime:number;
    category:categoryRecord;
    memo:string;
}
export type categoryRecord="frontEnd"|"backEnd"|"infrastructure";

export interface RecordFormType{
    date:string;
    studyTime:string;
    category:string;
    memo:string;
};