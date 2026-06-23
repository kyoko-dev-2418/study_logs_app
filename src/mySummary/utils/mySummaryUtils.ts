import type { StudyRecord } from "../../types/appTypes";

export const getTotalStudyTime=(records: StudyRecord[])=>{
const total=records.reduce((sum, record) => sum + record.studyTime, 0);
return total;
}