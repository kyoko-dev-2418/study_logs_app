import "./App.css";
import { Header } from "./components/Header";
import { LearningAnalysis } from "./learningAnalysis/components/Learning_Analysis";
import { MySummary } from "./mySummary/components/My_Summary";
import {RecordProvider} from "./context/StudyRecordContext"
import { LearningRecordForm } from "./form/components/Learning_RecordForm";
import { LearningHistoryList } from "./learningHistoryList/components/Learning_HistoryList";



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
