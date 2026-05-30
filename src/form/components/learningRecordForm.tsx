import { useState } from "react";

import { SectionTitle } from "../../components/SectionTitle";
import type { RecordFormType, StudyRecord } from "../../types/appTypes";
import { FormView } from "../../components/FormView";
import { useRecord } from "../../context/StudyRecordContext";

export const LearningRecordForm = () => {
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
  const getErrorMessage = (error: unknown) => {
    if (error instanceof Error) return error.message;
    return String(error);
  };

  return (
    <div className="inner min-w-sm">
      <SectionTitle img={"/form.png"} text={"学習の記録をつける"} />
      <FormView
        learningRecord={learningRecord}
        setLearningRecordValue={setLearningRecordValue}
        saveLearningRecordValue={saveLearningRecordValue}
      />
      {errors.length > 0 &&
        errors.map((error) => {
          return (
            <p key={error} className="text-[#F16365] font-bold text-sm mb-2">
              {error}
            </p>
          );
        })}
      <div className="text-center">
        <input
          type="submit"
          form="learningForm"
          value="保存する"
          className="bg-customBlue text-customWhite p-3 rounded-lg w-50 border-solid border-[2px] border-customBlue duration-300 hover:text-textBlack hover:bg-[#D0D1FE]"
        />
      </div>
    </div>
  );
};
