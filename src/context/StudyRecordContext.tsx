import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { StudyRecord } from "../types/appTypes";
import { getStudyRecords } from "../api/FetchApi";

interface StudyRecordContextType {
  studyRecords: StudyRecord[];
  setStudyRecords: Dispatch<SetStateAction<StudyRecord[]>>;
  editRecord: number | null;
  setEditRecord: Dispatch<SetStateAction<number | null>>;
}

interface RecordProviderProps {
  children: ReactNode;
}

const StudyRecordContext = createContext<StudyRecordContextType | undefined>(
  undefined,
);

const RecordProvider = ({ children }: RecordProviderProps) => {
  const [studyRecords, setStudyRecords] = useState<StudyRecord[]>([]);
  const [editRecord, setEditRecord] = useState<number | null>(null);

  useEffect(() => {
    const fetchStudyRecords = async () => {
      try {
        const res=await getStudyRecords();
        console.log(res)
        setStudyRecords(res);
      } catch(error) {
        console.error(error);
      }
    };
    fetchStudyRecords();
  }, []);

  return (
    <StudyRecordContext.Provider
      value={{ studyRecords, setStudyRecords, editRecord, setEditRecord }}
    >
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
