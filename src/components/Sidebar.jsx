import { useState } from 'react';
import { Link } from 'react-router-dom';
import { priorityDot, priorityRank } from '../utils/colors';
import { classLabel, classStyle } from '../utils/classes';
import { isFinishedPast, isLate ,effectiveDoDate} from '../utils/taskState';
import { todayString, parseDate } from '../utils/dates'
import { getClasses } from '../utils/classes'

const MODE_LABELS = { due: 'Due Date', do: 'Do Date', class: 'Class' };
function formatDate(dateString) {
  const d = new Date(dateString + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
function formatShort(dateString) {
  const d = new Date(dateString + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
const cmpDate = (a, b) => (a || '9999').localeCompare(b || '9999');
const cmpName = (a, b) => (a || '\uffff').localeCompare(b || '\uffff');


function Sidebar({tasks, onAddClick, onTaskClick, onToggle, modes = ['do','class', 'due'], title = 'Task List', titleTo, layout = 'list',}) {
  const [sortBy, setSortBy] = useState('do'); 
  const cards = layout === 'cards';
  const isClass = sortBy === 'class';
  const groupField = sortBy === 'do' ? 'scheduled_date' : 'due_date';
  const otherField = sortBy === 'do' ? 'due_date' : 'scheduled_date';
  const prefix = sortBy === 'do' ? 'Do' : 'Due';
  const keyOf = t => (isClass ? (t.class || '') : (t[groupField] || ''));
  const isDonePast = (t) => t.done && t.scheduled_date && t.scheduled_date < todayString();
  const isDuePast = (t) => t.due_date && t.due_date < todayString();
  const hide = (t) => (sortBy === 'due' ? isDuePast(t) : isDonePast(t));
  const topLevel = tasks.filter(t => {
    if (t.parent_task_id !== null) return false;
    if (!hide(t)) return true;
    return sortBy !== 'due' && tasks.some(s => s.parent_task_id === t.id && !s.done);
  });
  const standalone = tasks.filter(s => {
    if (s.parent_task_id === null) return false;
    if (hide(s)) return false;
    const key = keyOf(s);
    if (!key) return false; 
    const parent = tasks.find(p => p.id === s.parent_task_id);
    const parentShown = parent && topLevel.some(t => t.id === parent.id);
    return !parentShown || keyOf(parent) !== key;
  });
  const standaloneIds = new Set(standalone.map(s => s.id));
  const seed = isClass ? Object.fromEntries(['', ...getClasses().map((c) => c.id)].map((k) => [k, []])): {};
  const grouped = [...topLevel, ...standalone].reduce((acc, task) => {
    const key = keyOf(task);
    if (!acc[key]) acc[key] = [];
    acc[key].push(task);
    return acc;
  }, seed);

 // inside a group: unfinished --> priority --> dates
  function compareInGroup(a, b) {
    return (
      (a.done ? 1 : 0) - (b.done ? 1 : 0) ||
      priorityRank(a) - priorityRank(b) ||
      (isClass
        ? cmpDate(a.due_date, b.due_date) || cmpDate(a.scheduled_date, b.scheduled_date)
        : cmpDate(a[otherField], b[otherField]))
    );
  }

  const groups = Object.entries(grouped)
    .sort(([a], [b]) => {
      if (!isClass) return cmpDate(a, b);
      if (!a) return 1;
      if (!b) return -1;
      return classLabel(a).localeCompare(classLabel(b));
    })
  function headingFor(key) {
    if (isClass) return classLabel(key);
    return key ? `${prefix} ${formatDate(key)}` : `No ${prefix.toLowerCase()} date`;
  }



  return (
    <div className="bg-gray-200 flex flex-col flex-1 min-h-0">
      <div className="bg-indigo-500 text-white px-3 py-2 flex flex-wrap items-center justify-between gap-y-1 shrink-0">
        {titleTo ? (
          <Link to={titleTo} className="text-lg hover:underline">{title} →</Link>) : (
          <h2 className="text-lg">{title}</h2>)}
        <div className="flex items-center gap-2">
          <div className="flex text-xs">
            {modes.map(mode => (
              <button key={mode} onClick={() => setSortBy(mode)} className={`px-2 py-0.5 ${sortBy === mode ? 'bg-white text-indigo-500' : 'hover:underline'}`}>
                {MODE_LABELS[mode]}
              </button>
            ))}
          </div>
          <button onClick={onAddClick} className="bg-white text-indigo-500 rounded-full w-7 h-7 text-xl flex items-center justify-center hover:underline">
            +
          </button>
        </div>
      </div>
      
      <div className="p-3 overflow-y-auto overflow-x-hidden min-h-0">
        <div className={cards ? 'columns-1 md:columns-2 2xl:columns-3 gap-4' : 'space-y-4'}>
          {groups.map(([key, list]) => (
            <div key={key || 'none'} className={cards ? 'break-inside-avoid mb-2 bg-white border border-gray-300' : ''}>
              {cards ? (
                <h3 className={`px-3 py-2 text-base font-medium flex justify-between ${isClass && key ? classStyle(key) : 'bg-indigo-100 text-indigo-800'}`}>
                  <span className="truncate">{headingFor(key)}</span>
                  <span>{list.length}</span>
                </h3>
              ) : (
                <h3 className={`mb-1 rounded px-2 py-1 text-sm font-medium ${isClass && key ? classStyle(key) : 'text-gray-600'}`}>
                  {headingFor(key)} <span className="opacity-60">({list.length})</span>
                </h3>
              )}

              <div className={cards ? 'bg-gray-100 p-2 space-y-1.5' : 'space-y-1'}>
                {list.length === 0 && <p className="text-xs text-gray-400 px-1 py-0">No tasks</p>}
                {[...list].sort(compareInGroup).map(task => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    allTasks={tasks}
                    sortBy={sortBy}
                    parentTitle={standaloneIds.has(task.id) ? tasks.find(p => p.id === task.parent_task_id)?.title : null}
                    onTaskClick={onTaskClick}
                    onToggle={onToggle}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}





function TaskRow({ task, allTasks, sortBy, compact = false, parentTitle = null, onTaskClick, onToggle }) {
  const subtasks = allTasks
    .filter(t => t.parent_task_id === task.id && !isFinishedPast(t))
    .sort((a, b) => (a.done ? 1 : 0) - (b.done ? 1 : 0) || priorityRank(a) - priorityRank(b));
  const due = task.due_date ? `Due ${formatShort(task.due_date)}` : '';
  const doDate = task.scheduled_date ? `Do ${formatShort(task.scheduled_date)}` : '';
  const side = sortBy === 'due' ? doDate : sortBy === 'do' ? due : [due, doDate].filter(Boolean).join(' · ');
  const shown = sortBy === 'due' ? task.due_date : effectiveDoDate(task)
  {shown && (
    <span className="text-xs text-gray-500">
      {sortBy === 'due' ? 'Due' : 'Do'}{' '}
      {parseDate(shown).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
    </span>
  )}


  return (
    <div className="min-w-0">
      <div className={`bg-white px-2 flex items-center ${compact ? 'py-1 text-xs gap-1.5' : 'py-1.5 text-sm gap-2'}`}>
        <input type="checkbox"
          checked={!!task.done} 
          onChange={()=> onToggle(task.id)}
          className="accent-indigo-500" />
        <span className={`rounded-full shrink-0 ${compact ? 'w-2 h-2' : 'w-3 h-3'} ${priorityDot(task)}`} />
        <div className="min-w-0 flex-1">
          <button onClick={() => onTaskClick(task)}  className={`block max-w-full font-medium truncate text-left hover:underline ${task.done ? 'line-through text-gray-400' : isLate(task) ? 'text-red-600' : ''}`} >
            {task.title}
          </button>
          {parentTitle && (<div className="text-xs text-gray-500 truncate">↳ {parentTitle}</div>)}
        </div>
        {task.class && sortBy !== 'class' && (
          <span className={`text-xs px-1.5 shrink-0 max-w-[10rem] truncate ${classStyle(task.class)}`}>
            {classLabel(task.class)}
          </span>
        )}
        {!compact && <span className="ml-auto pl-2 text-xs text-gray-500 whitespace-nowrap shrink-0">
            {side}
          </span>}
      </div>

      {subtasks.length > 0 && (
        <div className="ml-5 mt-1 space-y-1 border-l-2 border-gray-300 pl-2">
          {subtasks.map(sub => (
            <div key={sub.id} className="bg-white px-2 py-1 flex items-center gap-2 text-xs">
              <input type="checkbox" 
                checked={!!sub.done}
                onChange={()=> onToggle(sub.id)}
                className="accent-indigo-500 shrink-0" />
              <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${priorityDot(sub)}`} />
              <button onClick={() => onTaskClick(sub)} className={`truncate min-w-0 text-left hover:underline ${sub.done ? 'line-through text-gray-400' : isLate(sub) ? 'text-red-600' : ''}`}> 
                {sub.title}
              </button>
              <span className="ml-auto text-gray-500 whitespace-nowrap">
                {sub.scheduled_date ? `Do ${formatShort(sub.scheduled_date)}` : ''}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Sidebar;