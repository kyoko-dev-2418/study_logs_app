import "./App.css";
import { Header } from "./components/header";
import { LearningAnalysis } from "./learningAnalysis/components/learningAnalysis";
import { LearningRecordForm } from "./form/components/learningRecordForm";
import { MySummary } from "./mySummary/components/mySummary";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="container flex gap-3 w-[100%]">
          <LearningRecordForm />
          <div className="inner grow">
            <MySummary />
            <LearningAnalysis />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
