import { SectionTitle } from "../../components/SectionTitle";
import { FormView } from "../../components/FormView";
import { useRecordForm } from "../hooks/useRecordForm";

interface LearningRecordFormProps{
  userId:string;
}


export const LearningRecordForm = ({userId}:LearningRecordFormProps) => {
  const {
    formErrors,
    learningRecord,
    setLearningRecordValue,
    saveLearningRecordValue,
    formLoading,
  } = useRecordForm();

  return (
    <div className="inner min-w-sm relative max-lg:min-w-auto max-lg:w-[100%]">
      <SectionTitle img={"/form.png"} text={"学習の記録をつける"} />
      {formLoading && (
        <div className="section-loading-overlay">
          <p className="text-center mb-2">書き込み中...</p>
          <div className="spinner"></div>
        </div>
      )}
          <FormView
            learningRecord={learningRecord}
            setLearningRecordValue={setLearningRecordValue}
            saveLearningRecordValue={saveLearningRecordValue}
            userId={userId}
          />
          {formErrors.length > 0 &&
            formErrors.map((error) => {
              return (
                <p
                  key={error}
                  className="text-[#F16365] font-bold text-sm mb-2"
                >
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
