import { formatDuration } from '../utils/formatDuration';
import { useState } from 'react';
import { priorityLabel, typeLabel, classLabel } from '../utils/labels';

function TaskDetailsModal({ task, tasks, onEdit, onDelete, onClose }) {
    const subtasks = tasks.filter(t => t.parent_task_id === task.id);
    const [confirming, setConfirming] = useState(false);

    return (
        <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div className="bg-gray-200 w-96" onClick={e => e.stopPropagation()}>
                <div className="bg-indigo-500 text-white px-3 py-2 flex items-center justify-between">
                    <h2 className="text-lg">{task.title}</h2>
                    <button onClick={onClose} className="text-2xl leading-none"></button>
                </div>
                <div className="p-3 space-y-1 text-sm">  
                    <p>Class: {classLabel(task.class)}</p>
                    <p>Type: {typeLabel(task.type)}</p>
                    <p>Priority: {priorityLabel(task.priority)}</p>
                    <p>Due: {task.due_date || 'N/A'}</p>
                    <p>Do: {task.scheduled_date}</p>
                    <p>Estimated time: {formatDuration(task.estimated_minutes)}</p>
                </div>
            
                {subtasks.length > 0 && (
                    <div className="p-3 pt-0">
                        <h3 className="font-semibold text-sm mb-1">Subtasks</h3>
                        {subtasks.map(s => (
                            <p key={s.id} className="text-sm">• {s.title}</p>
                        ))}
                    </div>
                )}

                <div className="p-3 pb-0">
                    <button 
                        onClick={() => onEdit(task)}
                        className="bg-indigo-500 text-white text-sm px-3 py-1">Edit</button>
                </div>

                <div className="p-3 pt-0.5">
                    {!confirming ? (<button onClick={() => setConfirming(true)} className="bg-red-500 text-white text-sm px-2 py-1">Delete</button>) : (
                        <div className="bg-red-100 border border-red-300 p-2text-sm">
                            <p className="text-red-800 mb-2">
                                {subtasks.length >0 ? `Delete "${task.title}" and its ${subtasks.length} subtask(s)? This can't be undone.` :
                                    `Delete "${task.title}"? This can't be undone.`}
                            </p>
                            <div className="flex gap-2">
                                <button onClick={()=> onDelete(task.id)} className="bg-red-500 text-white px-3 py-1">Yes, delete</button>
                                <button onClick={()=> setConfirming(false)} className="bg-white px-3 py-1">Cancel</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TaskDetailsModal;