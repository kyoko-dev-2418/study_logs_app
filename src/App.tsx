import "./App.css";
import { Header } from "./components/Header";
import { LearningAnalysis } from "./learningAnalysis/components/LearningAnalysis";
import { MySummary } from "./mySummary/components/MySummary";
import {RecordProvider} from "./context/StudyRecordContext"
import { LearningRecordForm } from "./form/components/LearningRecordForm";
import { LearningHistoryList } from "./learningHistoryList/components/LearningHistoryList";
import { LoadingOverlay } from "./components/LoadingOverlay";
import { ErrorMessage } from "./components/ErrorMessage";



function App() {
  return (
    <RecordProvider>
      <LoadingOverlay />
      <Header />
      <ErrorMessage/>
      <main>
        <div className="container flex items-start gap-3 w-[100%]">
          <LearningRecordForm/>
          <div className="inner grow">
            <MySummary />
            <LearningAnalysis />
            <LearningHistoryList/>
          </div>
        </div>
      </main>
    </RecordProvider>
  );
}

export default App;
