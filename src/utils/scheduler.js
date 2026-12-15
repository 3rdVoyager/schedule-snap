function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDateKeysInRange(startDate, endDate) {
  const keys = [];
  const currentDate = new Date(startDate);
  const lastDate = new Date(endDate);

  currentDate.setHours(0, 0, 0, 0);
  lastDate.setHours(0, 0, 0, 0);

  while (currentDate <= lastDate) {
    keys.push(getDateKey(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return keys;
}

function getDaysInMonth(month, year) {
  const days = [];
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  for (let day = firstDay; day <= lastDay; day.setDate(day.getDate() + 1)) {
    days.push({
      date: new Date(day),
      key: getDateKey(day),
      dayOfWeek: day.getDay(),
    });
  }
  return days;
}

function getWeeksInMonth(month, year) {
  const daysInMonth = getDaysInMonth(month, year);

  if (daysInMonth.length === 0) {
    return [];
  }

  const weeks = [];
  let currentWeek = Array(daysInMonth[0].dayOfWeek).fill(null);

  for (const day of daysInMonth) {
    currentWeek.push(day);

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }

    weeks.push(currentWeek);
  }

  return weeks;
}

export {
  getDaysInMonth,
  parseLocalDate,
  getDateKey,
  getDateKeysInRange,
  getWeeksInMonth,
};
