import { useRecord } from "../context/StudyRecordContext";

export const LoadingOverlay = () => {
  const { loading } = useRecord();

  if (loading) {
    return (
      <div className="loading-overlay flex flex-col">
        <p className="text-customBlue mb-2">Loading...</p>
        <div className="spinner"></div>
      </div>
    );
  }
};
