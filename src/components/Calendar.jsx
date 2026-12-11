import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { priorityHex, priorityRank, effectivePriority } from '../utils/colors'

function formatTime(t) {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}


export function buildEvents(tasks, userEvents = [], eventsLast = false) {
    const events = [];

    userEvents.forEach(ev => {events.push({
      id: `ev-${ev.id}`,
      title: (ev.time ? formatTime(ev.time) + ' ' : '') + ev.title,
      start: ev.date,
      sortKey: (eventsLast ? 'z' : '-') + (ev.time || '99:99'),
      classNames: ['event-chip'],
      backgroundColor: '#3730a3',
      borderColor: '#3730a3',
      textColor: '#ffffff',
      extendedProps: { kind: 'event', event: ev },
    });
    });

    tasks.forEach(task => {
        const isSub = task.parent_task_id !== null;
        const parent = isSub ? tasks.find(t => t.id === task.parent_task_id) : null;
        const group = parent ?? task;
        const color = priorityHex(task);
        const level = effectivePriority(task);

    const baseKey = `${task.done ? 1 : 0}${priorityRank(group)}${String(group.id).padStart(16, '0')}`;
    if (task.scheduled_date) {
        events.push({
            id: `do-${task.id}`,
            title: (isSub ? '↳ ' : '') + task.title,
            start: task.scheduled_date,
            sortKey: baseKey + (isSub ? '1' : '0'),
            classNames: isSub ? ['subtask-event'] : [],
            backgroundColor: task.done ? '#d1d5db' : color,
            borderColor: task.done ? '#d1d5db' : color,
            textColor: task.done ? '#6b7280' : task.priority === 'should_do' ? '#422006' : '#ffffff',
            extendedProps: {task},
        });
    }
    if (!isSub && task.due_date && task.due_date !== task.scheduled_date) {
        events.push({
            id: `due-${task.id}`,
            title: `Due: ${task.title}`,
            start: task.due_date,
            sortKey: baseKey + '0',
            classNames: ['due-chip'],
            backgroundColor: '#ffffff',
            borderColor: task.done ? '#d1d5db' : color,
            textColor: task.done ? '#6b7280' : '#1f2937',
            extendedProps: {task}
        });
    }
  });

  return events;
}



function Calendar({ tasks, userEvents = [], onTaskClick, onEventClick, maxEvents = true, onToggle}) {
    return (
        <div className="bg-gray-200 flex flex-col h-full">
            <div className="p-2 bg-white flex-1 min-h-0">
                <FullCalendar
                    plugins={[dayGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    headerToolbar={{
                        left: 'prev,next today',
                        center: 'title',
                        right: 'dayGridMonth,dayGridWeek',
                    }}
                    events={buildEvents(tasks, userEvents, true)}
                    eventOrder="sortKey"
                    eventClick={info => {
                        if (info.jsEvent.target.closest('button')) return
                        const p = info.event.extendedProps;
                        if (p.kind === 'event') onEventClick(p.event);
                        else onTaskClick(p.task);}}
                    height="100%"
                    fixedWeekCount={false}
                    dayMaxEvents={maxEvents}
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
            
            <div className="px-3 py-2 text-xs text-gray-600 flex gap-4">
                <span>■ Filled = Do Date</span>
                <span>□ Outlined = Due Date</span>
                <span>↳ Subtask</span>
            </div>
        </div>
    );
}
export default Calendar;