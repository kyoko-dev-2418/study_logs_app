import "./App.css";
import { Header } from "./components/header";
import { LearningAnalysis } from "./learningAnalysis/components/learningAnalysis";
import { LearningRecordForm } from "./form/components/learningRecordForm";
import { MySummary } from "./mySummary/components/mySummary";
import { LearningHistoryList } from "./learningHistoryList/components/learningHistoryList";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="container flex items-start gap-3 w-[100%]">
          <LearningRecordForm />
          <div className="inner grow">
            <MySummary />
            <LearningAnalysis />
            <LearningHistoryList/>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
