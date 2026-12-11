import DueRow from './DueRow';

function TaskListModal({ title, tasks, onToggle, onTaskClick, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-200 w-[28rem] max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="bg-indigo-500 text-white px-3 py-2 flex items-center justify-between">
          <h2 className="text-xl">{title}</h2>
          <button onClick={onClose} className="text-2xl leading-none">×</button>
        </div>
        <div className="p-3 space-y-2 overflow-y-auto">
          {tasks.map(t => <DueRow key={t.id} task={t} onClick={onTaskClick} onToggle={onToggle} />)}
        </div>
      </div>
    </div>
  );
}

export default TaskListModal;