import { parseDate } from '../utils/dates';

function DayChoiceModal({ date, onTask, onEvent, onClose }) {
  const label = parseDate(date).toLocaleDateString('en-US', {
    weekday: 'long', month: 'short', day: 'numeric',
  });
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-200 w-72" onClick={e => e.stopPropagation()}>
        <h2 className="bg-indigo-500 text-white px-3 py-2">Add to {label}</h2>
        <div className="p-3 flex gap-2">
          <button onClick={onTask} className="flex-1 bg-white text-indigo-500 py-2 hover:underline">+ Task</button>
          <button onClick={onEvent} className="flex-1 bg-indigo-800 text-white py-2 hover:underline">+ Event</button>
        </div>
      </div>
    </div>
  );
}

export default DayChoiceModal;