export default function TimeBar({ events = 0, planned = 0, budget = 0, scale,  onDark = true}) {
    const used = events + planned
    const total = Math.max(budget, used, 1)
    const full = Math.max(scale ?? 0, total)
    const eventsOk = Math.min(events, budget)
    const tasksOk = Math.max(0, Math.min(planned, budget - events))
    const free = Math.max(0, budget - used)
    const over = Math.max(0, used - budget)

    const w = (m) => `${(m / total) * 100}%`

    const track = onDark ? 'bg-black/25' : 'bg-gray-200'
    const taskFill = onDark ? 'bg-white' : 'bg-indigo-500'
    const eventFill = onDark ? 'bg-slate-300' : 'bg-slate-400'

  return (
    <div
      title={`Events ${events} min · Tasks ${planned} min · Budget ${budget} min`}
      className={`flex h-3 overflow-hidden rounded-full ${track}`}
      style={{ width: `${(total / full) * 100}%` }}
    >
      <div style={{ width: w(eventsOk) }} className={eventFill} />
      <div style={{ width: w(tasksOk) }} className={taskFill} />
      <div style={{ width: w(free) }} />
      <div style={{ width: w(over) }} className="bg-red-500" />
    </div>
  )
}