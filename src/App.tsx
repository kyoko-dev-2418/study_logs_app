import "./App.css";
import { Header } from "./components/Header";
import { LearningRecordForm } from "./form/components/learningRecordForm";
import { LearningAnalysis } from "./learningAnalysis/components/learningAnalysis";
import { MySummary } from "./mySummary/components/MySummary";
import {RecordProvider} from "./context/StudyRecordContext"
import { LearningHistoryList } from "./learningHistoryList/components/learningHistoryList";



function App() {
  return (
    <RecordProvider>
      <Header />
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
