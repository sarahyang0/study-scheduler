import { useState } from 'react';
import WeekOverview from '../components/WeekOverview';
import { todayString, addDays, startOfWeek, toDateString, parseDate } from '../utils/dates';
import { formatDuration } from '../utils/formatDuration';
import Legend from '../components/Legend';

function DurationInput({ minutes, onChange }) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const box = 'w-15 px-1 text-right text-indigo-800 font-semibold text-sm';
    return (
        <span className="flex items-center">
            <input
            type="number" min="0" max="23" value={h} className={box}
            onChange={e => onChange(Math.min(23, Math.max(0, Number(e.target.value))) * 60 + m)}
            />
            <span><p className="text-l">hr</p></span>
            <input
            type="number" min="0" max="59" value={m} className={box}
            onChange={e => onChange(h * 60 + Math.min(59, Math.max(0, Number(e.target.value))))}
            />
            <span><p className="text-l">min</p></span>
        </span>
    );
    }

export default function StudyBudgetPage({tasks, budgetFor, availableFor, defaultFor, weekDefaults, setWeekDefault, dayOverrides, setDayBudget, userEvents, onAddClick, onAddEvent, onTaskClick, onEventClick, onDayClick, onToggle}) {
    const [weekStart, setWeekStart] = useState(startOfWeek(todayString()));
    const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
    const weekPlanned = tasks
    .filter(t => days.includes(t.scheduled_date))
    .reduce((sum, t) => sum + (t.estimated_minutes || 0), 0);
    const weekAvailable = days.reduce((sum, d) => sum + availableFor(d), 0);

    return (
        <div className="p-4 ">
            <div className="flex flex-col h-[calc(100vh-22rem)] min-h-[24rem]">
                <div className="bg-indigo-500 text-white py-2 flex items-center justify-center shrink-0">
                    <h2 className="text-xl font-bold">Week Overview</h2>
                </div>
                <div className="flex-1 min-h-0">
                    <WeekOverview
                    tasks={tasks}
                    userEvents={userEvents}
                    budgetFor={availableFor}
                    onTaskClick={onTaskClick}
                    onEventClick={onEventClick}
                    onDatesSet={info => setWeekStart(toDateString(info.start))}
                    onDayClick={onDayClick}
                    defaultFor={defaultFor}
                    onToggle={onToggle}
                    />
                </div>
            </div>

            <div className="bg-indigo-500 text-white px-3 py-1 flex flex-wrap items-center gap-4">
                <h2 className="text-l">Study Budget</h2>
                <div className="ml-auto flex items-center gap-3">
                    <div className="bg-indigo-50 text-indigo-500 px-2 py-.5 flex items-center gap-2 text-sm">
                    <span>Daily Default:</span>
                    <DurationInput minutes={defaultFor(weekStart)} onChange={mins => setWeekDefault(weekStart, mins)}/>
                    </div>
                    <button onClick={onAddClick} className="bg-indigo-50 text-indigo-500 px-3 py-.5 text-sm hover:underline">
                    + Add Task
                    </button>
                    <button onClick={onAddEvent} className="bg-indigo-800 text-white px-3 py-1 text-sm">
                    + Add Event
                    </button>
                </div>
            </div>

            <div className="bg-gray-200 px-3 py-1">
                <p className="text-xs text-gray-600 mb-1">
                    Study time this week. Change a day to override the default. This week: {formatDuration(weekPlanned)} planned of {formatDuration(weekAvailable)} available
                {weekPlanned > weekAvailable && (<span className="text-red-600"> · over by {formatDuration(weekPlanned - weekAvailable)}</span>)}
                </p>
                <div className="grid grid-cols-7 gap-2">
                    {days.map(d => {
                        const overridden = dayOverrides[d] !== undefined;
                        return (
                            <div key={d} className={`text-indigo-500 bg-white px-2 py-1 text-sm ${overridden ? 'ring-1 ring-indigo-500' : ''}`}>
                                <div className="flex justify-between mb-1">
                                    <span>{parseDate(d).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' })}</span>
                                    {overridden && (
                                    <button onClick={() => setDayBudget(d, null)} className="text-indigo-600 hover:underline">
                                        Reset
                                    </button>
                                    )}
                                </div>
                                <DurationInput minutes={budgetFor(d)} onChange={mins => setDayBudget(d, mins)} />
                            </div>
                        );
                    })}
                </div>
            </div>
            <div className= "px-3 py-1"><Legend/></div>
        </div>
    );
}
