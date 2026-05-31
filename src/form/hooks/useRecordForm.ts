import { useState } from "react";
import { useRecord } from "../../context/StudyRecordContext";
import type { RecordFormType, StudyRecord } from "../../types/appTypes";

export const useRecordForm = () => {
  const { studyRecords, setStudyRecords } = useRecord();
  const [learningRecord, setLearningRecord] = useState<RecordFormType>({
    date: "",
    studyTime: "",
    category: "frontEnd",
    memo: "",
  });
  const [errors, setErrors] = useState<string[]>([]);

  const setLearningRecordValue = (item: RecordFormType) => {
    setLearningRecord(item);
  };

  const saveLearningRecordValue = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const validateRecord = validateLearningRecord(learningRecord);
      if (validateRecord.length > 0) {
        setErrors([...validateRecord]);
        return;
      }
      const record = formatLearningRecordForSave(learningRecord);
      setStudyRecords(
        studyRecords.length === 0 ? [record] : [...studyRecords, record],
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
  const formatLearningRecordForSave = (record: RecordFormType): StudyRecord => {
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
      id: Date.now(),
      studyTime: num,
    };
  };

  const getErrorMessage = (error: unknown) => {
    if (error instanceof Error) return error.message;
    return String(error);
  };