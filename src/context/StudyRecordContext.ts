import {
  createContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { StudyRecord } from "../types/appTypes";

interface StudyRecordContextType {
  studyRecords: StudyRecord[];
  setStudyRecords: Dispatch<SetStateAction<StudyRecord[]>>;
}
type StudyUiStateContextType = {
  editRecord: string | null;
  setEditRecord: Dispatch<SetStateAction<string | null>>;
  loading: boolean;
  error: string | null;
};

export const StudyRecordContext = createContext<StudyRecordContextType | undefined>(
  undefined,
);
export const StudyUiStateContext = createContext<StudyUiStateContextType | undefined>(
  undefined,
);


