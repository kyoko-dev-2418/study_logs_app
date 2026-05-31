import { FormView } from "../../components/FormView";
import { SectionTitle } from "../../components/SectionTitle";
import { useRecordForm } from "../../form/hooks/useRecordForm";

interface editFormProps {
  handleCloseModal: () => void;
}

export const EditForm = ({ handleCloseModal }: editFormProps) => {
  const {
    errors,
    learningRecord,
    setLearningRecordValue,
    saveLearningRecordValue,
  } = useRecordForm();
  console.log(errors)
  return (
    <div className="fixed bg-black/80 inset-0">
      <div className="absolute bg-customLightGray p-5 h-[70%] w-[70%] inset-0 m-auto rounded-sm">
        <SectionTitle img={"/edit-b.png"} text={"編集"} />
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
        <div className="flex justify-center gap-1">
          <input
            type="submit"
             form="learningForm"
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
