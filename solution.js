function solution(D) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const result = {};

  days.forEach(day => result[day] = null);

  // Fill known day values
  for (const [dateStr, value] of Object.entries(D)) {
    const date = new Date(dateStr);
    const dayIndex = (date.getDay() + 6) % 7; // make Mon=0
    const dayName = days[dayIndex];
    result[dayName] = (result[dayName] ?? 0) + value;
  }

  // Fill missing days progressively
  for (let i = 0; i < 7; i++) {
    if (result[days[i]] === null) {
      let next = i + 1;
      while (next < 7 && result[days[next]] === null) next++;

      if (i > 0 && next < 7) {
        const prevVal = result[days[i - 1]];
        const nextVal = result[days[next]];
        const step = (nextVal - prevVal) / (next - i + 1);
        result[days[i]] = prevVal + step;
      }
    }
  }

  // Fill any remaining missing values (edge case)
  for (let i = 0; i < 7; i++) {
    if (result[days[i]] === null) {
      const prev = i > 0 ? result[days[i - 1]] : 0;
      const next = i < 6 ? result[days[i + 1]] : 0;
      result[days[i]] = Math.round((prev + next) / 2);
    }
  }

  // Round all values to integers
  for (const day of days) {
    result[day] = Math.round(result[day]);
  }

  return result;
}

module.exports = solution;
