import BirthdayForm from "./components/BirthdayForm.jsx";
import BirthdayTile from "./components/BirthdayTile.jsx";
import "./App.css";

function App() {
  return (
    <>
      <BirthdayForm />
      <BirthdayTile name={{ first: "John", last: "Smith" }} days={25} />
    </>
  );
}

export default App;
