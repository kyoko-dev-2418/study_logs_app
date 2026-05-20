import "./App.css";
import { Header } from "./components/header";
import { LearningRecordForm } from "./form/components/learningRecordForm";
import { MySummary } from "./form/components/mySummary";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="container flex gap-3 w-[100%]">
          <LearningRecordForm />
          <div className="inner grow">
            <MySummary />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
