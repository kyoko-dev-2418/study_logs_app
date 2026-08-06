import { FormView } from "../../components/FormView";
import { SectionTitle } from "../../components/SectionTitle";
import { useRecordForm } from "../../form/hooks/useRecordForm";


interface editFormProps {
  handleCloseModal: () => void;
  editRecord:string|null;
  userId:string;
}

export const EditForm = ({ handleCloseModal,editRecord,userId }: editFormProps) => {
  const {
    formErrors,
    learningRecord,
    setLearningRecordValue,
    saveLearningRecordValue,
    formLoading
  } = useRecordForm();

  return (
    <div className="fixed bg-black/80 inset-0">
      <div className="absolute bg-customLightGray p-5 h-[70%] w-[70%] inset-0 m-auto rounded-sm max-sm:w-[90%]">
        <SectionTitle img={"/edit-b.png"} text={"編集"} />
        {formLoading && (
        <div className="section-loading-overlay">
          <p className="text-center mb-2">更新中...</p>
          <div className="spinner"></div>
        </div>
      )}
        <FormView
          learningRecord={learningRecord}
          setLearningRecordValue={setLearningRecordValue}
          saveLearningRecordValue={saveLearningRecordValue}
          editRecord={editRecord}
          userId={userId}
        />
        <div className="flex gap-1">
        {formErrors.length > 0 &&
          formErrors.map((error) => {
            return (
              <p key={error} className="text-[#F16365] font-bold text-xs ">
                {error}
              </p>
            );
          })}
          </div>
        <div className="flex justify-center gap-1 mt-2">
          <input
            type="submit"
            form="editForm"
            value={"保存する"}
            className="bg-customBlue text-customWhite p-3 rounded-lg w-50 border-solid border-[2px] border-customBlue duration-300 hover:text-textBlack hover:bg-[#D0D1FE]"
          />
          <button
            onClick={handleCloseModal}
            type="submit"
            className="bg-customWhite text-customBlue p-3 rounded-lg w-50 border-solid border-[2px] border-customBlue duration-300 hover:text-textBlack hover:bg-[#D0D1FE]"
          >
            キャンセル
          </button>
        </div>
      </div>
    </div>
  );
};
