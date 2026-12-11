import { useState } from 'react';
import { todayString, tomorrowString } from '../utils/dates';
import { formatDuration } from '../utils/formatDuration';
import TimeBar from './TimeBar';
import { plannedMinutes, eventMinutes } from '../utils/budget';
import DueRow from './DueRow';
import TaskListModal from './TaskListModal';
import {priorityRank} from '../utils/colors';


const MAX_ROWS = 3;

function TodayPanel({ tasks, userEvents = [], budgetFor, onTaskClick, onToggle, defaultFor }) {
  const [tab, setTab] = useState('today');
  const [showAll, setShowAll] = useState(false);
  const today = todayString();
  const tomorrow = tomorrowString();
  
  const byPriority = list => [...list].sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || priorityRank(a) - priorityRank(b));
  const isOverdue = t => !t.done && t.due_date && t.due_date < today;
  const overdue = byPriority(tasks.filter(isOverdue));
  const doToday = byPriority(tasks.filter(t => !isOverdue(t) && t.scheduled_date && (t.done ? t.scheduled_date === today : t.scheduled_date <= today)));
  const todayList = [...overdue, ...doToday];
  const tomorrowList = byPriority(tasks.filter(t => t.scheduled_date === tomorrow));

  const list = tab === 'today' ? todayList : tomorrowList;
  const shown = list.slice(0, MAX_ROWS);
  const extra = list.length - shown.length;

  const day = tab === 'today' ? today : tomorrow;
  const budget = budgetFor(day);
  const planned = plannedMinutes(tasks, day);
  const events = eventMinutes(userEvents, day);
  const free = budget - planned - events;

  const tabClass = name =>`px-3 py-0.5 text-sm rounded-full ${tab === name ? 'bg-white text-indigo-500' : 'text-white hover:underline'}`;

  return (
    <div className="bg-gray-200 shrink-0">
      <div className="bg-indigo-500 text-white px-3 py-2 flex items-center justify-between">
        <h2 className="text-lg">To-Do</h2>
        <div className="flex items-center gap-1">
          <button onClick={() => setTab('today')} className={tabClass('today')}>
            Today ({todayList.filter(t => !t.done).length})
          </button>
          <button onClick={() => setTab('tomorrow')} className={tabClass('tomorrow')}>
            Tomorrow ({tomorrowList.filter(t => !t.done).length})
          </button>
        </div>
      </div>

      <div className="p-2 space-y-1">
        {shown.map(t => <DueRow key={t.id} task={t} onClick={onTaskClick} onToggle={onToggle} />)}
        {list.length === 0 && <p className="text-xs text-gray-500">Nothing {tab === 'today' ? 'today' : 'tomorrow'}.</p>}
        {extra > 0 && (
          <button onClick={() => setShowAll(true)} className="text-xs text-indigo-600 hover:underline">
            +{extra} more
          </button>
        )}


        <div className="pt-1">
          <TimeBar events={events} planned={planned} budget={budget} onDark={false} />
          <p className={`text-xs mt-0.5 ${free < 0 ? 'text-red-600' : 'text-gray-600'}`}>
            {free < 0 ? `over by ${formatDuration(-free)}` : `${formatDuration(free)} free`}
            {events > 0 && <span className="text-gray-500"> · Events {formatDuration(events)}</span>}
          </p>
        </div>
      </div>

      {showAll && (
        <TaskListModal
          title={tab === 'today' ? 'Today' : 'Tomorrow'}
          tasks={list}
          onToggle={onToggle}
          onTaskClick={t => { setShowAll(false); onTaskClick(t); }}
          onClose={() => setShowAll(false)}
        />
      )}
    </div>
  );
}

export default TodayPanel;