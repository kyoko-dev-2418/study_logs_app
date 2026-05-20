import { SectionTitle } from "./SectionTitle";

export const LearningRecordForm = () => {
  const indexClass =
    "shrink-0 py-[3px] px-[5px]  border-[1px] border-solid border-borderGray shadow-md rounded-xs w-[86%]";
  return (
    <div className="border-solid border-lineGray bg-customWhite min-w-sm py-6 px-4">
      <SectionTitle img={"/form.png"} text={"学習の記録をつける"} />
      <form
        // onSubmit={}
        className="flex flex-col gap-6 "
      >
        <div className="flex  items-start">
          <label>日付：</label>
          <input type="date" name="date" className={`${indexClass}`} />
        </div>
        <div className="flex  items-start">
          <label>時間：</label>
          <input type="text" name="time" className={`${indexClass}`} />
        </div>
        <div>
          <label>カテゴリ：</label>
          <div className="flex flex-col gap-1">
            <label>
              <input type="radio" name="category" checked />
              フロントエンド
            </label>

            <label>
              <input type="radio" name="category" />
              バックエンド
            </label>
            <label>
              <input type="radio" name="category" />
              インフラ
            </label>
          </div>
        </div>
        <div className="flex items-start">
          <label>メモ：</label>
          <input type="textarea" name="memo" className={`${indexClass} h-20`} />
        </div>
        <div className="mx-auto">
          <button
            type="submit"
            className="bg-customBlue text-customWhite p-3 rounded-lg w-50 border-solid border-[1px] border-customBlue hover:duration-300 hover:text-customBlue hover:bg-customWhite"
          >
            保存する
          </button>
        </div>
      </form>
    </div>
  );
};
