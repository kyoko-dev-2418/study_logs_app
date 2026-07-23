import { useRecordsState } from "./useRecords";



export const TestComponent = () => {
  const { loading, error } = useRecordsState();

  return (
    <>
      <div data-testid="loading">{loading ? "true" : "false"}</div>
      <div data-testid="error">{error ?? ""}</div>
    </>
  );
};