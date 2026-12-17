import { useState } from "react";
import BirthdayForm from "./components/BirthdayForm.jsx";
import BirthdayTile from "./components/BirthdayTile.jsx";
import AuthForm from "./components/AuthForm.jsx";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  return (
    <main className="app">
      {!result && <BirthdayForm onSubmit={setResult} />}
      <AuthForm />
      {result && <BirthdayTile name={result.name} days={result.days} />}
    </main>
  );
}

export default App;
