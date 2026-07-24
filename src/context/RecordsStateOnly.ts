import { useRecordsState } from "./useRecords";

export const RecordsStateOnly = () => {
  useRecordsState();
  return null;
};