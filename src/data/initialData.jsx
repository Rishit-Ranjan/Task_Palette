const WEEKDAY_IDS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const startOfWeek = (date) => {
  const result = new Date(date);
  const day = result.getDay();
  const daysFromMonday = day === 0 ? 6 : day - 1;
  result.setDate(result.getDate() - daysFromMonday);
  result.setHours(0, 0, 0, 0);
  return result;
};

export const getWeekDays = (date = new Date()) => {
  const monday = startOfWeek(date);
  return WEEKDAY_IDS.map((id, index) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + index);
    return {
      id,
      label: day.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' }),
      shortLabel: day.toLocaleDateString(undefined, { weekday: 'short' }),
      date: day,
    };
  });
};

export const DAYS = getWeekDays();
