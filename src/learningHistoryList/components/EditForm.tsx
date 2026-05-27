import { FormView } from "../../components/FormView";
import { SectionTitle } from "../../components/SectionTitle";

interface editFormProps{
handleCloseModal:()=>void;
}

export const EditForm = ({handleCloseModal}:editFormProps) => {
  return (
    <div className="fixed bg-black/80 inset-0">
      <div className="absolute bg-customLightGray p-5 h-[70%] w-[70%] inset-0 m-auto rounded-sm">
        <SectionTitle img={"/edit-b.png"} text={"編集"} />
        <FormView />
        <div className="flex justify-center gap-1">
          <button
            type="submit"
            className="bg-customBlue text-customWhite p-3 rounded-lg w-50 border-solid border-[2px] border-customBlue duration-300 hover:text-textBlack hover:bg-[#D0D1FE]"
          >
            保存する
          </button>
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
