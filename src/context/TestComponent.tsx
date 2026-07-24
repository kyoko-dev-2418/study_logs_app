import { useRecordsState, useStudyRecords } from "./useRecords";

export const TestComponent = () => {
  const { loading, error } = useRecordsState();
  const { studyRecords } = useStudyRecords();
  return (
    <>
      <div data-testid="loading">{loading ? "true" : "false"}</div>
      <div data-testid="error">{error ?? ""}</div>
      <div data-testid="studyRecords">{studyRecords.length}</div>
    </>
  );
};
