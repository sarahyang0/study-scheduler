export function toDateString(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayString() {
  return toDateString(new Date());
}

export function tomorrowString() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return toDateString(d);
}

export function parseDate(dateString) {
  return new Date(dateString + 'T00:00:00');
}

export function addDays(dateString, n) {
  const d = parseDate(dateString);
  d.setDate(d.getDate() + n);
  return toDateString(d);
}

// Sunday of the week containing dateString (matches your calendar, which starts on Sun)
export function startOfWeek(dateString) {
  const d = parseDate(dateString);
  d.setDate(d.getDate() - d.getDay());
  return toDateString(d);
}