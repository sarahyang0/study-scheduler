import Sidebar from "../components/Sidebar";
import Calendar from "../components/Calendar";
import TodayPanel from '../components/TodayPanel';
import {Link} from 'react-router-dom';

function HomePage({ tasks, userEvents, budgetFor, toggleDone, onAddClick, onAddEvent, onTaskClick, onEventClick }) {
    return(
        <div className="flex gap-2 p-2">
            <div className="flex gap-4 p-4 items-start w-full">
                <div className="w-2/5 shrink-0 flex flex-col gap-3 max-h-[calc(100vh-6rem)]">
                    <TodayPanel tasks={tasks} userEvents={userEvents} budgetFor={budgetFor} onTaskClick={onTaskClick} onToggle={toggleDone} defaultFor />
                    <Sidebar
                        tasks={tasks}
                        onAddClick={onAddClick}
                        onTaskClick={onTaskClick}
                        onToggle={toggleDone}
                    />
                </div>
                <div className="flex-1 min-w-0 h-[calc(100vh-6rem)] flex flex-col">
                    <div className="bg-indigo-500 text-white px-3 py-1 flex items-center justify-between">
                        <h2 className="text-lg">Calendar</h2>
                        <div className="flex items-center gap-3">
                            <button onClick={onAddEvent} className="bg-indigo-800 text-white text-sm px-2 py-0.5">+ Event</button>
                            <Link to="/calendar" className="text-sm hover:underline">Full Calendar →</Link>
                        </div>
                    </div>
                    <div className="flex-1 min-h-0">
                        <Calendar 
                            tasks={tasks} 
                            userEvents={userEvents} 
                            onTaskClick={onTaskClick} 
                            onEventClick={onEventClick} 
                            onToggle={toggleDone}/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
