import Sidebar from '../components/Sidebar';
import {useState} from 'react';
import ClassesModal from '../components/ClassesModal';

function TasksPage({ tasks, onAddClick, onTaskClick, toggleDone, classes, onChangeClasses, onDeleteClass}) {
    const [layout, setLayout] = useState('cards')
    const [showClasses, setShowClasses] = useState(false)
    return (
        <div className="px-2 py-1 flex justify-center">
            <div className="w-full h-[calc(100vh-6rem)] flex flex-col">
                <div className="mb-3 flex gap-1">
                    {['cards', 'list'].map((l) => (
                        <button
                            key={l}
                            onClick={() => setLayout(l)}
                            className={`rounded-md px-3 py-1 text-sm font-medium ${
                                layout === l
                                ? 'bg-indigo-600 text-white'
                                : 'border border-indigo-200 bg-white text-indigo-700'
                            }`}>
                            {l === 'cards' ? 'Cards' : 'List'}
                        </button>
                    ))}
                    <button
                        onClick={() => setShowClasses(true)}
                        className="rounded-md border border-indigo-200 bg-white px-3 py-1 text-sm font-medium text-indigo-700 hover:underline"
                        >
                        Edit classes
                        </button>
                    {showClasses && (
                        <ClassesModal
                            classes={classes}
                            onChange={onChangeClasses}
                            onDelete={onDeleteClass}
                            onClose={() => setShowClasses(false)}
                    />)}
                </div>
                <Sidebar
                    tasks={tasks}
                    title="All Tasks"
                    modes={['do', 'due', 'class']}
                    layout={layout}
                    onAddClick={onAddClick}
                    onTaskClick={onTaskClick}
                    onToggle={toggleDone}
                />
            </div>
        </div>
    );
}

export default TasksPage;