import { useState } from "react";

import { SectionTitle } from "../../components/SectionTitle";
import type {
  RecordFormType,
  // studyRecord
} from "../../types/appTypes";
import { FormView } from "../../components/FormView";
export const LearningRecordForm = () => {
  // const [studyRecord, setStudyRecord] = useState<studyRecord[] | null>(null);
  const [learningRecord, setLearningRecord] = useState<RecordFormType>({
    id: 0,
    date: "",
    studyTime: "",
    category: "",
    memo: "",
  });

  const setLearningRecordValue = (item: RecordFormType) => {
    setLearningRecord(item);
  };

  return (
    <div className="inner min-w-sm">
      <SectionTitle img={"/form.png"} text={"学習の記録をつける"} />
      <FormView
        learningRecord={learningRecord}
        setLearningRecordValue={setLearningRecordValue}
      />
      <div className="text-center">
        <button
          type="submit"
          className="bg-customBlue text-customWhite p-3 rounded-lg w-50 border-solid border-[2px] border-customBlue duration-300 hover:text-textBlack hover:bg-[#D0D1FE]"
        >
          保存する
        </button>
      </div>
    </div>
  );
};
