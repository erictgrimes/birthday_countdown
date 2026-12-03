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
    <div className="birthday-tile">
      <h2>
        Hello, {name.first} {name.last}, {message}
      </h2>
    </div>
  );
}

export default BirthdayTile;
