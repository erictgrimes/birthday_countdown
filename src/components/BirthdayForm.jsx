import { useState } from "react";
import { calculateDaysUntilBirthday } from "./utils/calculateDaysUntilBirthday";

function BirthdayForm({ onSubmit }) {
  const [name, setName] = useState({
    first: "",
    last: "",
  });

  const [dob, setDob] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const days = calculateDaysUntilBirthday(dob);
    console.log({ name, days });
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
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

        <label htmlFor="birthday">Date of Birthday</label>
        <input
          type="date"
          id="birthday"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />

        <button type="submit">Calculate Days Until Birthday</button>
      </form>
      <pre>{JSON.stringify({ name, dob }, null, 2)}</pre>
    </>
  );
}

export default BirthdayForm;
