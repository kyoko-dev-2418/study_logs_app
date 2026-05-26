export const FormView = () => {
    const indexClass =
    "shrink-0 py-[3px] px-[5px]  border-[1px] border-solid border-lineGray shadow-md rounded-xs grow";
  return (
    <form
      // onSubmit={}
      className="flex flex-col gap-6 mb-4"
    >
      <div className="flex  items-start">
        <label>日付：</label>
        <input type="date" name="date" className={`${indexClass}`} />
      </div>
      <div className="flex  items-start">
        <label>時間：</label>
        <input type="number" name="time" className={`${indexClass}`} />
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
    </form>
  );
};
