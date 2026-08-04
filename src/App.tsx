import "./App.css";
import { Header } from "./components/Header";
import { LearningAnalysis } from "./learningAnalysis/components/LearningAnalysis";
import { MySummary } from "./mySummary/components/MySummary";
import { RecordProvider } from "./context/RecordProvider";
import { LearningRecordForm } from "./form/components/LearningRecordForm";
import { LearningHistoryList } from "./learningHistoryList/components/LearningHistoryList";
import { LoadingOverlay } from "./components/LoadingOverlay";
import { ErrorMessage } from "./components/ErrorMessage";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import AuthForm from "./pages/Auth";
import { fetchSession } from "./api/AuthApi";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const handleUserChange = (authenticatedUser: User) => {
    setUser(authenticatedUser);
  };

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const dataSession = await fetchSession();
        if (!dataSession.session) return;
        setUser(dataSession.session.user);
      } catch (error) {
        console.error("エラーが発生しました:", error);
      }
    };
    fetchStatus();
  }, []);

  return (
    <>
      {user === null && (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
          <Header />
          <main className="flex-1 flex items-center justify-center p-4">
            <AuthForm handleUserChange={handleUserChange} />
          </main>
        </div>
      )}
      {user && (
        <RecordProvider>
          <LoadingOverlay />
          <Header />
          <ErrorMessage />
          <main>
            <div className="container flex items-start gap-3 w-[100%] max-lg:flex-col">
              <LearningRecordForm />
              <div className="inner grow max-lg:w-[100%]">
                <MySummary />
                <LearningAnalysis />
                <LearningHistoryList />
              </div>
            </div>
          </main>
        </RecordProvider>
      )}
    </>
  );
}

export default App;
