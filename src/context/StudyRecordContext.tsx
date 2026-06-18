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
import { CATEGORY_LIST, type CategoryRecord } from "../constants/category";

interface StudyRecordContextType {
  studyRecords: StudyRecord[];
  setStudyRecords: Dispatch<SetStateAction<StudyRecord[]>>;
  editRecord: string | null;
  setEditRecord: Dispatch<SetStateAction<string | null>>;
  loading: boolean;
  error:string|null;
}

interface RecordProviderProps {
  children: ReactNode;
}

const StudyRecordContext = createContext<StudyRecordContextType | undefined>(
  undefined,
);

const RecordProvider = ({ children }: RecordProviderProps) => {
  const [studyRecords, setStudyRecords] = useState<StudyRecord[]>([]);
  const [editRecord, setEditRecord] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,setError]=useState<string|null>(null);

  useEffect(() => {
    const fetchStudyRecords = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await getStudyRecords();
        const validatedData = getValidatedRecords(res);
        setStudyRecords(validatedData);
      } catch (error) {
        console.error(error);
        setError("学習履歴の取得に失敗しました")
      } finally {
        setLoading(false);
      }
    };
    fetchStudyRecords();
  }, []);

  return (
    <StudyRecordContext.Provider
      value={{
        studyRecords,
        setStudyRecords,
        editRecord,
        setEditRecord,
        loading,
        error
      }}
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





const validateRecord = (item: unknown): item is StudyRecord => {
  if (typeof item !== "object" || item === null) {
    console.error("型が壊れています", item);
    return false;
  }

  // 必須項目が存在するかどうか
  if (!("id" in item) || item.id == null) {
    console.error("idが保存されていません");
    return false;
  }
  if (!("date" in item) || item.date == null) {
    console.error("日付が保存されていません");
    return false;
  }
  if (!("studyTime" in item) || item.studyTime == null) {
    console.error("学習時間が保存されていません");
    return false;
  }
  if (!("category" in item) || item.category == null) {
    console.error("カテゴリが保存されていません");
    return false;
  }
  if (!("memo" in item) || item.memo == null) {
    console.error("メモが保存されていません");
    return false;
  }

  // 型チェック
  if (typeof item.id !== "string") {
    console.error("idはstringである必要があります");
    return false;
  }
  if (typeof item.date !== "string" || isNaN(new Date(item.date).getTime())) {
    console.error("日付の型が不正です");
    return false;
  }
  if (typeof item.studyTime !== "number") {
    console.error("学習時間はnumberである必要があります");
    return false;
  }
  
  if (
    !CATEGORY_LIST.includes(item.category as CategoryRecord)
  ) {
    console.error("カテゴリの型が不正です");
    return false;
  }
  if (typeof item.memo !== "string") {
    console.error("メモはstringである必要があります");
    return false;
  }

  // すべてのチェックを通過したら有効
  return true;
};

const getValidatedRecords = (res: unknown) => {
  if (!Array.isArray(res))
    throw new Error("レスポンスは配列である必要があります");
  return res.filter(validateRecord);
};
