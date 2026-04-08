const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

const RANGE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function getMonthLabel(date) {
  return MONTH_FORMATTER.format(date);
}

export function formatRangeLabel(start, end) {
  if (!start) {
    return "Pick a start date";
  }

  if (!end) {
    return `${RANGE_FORMATTER.format(start)} onwards`;
  }

  return `${RANGE_FORMATTER.format(start)} - ${RANGE_FORMATTER.format(end)}`;
}

export function formatStorageKey(date) {
  return date.toISOString().split("T")[0];
}

export function createMonthMatrix(viewDate) {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const leadingDays = firstDayOfMonth.getDay();
  const trailingDays = 6 - lastDayOfMonth.getDay();
  const totalDays = lastDayOfMonth.getDate();
  const cells = [];

  for (let index = leadingDays; index > 0; index -= 1) {
    cells.push({
      date: new Date(year, month, 1 - index),
      currentMonth: false,
    });
  }

  for (let day = 1; day <= totalDays; day += 1) {
    cells.push({
      date: new Date(year, month, day),
      currentMonth: true,
    });
  }

  for (let day = 1; day <= trailingDays; day += 1) {
    cells.push({
      date: new Date(year, month + 1, day),
      currentMonth: false,
    });
  }

  return cells;
}

export function isSameDay(left, right) {
  if (!left || !right) {
    return false;
  }

  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

export function isDateBetween(target, start, end) {
  if (!start || !end) {
    return false;
  }

  const time = stripTime(target).getTime();
  const startTime = stripTime(start).getTime();
  const endTime = stripTime(end).getTime();

  return time > startTime && time < endTime;
}

export function stripTime(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function normalizeRange(firstDate, secondDate) {
  if (!firstDate && !secondDate) {
    return { start: null, end: null };
  }

  if (firstDate && !secondDate) {
    return { start: stripTime(firstDate), end: null };
  }

  const start =
    stripTime(firstDate).getTime() <= stripTime(secondDate).getTime()
      ? stripTime(firstDate)
      : stripTime(secondDate);
  const end =
    stripTime(firstDate).getTime() <= stripTime(secondDate).getTime()
      ? stripTime(secondDate)
      : stripTime(firstDate);

  return { start, end };
}

export function getRangeKeys(start, end) {
  if (!start) {
    return [];
  }

  if (!end) {
    return [formatStorageKey(start)];
  }

  const keys = [];
  const cursor = new Date(start);

  while (cursor.getTime() <= end.getTime()) {
    keys.push(formatStorageKey(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }

  return keys;
}

export function getToday() {
  return stripTime(new Date());
}
