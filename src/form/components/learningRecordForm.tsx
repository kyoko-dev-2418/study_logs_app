import { useState } from "react";

import { SectionTitle } from "../../components/SectionTitle";
import type { RecordFormType, studyRecord } from "../../types/appTypes";
import { FormView } from "../../components/FormView";

export const LearningRecordForm = () => {
  const [studyRecord, setStudyRecord] = useState<studyRecord[] | null>(null);
  const [learningRecord, setLearningRecord] = useState<RecordFormType>({
    date: "",
    studyTime: "",
    category: "frontEnd",
    memo: "",
  });
  const [error, setError] = useState<string[]>([]);

  const setLearningRecordValue = (item: RecordFormType) => {
    setLearningRecord(item);
  };

  const formatLearningRecordForSave = (record: RecordFormType):studyRecord => {
    const num = Number(record.studyTime);
    if (isNaN(num)) throw new Error("時間：無効な数値です。入力し直してください。");

    if (
      record.category !== "frontEnd" &&
      record.category !== "backEnd" &&
      record.category !== "infrastructure"
    )throw new Error("カテゴリ：無効な値です。入力し直してください。");

      return {
        ...record,
        category:record.category,
        id: Date.now(),
        studyTime: num,
      };
  };

  const saveLearningRecordValue = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      console.log(learningRecord)
      const record = formatLearningRecordForSave(learningRecord);
      console.log(record)
      setStudyRecord(
        studyRecord === null ? [record] : [...studyRecord, record],
      );
      setLearningRecord({
        date: "",
        studyTime: "",
        category: "frontEnd",
        memo: "",
      });
    } catch (err:unknown) {
     const message=getErrorMessage(err);
      setError(error.length>0?[...error, message]:[message]);
    }
  };
  const getErrorMessage=(error:unknown)=>{
    if(error instanceof Error)return error.message;
    return String(error);
  }

  return (
    <div className="inner min-w-sm">
      <SectionTitle img={"/form.png"} text={"学習の記録をつける"} />
      <FormView
        learningRecord={learningRecord}
        setLearningRecordValue={setLearningRecordValue}
        saveLearningRecordValue={saveLearningRecordValue}
      />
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
