import { todayString } from './dates';


// the day a task shows on the calendar and counts toward study time:
// unchecked and past its do date means today, otherwise its own do date
export function effectiveDoDate(task, today = todayString()) {
  if (!task.scheduled_date) return task.scheduled_date;
  if (!task.done && task.scheduled_date < today) return today;
  return task.scheduled_date;
}

// checked, do date passed, due date still ahead: it moves to its due date
export const movedToDue = (task, today = todayString()) =>
  !!task.done && !!task.scheduled_date && task.scheduled_date < today &&
  !!task.due_date && task.due_date >= today;

// checked, and its last date has passed: hide it
export function isFinishedPast(task, today = todayString()) {
  if (!task.done) return false;
  const last = task.due_date || task.scheduled_date;
  return !!last && last < today;
}

// unchecked, and the do date or due date has passed: show it in red
export const isLate = (task, today = todayString()) =>
  !task.done &&
  ((!!task.scheduled_date && task.scheduled_date < today) ||
    (!!task.due_date && task.due_date < today));