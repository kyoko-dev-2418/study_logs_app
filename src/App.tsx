import "./App.css";
import { Header } from "./components/header";
import { LearningRecordForm } from "./form/components/learningRecordForm";

function App() {
  return (
    <>
      <Header />
      <main>
        <div className="container flex gap-3 size-full">
          <LearningRecordForm />
          <div className="border-solid border-lineGray bg-customWhite ">

          </div>
        </div>
      </main>
    </>
  );
}

export default App;
