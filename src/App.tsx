import "./App.css";
import { Header } from "./components/header";
import { LearningRecordForm } from "./form/components/LearningRecordForm";
import { MySummary } from "./form/components/mySummary";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="container flex gap-3 size-full">
          <LearningRecordForm />
          <div className="inner">
            <MySummary />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
