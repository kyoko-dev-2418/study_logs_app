import type { RecordFormType } from "../types/appTypes";

interface FormViewProps {
  learningRecord: RecordFormType;
  setLearningRecordValue: (item: RecordFormType) => void;
}
type Radio = {
  label: "フロントエンド" | "バックエンド" | "インフラ";
  value: "frontEnd" | "backEnd" | "infrastructure";
};

export const FormView = ({
  learningRecord,
  setLearningRecordValue,
}: FormViewProps) => {
  console.log("FormViewに届いたデータ:", learningRecord);
  const indexClass =
    "shrink-0 py-[3px] px-[5px]  border-[1px] border-solid border-lineGray shadow-md rounded-xs grow";

  const radioButtons: Radio[] = [
    {
      label: "フロントエンド",
      value: "frontEnd",
    },
    {
      label: "バックエンド",
      value: "backEnd",
    },
    {
      label: "インフラ",
      value: "infrastructure",
    },
  ];

  return (
    <form
      // onSubmit={()=>}
      className="flex flex-col gap-6 mb-4"
    >
      <div className="flex  items-start">
        <label>日付：</label>
        <input
          type="date"
          value={learningRecord.date}
          name="date"
          className={`${indexClass}`}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setLearningRecordValue({ ...learningRecord, date: e.target.value })
          }
        />
      </div>
      <div className="flex  items-start">
        <label>時間：</label>
        <input
          type="number"
          value={learningRecord.studyTime}
          name="time"
          className={`${indexClass}`}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setLearningRecordValue({
              ...learningRecord,
              studyTime: e.target.value,
            })
          }
        />
      </div>
      <div>
        <label>カテゴリ：</label>
        <div className="flex flex-col gap-1">
          {radioButtons.map((button) => {
            return (
              <div>
                <input
                  key={button.value}
                  type="radio"
                  value={learningRecord.category}
                  name="category"
                  checked={button.value === learningRecord.category}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setLearningRecordValue({
                      ...learningRecord,
                      category: e.target.value,
                    })
                  }
                />
                <label>{button.label}</label>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex items-start">
        <label>メモ：</label>
        <textarea
          name="memo"
          value={learningRecord.memo}
          className={`${indexClass} h-20`}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setLearningRecordValue({ ...learningRecord, memo: e.target.value })
          }
        />
      </div>
    </form>
  );
};
