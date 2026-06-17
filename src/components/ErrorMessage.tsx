import { useRecord } from "../context/StudyRecordContext";

export const ErrorMessage = () => {
  const { error } = useRecord();
  console.log(error);
  return (
    <div className="p-4 bg-customWhite mb-2">
      <p className="text-[#F16365] font-bold text-lg text-center underline">{error}</p>
    </div>
  );
};
