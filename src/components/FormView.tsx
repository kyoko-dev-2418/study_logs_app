import type { RecordFormType } from "../types/appTypes";

interface FormViewProps {
  learningRecord: RecordFormType;
  setLearningRecordValue: (item: RecordFormType) => void;
  saveLearningRecordValue: () => void;
  editRecord?: number | null;
}
type Radio = {
  label: "フロントエンド" | "バックエンド" | "インフラ";
  value: "frontEnd" | "backEnd" | "infrastructure";
};

export const FormView = ({
  learningRecord,
  setLearningRecordValue,
  saveLearningRecordValue,
  editRecord,
}: FormViewProps) => {
  const indexClass =
    "shrink-0 py-[3px] px-[5px]  border-[1px] border-solid border-lineGray shadow-md rounded-xs grow";

  const radioButtons: Radio[] = [
    {
      label: "フロントエンド",
      value: "frontEnd",
    },

    {
      label: "インフラ",
      value: "infrastructure",
    },
    {
      label: "バックエンド",
      value: "backEnd",
    },
  ];

  return (
    <form
      onSubmit={(e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        saveLearningRecordValue();
        // console.log("フォーム送信イベントはここで止まっています");
      }}
      className="flex flex-col gap-6 mb-4"
      id={editRecord == null ? "learningForm" : "editForm"}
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
          min="0"
          max="24"
          step="0.5"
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
              <div key={button.value}>
                <input
                  type="radio"
                  value={button.value}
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
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setLearningRecordValue({ ...learningRecord, memo: e.target.value })
          }
        />
      </div>
    </form>
  );
};
