import { useState } from "react";
import BirthdayForm from "./components/BirthdayForm.jsx";
import BirthdayTile from "./components/BirthdayTile.jsx";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  return (
    <>
      {!result && <BirthdayForm onSubmit={setResult} />}
      {result && <BirthdayTile name={result.name} days={result.days} />}
    </>
  );
}

export default App;
