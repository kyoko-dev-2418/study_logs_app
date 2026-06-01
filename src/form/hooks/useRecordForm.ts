import { useState } from "react";
import { useRecord } from "../../context/StudyRecordContext";
import type { RecordFormType } from "../../types/appTypes";

export const useRecordForm = () => {
  const { studyRecords, setStudyRecords, editRecord,setEditRecord } = useRecord();
  const [learningRecord, setLearningRecord] = useState<RecordFormType>(() => {
    if (editRecord === null) {
      return {
        date: "",
        studyTime: "",
        category: "frontEnd",
        memo: "",
      };
    }

    const targetRecord = studyRecords.find(
      (record) => record.id === editRecord,
    );
    if (!targetRecord) {
      return {
        date: "",
        studyTime: "",
        category: "frontEnd",
        memo: "",
      };
    }

    const date = dateEditFormat(targetRecord.date);

    return {
      date: date,
      studyTime: String(targetRecord.studyTime),
      category: targetRecord.category,
      memo: targetRecord.memo,
    };
  });

  const [errors, setErrors] = useState<string[]>([]);

  const setLearningRecordValue = (item: RecordFormType) => {
    setLearningRecord(item);
  };

  const formatLearningRecordForSave = (record: RecordFormType) => {
    const num = Number(record.studyTime);
    if (isNaN(num))
      throw new Error("時間：無効な数値です。入力し直してください。");

    if (
      record.category !== "frontEnd" &&
      record.category !== "backEnd" &&
      record.category !== "infrastructure"
    )
      throw new Error("カテゴリ：無効な値です。入力し直してください。");

    return {
      ...record,
      category: record.category,
      studyTime: num,
    } as const;
  };

  const saveLearningRecordValue = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const validateRecord = validateLearningRecord(learningRecord);
      if (validateRecord.length > 0) {
        setErrors([...validateRecord]);
        return;
      }
      const base = formatLearningRecordForSave(learningRecord);
      if (editRecord !== null) {
        setStudyRecords((prev) =>
          prev.map((item) =>
            editRecord === item.id ? { ...base, id: editRecord } : item,
          ),
        );
        return;
      }
      const newRecord = { ...base, id: Date.now() };
      setStudyRecords(
        studyRecords.length === 0 ? [newRecord] : [...studyRecords, newRecord],
      );

      setErrors([]);
      setLearningRecord({
        date: "",
        studyTime: "",
        category: "frontEnd",
        memo: "",
      });
      
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setErrors([message]);
    }finally{
      setEditRecord(null);
    }
  };

  return {
    learningRecord,
    errors,
    setLearningRecordValue,
    saveLearningRecordValue,
  };
};

const validateLearningRecord = (item: RecordFormType) => {
  const newError: string[] = [];
  if (!item.date.trim()) newError.push("日付を入力してください。");
  if (!item.studyTime.trim()) newError.push("学習時間を入力してください。");
  if (!item.category.trim()) newError.push("カテゴリを入力してください。");
  if (!item.memo.trim()) newError.push("メモを入力してください。");

  return newError;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return String(error);
};

const dateEditFormat = (date: string) => {
  const newDate = new Date(date);
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2, "0");
  const day = String(newDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
