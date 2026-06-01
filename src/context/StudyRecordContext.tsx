import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { StudyRecord } from "../types/appTypes";

interface StudyRecordContextType{
    studyRecords:StudyRecord[]
    setStudyRecords:Dispatch<SetStateAction<StudyRecord[]>>
    editRecord:number|null
    setEditRecord:Dispatch<SetStateAction<number|null>>
}

interface RecordProviderProps {
  children: ReactNode;
}

const StudyRecordContext = createContext< StudyRecordContextType | undefined>(
  undefined,
);

const RecordProvider = ({ children }: RecordProviderProps) => {
  const [studyRecords, setStudyRecords] = useState<StudyRecord[]>([]);
   const [editRecord, setEditRecord] = useState<number | null>(null);

  return (
    <StudyRecordContext.Provider value={{ studyRecords, setStudyRecords,editRecord, setEditRecord }}>
      {children}
    </StudyRecordContext.Provider>
  );
};

const useRecord = () => {
  const context = useContext(StudyRecordContext);
  if (context === undefined) {
    throw new Error("useRecord must be used within a RecordProvider");
  }
  return context;
};

export { RecordProvider, useRecord };
