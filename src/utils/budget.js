// minutes of tasks scheduled on a day (the Study Budget week counts these)
export const plannedMinutes = (tasks, date) =>
  tasks
    .filter(t => t.scheduled_date === date)
    .reduce((sum, t) => sum + (t.estimated_minutes || 0), 0);

// minutes taken by events on a day that count against study time
export const eventMinutes = (events, date) =>
  events
    .filter(e => e.date === date && e.counts !== false)
    .reduce((sum, e) => sum + (e.minutes || 0), 0);