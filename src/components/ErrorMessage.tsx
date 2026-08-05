import { useRecordsState } from "../context/useRecords";

export const ErrorMessage = () => {
  const { error } = useRecordsState();
  console.log(error);
  return (
    <>
      {Boolean(error) && (
        <div className="p-4 bg-customWhite mb-2">
          <p className="text-[#F16365] font-bold text-lg text-center underline">
            {error}
          </p>
        </div>
      )}
    </>
  );
};
