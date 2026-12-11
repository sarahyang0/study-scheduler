import { todayString, tomorrowString } from '../utils/dates';
import { priorityDot } from '../utils/colors';
import { isLate } from '../utils/taskState';

function dueLabel(dueDate) {
    if (!dueDate) return '';
    const today = todayString();
    if (dueDate < today) return 'Overdue';
    if (dueDate === today) return 'Due Today';
    if (dueDate === tomorrowString()) return 'Due Tomorrow';
    const d = new Date(dueDate + 'T00:00:00');
    const days = Math.round((d - new Date(today + 'T00:00:00')) / 86400000);
    return 'Due ' + d.toLocaleDateString('en-US', days < 7 ? { weekday: 'short' } : { month: 'short', day: 'numeric' });
}

function DueRow({ task, onClick, onToggle, compact = false }) {
    const label = dueLabel(task.due_date);
    const urgent = label === 'due today' || label === 'overdue';

    return (
        <div className={`w-full bg-white flex items-center ${compact ? 'px-2 py-1 text-xs' : 'px-3 py-2 text-base gap-3'}`}>
        {onToggle && (
            <input
            type="checkbox"
            checked={!!task.done}
            onChange={() => onToggle(task.id)}
            className={`accent-indigo-500 shrink-0 ${compact ? '' : 'w-4 h-4'}`}
            />
        )}
        <span className={`rounded-full shrink-0 ${compact ? 'w-2 h-2' : 'w-3.5 h-3.5'} ${priorityDot(task)}`} />
        <button
            onClick={() => onClick(task)}
            className={`font-medium truncate min-w-0 text-left hover:underline ${
            task.done ? 'line-through text-gray-400' : isLate(task) ? 'text-red-600' : ''
            }`}
        >
            {task.title}
        </button>
        <span className={`ml-auto pl-2 whitespace-nowrap shrink-0 ${compact ? 'text-xs' : 'text-sm'} ${urgent ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
            {label}
        </span>
        </div>
    );
}

export default DueRow;