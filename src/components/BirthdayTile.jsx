import "./BirthdayTile.css";

function BirthdayTile({ name, days }) {
  let message = "";

  if (days === 0) {
    message = "it is your birthday today!";
  } else if (days === 1) {
    message = "your birthday is tomorrow!";
  } else {
    message = `there are ${days} days until your birthday!`;
  }

  return (
    <div className={`birthday-tile ${days === 0 ? "celebrate" : ""}`}>
      <h2>
        Hello {name.first} {name.last},
      </h2>

      {days === 0 ? (
        <span className="birthday-emoji">🎉 🎂 🎉</span>
      ) : (
        <span className="birthday-days">{days}</span>
      )}

      <p>{message}</p>
    </div>
  );
}

export default BirthdayTile;