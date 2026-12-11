import Calendar from "../components/Calendar";

function CalendarPage({ tasks, userEvents, onTaskClick, onEventClick, onToggle }) {
  return (
    <div className="py-2 px-4 h-[calc(100vh-4rem)]">
      <Calendar tasks={tasks} userEvents={userEvents} onTaskClick={onTaskClick} onEventClick={onEventClick} onToggle={onToggle}/>
    </div>
  );
}
export default CalendarPage;