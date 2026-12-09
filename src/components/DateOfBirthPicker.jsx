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

    const maxDays = newMonth
      ? new Date(Number(year || 2000), Number(newMonth), 0).getDate()
      : 31;

    const newDay = Number(day) > maxDays ? "" : day;

    setMonth(newMonth);
    setDay(newDay);

    updateDob(newMonth, newDay, year);
  }

  function handleDayChange(e) {
    const newDay = e.target.value;

    setDay(newDay);

    updateDob(month, newDay, year);
  }

  function handleYearChange(e) {
    const newYear = e.target.value;

    const maxDays = month
      ? new Date(Number(newYear || 2000), Number(month), 0).getDate()
      : 31;

    const newDay = Number(day) > maxDays ? "" : day;

    setYear(newYear);
    setDay(newDay);
    updateDob(month, newDay, newYear);
  }
  
  function updateDob(month, day, year) {
    if (!month || !day || !year) {
      onChange("");
      return;
    }

    const formattedMonth = month.padStart(2, "0");
    const formattedDay = day.padStart(2, "0");
    const formattedDate = `${year}-${formattedMonth}-${formattedDay}`;
    onChange(formattedDate);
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
        onChange={handleDayChange}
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
