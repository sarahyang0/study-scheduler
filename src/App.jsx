import { useState, useEffect } from 'react';
import EventModal from './components/EventModal';
import { Routes, Route, NavLink } from 'react-router-dom';
import HomePage from './pages/HomePage';
import StudyBudgetPage from './pages/StudyBudgetPage';
import NewTaskModal from './components/NewTaskModal';
import TaskDetailsModal from './components/TaskDetailsModal';
import CalendarPage from './pages/CalendarPage';
import TasksPage from './pages/TasksPage';
import { startOfWeek } from './utils/dates';
import DayChoiceModal from './components/DayChoiceModal';
import { getClasses, saveClasses } from './utils/classes'

function NavItem({to, children}) {
  return (
    <NavLink 
      to ={to} 
      className={({isActive}) => 
        `px-3 py-1 hover:underline ${isActive ? 'bg-white text-indigo-500' : ''}`}>
      {children}
    </NavLink>
  );
}


function App() {
  const [showNewTask, setShowNewTask] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [tasks, setTasks] = useState(()=> { try{
    const saved =localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];}
    catch{return;}});
  const [budgetMinutes, setBudgetMinutes] = useState(() => {
  try {
    const saved = localStorage.getItem('budgetMinutes');
    return saved ? Number(saved) : 240;
  } catch {
    return 240;
  }
  });

  const [weekDefaults, setWeekDefaults] = useState(() => {
    try {
      const saved = localStorage.getItem('weekDefaults');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  useEffect(() => {
    localStorage.setItem('weekDefaults', JSON.stringify(weekDefaults));
  }, [weekDefaults]);

  // a week's default: its own value if set, otherwise the base value
  const defaultFor = weekStart => weekDefaults[weekStart] ?? budgetMinutes;
  // pass null to remove a week's default
  function setWeekDefault(weekStart, minutes) {
    setWeekDefaults(prev => {
      const next = { ...prev };
      if (minutes === null) delete next[weekStart];
      else next[weekStart] = minutes;
      return next;
    });
  }
  //tasks
  const [dayOverrides, setDayOverrides] = useState(() => {
    try {
      const saved = localStorage.getItem('dayOverrides');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  function budgetFor(date) {
    return dayOverrides[date] ?? defaultFor(startOfWeek(date));
  }
  function setDayBudget(date, minutes) {
    setDayOverrides(prev => {
      const next = { ...prev };
      if (minutes === null) delete next[date];
      else next[date] = minutes;
      return next;
    });
  }
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    localStorage.setItem('budgetMinutes', String(budgetMinutes));
  }, [budgetMinutes]);
  useEffect(() => {
    localStorage.setItem('dayOverrides', JSON.stringify(dayOverrides));
  }, [dayOverrides]);
  function addTask(newTask){
    setTasks(prev => [...prev, {...newTask, id: Date.now(), done: false}]);
  }
  function toggleDone(id){
    setTasks(prev=> prev.map(t => (t.id === id ? {...t, done: !t.done} : t)));  
  }
  function deleteTask(id){
    setTasks(prev => prev.filter(t => t.id !== id && t.parent_task_id !== id));
  }
  function updateTask(id, changes){
    setTasks(prev => prev.map(t => (t.id === id ? {...t, ...changes} : t)));
  }
  //events
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('events');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showNewEvent, setShowNewEvent] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  useEffect(() => {
    localStorage.setItem('events', JSON.stringify(events));
  }, [events]);
  function addEvent(ev) {
    setEvents(prev => [...prev, { ...ev, id: Date.now() }]);
  }
  function updateEvent(id, changes) {
    setEvents(prev => prev.map(e => (e.id === id ? { ...e, ...changes } : e)));
  }
  function deleteEvent(id) {
    setEvents(prev => prev.filter(e => e.id !== id));
  }
  const eventMinutesFor = date =>
    events
      .filter(e => e.date === date && e.counts !== false)
      .reduce((sum, e) => sum + (e.minutes || 0), 0);
  const availableFor = date => Math.max(0, budgetFor(date) - eventMinutesFor(date));

  const [dayChoice, setDayChoice] = useState(null);   // the day that was clicked
  const [prefillDate, setPrefillDate] = useState('');  // date to start the form on

  //classes:
  const [classes, setClasses] = useState(getClasses())
  function updateClasses(next) {
    saveClasses(next)
    setClasses(next)
  }
  function deleteClass(id) {
    updateClasses(classes.filter((c) => c.id !== id))
    setTasks((prev) => prev.map((t) => (t.class === id ? { ...t, class: '' } : t)))
  }



  return (
    <div className="min-h-screen bg-gray-100"> 
      {/*navbar*/}
      <nav className="bg-indigo-600 text-white px-4 py-2 flex items-center gap-2">
        <h1 className="text-2xl mr-4 px-2">Study Scheduler</h1>
        <NavItem to="/">Home</NavItem>
        <NavItem to="/study-budget">Week Overview & Study Budget</NavItem>
        <NavItem to="/calendar">Calendar</NavItem>
        <NavItem to="/tasks">Tasks</NavItem>
      </nav>

      {/*actual  linking*/}
      <Routes>
        <Route path="/" element={<HomePage 
            tasks={tasks} 
            budgetFor={budgetFor} 
            userEvents={events} 
            toggleDone={toggleDone} 
            onAddClick={() => setShowNewTask(true)} 
            onAddEvent={() => setShowNewEvent(true)} 
            onTaskClick={setSelectedTask} 
            onEventClick={setEditingEvent}/>}/>
        <Route path="/calendar" element={<CalendarPage 
            tasks={tasks} 
            userEvents={events} 
            onTaskClick={setSelectedTask} 
            onEventClick={setEditingEvent} 
            onToggle={toggleDone}
            />} />
        <Route path="/study-budget" element={<StudyBudgetPage
            tasks={tasks}
            budgetFor={budgetFor}
            availableFor={availableFor}
            defaultFor={defaultFor}
            weekDefaults={weekDefaults}
            setWeekDefault={setWeekDefault}
            dayOverrides={dayOverrides}
            setDayBudget={setDayBudget}
            userEvents={events}
            onAddClick={() => setShowNewTask(true)}
            onAddEvent={() => setShowNewEvent(true)}
            onTaskClick={setSelectedTask}
            onEventClick={setEditingEvent}
            onDayClick={setDayChoice}
            onToggle={toggleDone}
          />}></Route>
        <Route path="/tasks" element={<TasksPage 
            tasks={tasks} 
            toggleDone={toggleDone} 
            onAddClick={() => setShowNewTask(true)} 
            onTaskClick={setSelectedTask}
            classes={classes}
            onChangeClasses={updateClasses}
            onDeleteClass={deleteClass}/>}/>
      </Routes>


      {/*modals for tasks and events*/} 
      {dayChoice && (
        <DayChoiceModal
          date={dayChoice}
          onTask={() => { setPrefillDate(dayChoice); setShowNewTask(true); setDayChoice(null); }}
          onEvent={() => { setPrefillDate(dayChoice); setShowNewEvent(true); setDayChoice(null); }}
          onClose={() => setDayChoice(null)}
        />
      )}
      {(showNewTask || editingTask) && (
        <NewTaskModal
          key={editingTask ? editingTask.id : `new-${prefillDate}`}
          task={editingTask}
          tasks={tasks}
          defaultDate={prefillDate}
          onSave={editingTask ? changes => updateTask(editingTask.id, changes) : addTask}
          onClose={() => { setShowNewTask(false); setEditingTask(null); setPrefillDate(''); }}
        />
      )}

      {(showNewEvent || editingEvent) && (
        <EventModal
          key={editingEvent ? editingEvent.id : `new-event-${prefillDate}`}
          event={editingEvent}
          defaultDate={prefillDate}
          onSave={editingEvent ? changes => updateEvent(editingEvent.id, changes) : addEvent}
          onDelete={editingEvent ? () => { deleteEvent(editingEvent.id); setEditingEvent(null); } : null}
          onClose={() => { setShowNewEvent(false); setEditingEvent(null); setPrefillDate(''); }}
        />
      )}
      {selectedTask && (
        <TaskDetailsModal
          task={selectedTask}
          tasks={tasks}
          onEdit={t => { setSelectedTask(null); setEditingTask(t); }}
          onDelete={id => { deleteTask(id); setSelectedTask(null); }}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
}

export default App;