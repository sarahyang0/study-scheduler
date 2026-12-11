import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { buildEvents } from './Calendar';
import TimeBar from './TimeBar';
import { toDateString, startOfWeek, addDays } from '../utils/dates'
import { formatDuration } from '../utils/formatDuration';
import { plannedMinutes, eventMinutes } from '../utils/budget';

export default function WeekOverview({ tasks, userEvents = [], budgetFor, onTaskClick, onEventClick, onDatesSet, onDayClick, defaultFor, onToggle}) {
    function headerFor(arg) {
        const date = toDateString(arg.date);
        const planned = plannedMinutes(tasks,date);
        const events = eventMinutes(userEvents,date);
        const budget = budgetFor(date);
        const free = budget - planned;
        const weekStart = startOfWeek(date)
        const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
        const weekScale = Math.max(defaultFor(weekStart),...days.map(d => Math.max(budgetFor(d) +events, events + plannedMinutes(tasks,d))));
        return (
            <div className="px-1 py-1 text-xs">
                <div className="font-medium">{arg.text}</div>
                <TimeBar events={events} planned={planned} budget={budget+events} scale={weekScale} showLabel={false}/>
                <div className="mt-0.5">
                    {free < 0 ? `over by ${formatDuration(-free)}` : `${formatDuration(free)} free`}
                </div>
                {events > 0 && <div className="opacity-80">Events {formatDuration(events)}</div>}
            </div>
        );
    }
    function cellClass(arg) {
        const date = toDateString(arg.date);
        const budget = budgetFor(date);
        const free = budget - plannedMinutes(tasks, date) - eventMinutes(userEvents, date);
        if (free < 0) return ['day-over'];
        if (free < budget * 0.25) return ['day-tight'];
        return ['day-ok'];
    }

    return (
        <div className="bg-white p-2 h-full week-clickable">
            <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridWeek"
                headerToolbar={{ left: 'prev,next today', center: 'title', right: '' }}
                events={buildEvents(tasks, userEvents)}
                eventOrder="sortKey"
                eventClick={info => {
                    if (info.jsEvent.target.closest('button')) return
                    const p = info.event.extendedProps;
                    if (p.kind === 'event') onEventClick(p.event);
                    else onTaskClick(p.task);
                }}
                datesSet={onDatesSet}
                dayHeaderContent={headerFor}
                dayCellClassNames={cellClass}
                dayMaxEvents={false}
                dateClick={info => onDayClick?.(info.dateStr)}
                height="100%"
                eventContent={(arg) => {
                    const task = arg.event.extendedProps.task
                    const isDoChip = arg.event.id.startsWith('do-')
                    if (!task || !isDoChip) return true        
                    return (
                        <div className="group relative flex items-center overflow-hidden px-1">
                            <span className={`truncate  hover:underline`}>
                                {arg.event.title}
                            </span>
                            <button
                                type="button"
                                title={task.done ? 'Mark not done' : 'Mark done'}
                                onClick={() => onToggle(task.id)}
                                className="absolute right-0.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[10px] font-bold leading-none text-indigo-600 shadow-sm group-hover:flex hover:bg-indigo-600 hover:text-white"
                            >
                                ✓
                            </button>
                        </div>
                    )
                }}
            />
        </div>
    );
}