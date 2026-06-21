import { useContext } from "react";
import{StudyRecordContext,StudyUiStateContext}from "./StudyRecordContext";

export const useStudyRecords = () => {
  const context = useContext(StudyRecordContext);
  if (context === undefined) {
    throw new Error("useRecord must be used within a RecordProvider");
  }
  return context;
};

export const useRecordsUiState = () => {
  const context = useContext(StudyUiStateContext);
  if (context === undefined) {
    throw new Error("useRecord must be used within a RecordProvider");
  }
  return context;
};


