import { useRecordsState } from "../context/useRecords";

export const LoadingOverlay = () => {
  const { loading } = useRecordsState();

  if (loading) {
    return (
      <div className="loading-overlay">
        <p className="mb-2">Loading...</p>
        <div className="spinner"></div>
      </div>
    );
  }
};
