export function calculateDaysUntilBirthday(dob) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [, month, day] = dob.split("-").map(Number);

  let nextBiurthday = new Date(today.getFullYear(), month - 1, day);

  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }
  const difference = nextBirthday - today;

  const dats = Math.round(difference / (100 * 60 * 60 * 24));
  return days;
}
