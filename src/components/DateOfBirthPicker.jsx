import { useState } from "react";
import "./DateOfBirthPicker.css";

function DateOfBirthPicker({ onChange }) {
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const daysInMonth = month
    ? new Date(Number(year || 2000), Number(month), 0).getDate()
    : 31;
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 127 }, (_, i) => currentYear - i);

  function handleMonthChange(e) {
    const newMonth = e.target.value;
    setMonth(newMonth);

    const maxDays = new Date(
      Number(year || 2000),
      Number(newMonth),
      0,
    ).getDate();
    if (day > maxDays) {
      setDay("");
    }
  }

  function handleYearChange(e) {
    const newYear = e.target.value;
    setYear(newYear);

    const maxDays = new Date(Number(newYear), Number(month), 0).getDate();
    if (month && Number(day) > maxDays) {
      setDay("");
    }
  }

  return (
    <div className="dob-picker">
      <select
        aria-label="Birth month"
        value={month}
        onChange={handleMonthChange}
        required
      >
        <option value="">Month</option>
        {months.map((month, i) => (
          <option key={i + 1} value={i + 1}>
            {month}
          </option>
        ))}
      </select>
      <select
        aria-label="Birth day"
        value={day}
        onChange={(e) => setDay(e.target.value)}
        required
      >
        <option value="">Day</option>
        {days.map((day) => (
          <option key={day} value={day}>
            {day}
          </option>
        ))}
      </select>
      <select
        aria-label="Birth year"
        value={year}
        onChange={handleYearChange}
        required
      >
        <option value="">Year</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
    </div>
  );
}

export default DateOfBirthPicker;
