import { useContext } from "react";
import{StudyRecordContext,StudyUiStateContext}from "./StudyRecordContext";

export const useStudyRecords = () => {
  const context = useContext(StudyRecordContext);
  if (context === undefined) {
    throw new Error("useStudyRecords must be used within a StudyRecordProvider");
  }
  return context;
};

export const useRecordsUiState = () => {
  const context = useContext(StudyUiStateContext);
  if (context === undefined) {
    throw new Error("useRecordsUiState must be used within a StudyUiStateProvider");
  }
  return context;
};


