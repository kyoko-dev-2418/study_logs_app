import { useState } from "react";
import type { RecordFormType, StudyRecord } from "../../types/appTypes";
import { postStudyRecords, putStudyRecord } from "../../api/FetchApi";
import { CATEGORY_LIST, type CategoryRecord } from "../../constants/category";
import { useRecordsUiState, useStudyRecords } from "../../context/useRecords";

export const useRecordForm = () => {
  const { studyRecords, setStudyRecords,} =useStudyRecords();
  const { editRecord, setEditRecord } =useRecordsUiState();
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const getInitialFormData = () => {
    const defaultRecord = {
      date: "",
      studyTime: "",
      category: "frontEnd",
      memo: "",
    };
    if (editRecord === null) return defaultRecord;

    const targetRecord = studyRecords.find(
      (record) => record.id === editRecord,
    );
    if (!targetRecord) return defaultRecord;

    return createInitialFormData(targetRecord);
  };

  const [learningRecord, setLearningRecord] = useState<RecordFormType>(() =>
    getInitialFormData(),
  );
  const [formLoading, setFormLoading] = useState(false);

  const setLearningRecordValue = (item: RecordFormType) => {
    setLearningRecord(item);
  };

  const saveLearningRecordValue = async () => {
    setFormLoading(true);
    try {
      const validateRecord = validateLearningRecord(learningRecord);
      if (validateRecord.length > 0) {
        setFormErrors([...validateRecord]);
        return;
      }
      const base = formatLearningRecordForSave(learningRecord);
      if (editRecord !== null) {
        const putReq = { ...base, id: editRecord };
        const putResult = await putStudyRecord(putReq, editRecord);
        setStudyRecords((prev) =>
          prev.map((item) => (putResult.id === item.id ? putResult : item)),
        );
        setEditRecord(null);
        return;
      }

      const postReq = { ...base};
      const postResult = await postStudyRecords(postReq);
      setStudyRecords((prev) =>
        prev.length === 0 ? [postResult] : [...prev, postResult],
      );

      setFormErrors([]);
      setLearningRecord({
        date: "",
        studyTime: "",
        category: "frontEnd",
        memo: "",
      });
      setEditRecord(null);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setFormErrors([message]);
    } finally {
      setFormLoading(false);
    }
  };

  return {
    learningRecord,
    formErrors,
    setLearningRecordValue,
    saveLearningRecordValue,
    formLoading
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

const formatLearningRecordForSave = (record: RecordFormType) => {
  const num = Number(record.studyTime);
  if (isNaN(num))
    throw new Error("時間：無効な数値です。入力し直してください。");

  function assertCategory(category:string):asserts category is CategoryRecord{
    if (
      !CATEGORY_LIST.includes(category as CategoryRecord)
    ) 
    throw new Error("カテゴリ：無効な値です。入力し直してください。");
  }
  assertCategory(record.category);
  return {
    ...record,
    category: record.category,
    studyTime: num,
  } as const;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return String(error);
};

const dateEditFormat = (date: string) => {
  const newDate = new Date(date);
  if (isNaN(newDate.getTime()))
    throw new Error("日付が不正な値です。入力し直してください。");
  const year = newDate.getFullYear();
  const month = String(newDate.getMonth() + 1).padStart(2, "0");
  const day = String(newDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const createInitialFormData = (targetRecord: StudyRecord) => {
  try {
    const date = dateEditFormat(targetRecord.date);
    return {
      date: date,
      studyTime: String(targetRecord.studyTime),
      category: targetRecord.category,
      memo: targetRecord.memo,
    };
  } catch (err) {
    console.error("日付が不正な値です", err);
    return {
      date: "",
      studyTime: String(targetRecord.studyTime),
      category: targetRecord.category,
      memo: targetRecord.memo,
    };
  }
};
