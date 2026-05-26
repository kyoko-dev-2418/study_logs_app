import { FormView } from "../../components/FormView";
import { SectionTitle } from "../../components/SectionTitle";

export const LearningRecordForm = () => {
  
  return (
    <div className="inner min-w-sm">
      <SectionTitle img={"/form.png"} text={"学習の記録をつける"} />
      <FormView/>
      <div className="text-center">
        <button
          type="submit"
          className="bg-customBlue text-customWhite p-3 rounded-lg w-50 border-solid border-[2px] border-customBlue duration-300 hover:text-customBlue hover:bg-customWhite"
        >
          保存する
        </button>
      </div>
    </div>
  );
};
