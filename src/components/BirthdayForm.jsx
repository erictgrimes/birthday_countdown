import { useState } from "react";
import { calculateDaysUntilBirthday } from "./utils/calculateDaysUntilBirthday";
import DateOfBirthPicker from "./DateOfBirthPicker.jsx";
import "./BirthdayForm.css";


function BirthdayForm({ onSubmit }) {
  const [name, setName] = useState({
    first: "",
    last: "",
  });

  const [dob, setDob] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const days = calculateDaysUntilBirthday(dob);

    onSubmit({ name, days });
    console.log({ name, days });
  }

  return (
    <>
      <form className="birthday-form" onSubmit={handleSubmit}>
        <label htmlFor="firstName">First Name</label>
        <input
          type="text"
          id="firstName"
          value={name.first}
          onChange={(e) => setName({ ...name, first: e.target.value })}
          required
        />

        <label htmlFor="lastName">Last Name</label>
        <input
          type="text"
          id="lastName"
          value={name.last}
          onChange={(e) => setName({ ...name, last: e.target.value })}
          required
        />

        <label>Date of Birthday</label>
        <DateOfBirthPicker onChange={setDob} />

        <button type="submit">Calculate Days Until Birthday</button>
      </form>
    </>
  );
}

export default BirthdayForm;
