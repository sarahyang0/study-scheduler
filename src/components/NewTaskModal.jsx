import { useState } from 'react';
import { isFinishedPast } from '../utils/taskState';

function Field({ label, value, onChange, type = 'text' }) {
    return (
        <label className="block text-sm">
            {label}
            <input 
                type={type} 
                value={value}
                onChange={e => onChange(e.target.value)}
                className="block w-full border border-gray-300 px-2 py-1 mt-0.5" />
        </label>
    );
}
function SelectField({ label, value, onChange, children}){
    return(
        <label className="block text-sm">
            {label}
            <select
                value={value}
                onChange={e => onChange(e.target.value)}
                className="block w-full border border-gray-300 px-2 py-1 mt-0.5 bg-white"
            >
                {children}
            </select>
        </label>
    )
}



function NewTaskModal({ task, tasks, defaultDate = '', onSave, onClose }) {
    const [form, setForm] = useState({
        title: task?.title ?? '',
        class: task?.class ?? '',
        type: task?.type ?? 'misc',
        estimated_minutes: task?.estimated_minutes ?? '',
        due_date: task?.due_date ?? '',
        scheduled_date: task?.scheduled_date ?? defaultDate,
        description: task?.description ?? '',
        priority: task?.priority ?? 'should_do',
        parent_task_id: task?.parent_task_id ?? ''
    });

    const [error, setError] = useState('');
    const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
    const parentOptions = tasks.filter(t =>
                            t.parent_task_id === null &&                          
                            t.id !== task?.id &&                                  
                            (!isFinishedPast(t) || t.id === task?.parent_task_id)
                        );

    function handleSave() {
        if (!form.title || !form.scheduled_date) {
            setError('Name and Do date are required.');
            return;
        }
        const minutes = parseInt(form.estimated_minutes);
        if (!minutes || minutes <= 0) {
            setError('Add an estimated time in minutes.');
            return;
        }
        onSave({
            ...form,
            due_date: form.due_date,
            estimated_minutes: minutes,
            parent_task_id: form.parent_task_id ? Number(form.parent_task_id) : null,
        });
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-200 w-96">
                <h2 className="bg-indigo-500 text-white text-xl px-3 py-2">{task ? 'Edit Task' : 'New Task'}</h2>
                <div className="p-3 space-y-2">
                    <Field label="Name*" value={form.title} onChange={v=>update('title', v)}/>
                    <SelectField label="Class" value={form.class} onChange={v=>update('class', v)}>
                        <option value="">N/A</option>
                        <option value="physics">AP Physics C</option>
                        <option value="linAlg">Linear Algebra</option>
                        <option value="research">AP Research</option>
                        <option value="psychology">AP Psychology</option>
                        <option value="cs">Advanced Topics</option>
                        <option value="wbl">Work Based Learning</option>
                    </SelectField>
                    <SelectField label="Type" value={form.type} onChange={v=>update('type', v)}>
                        <option value="misc">Miscellaneous</option>
                        <option value="assignment">Assignment</option>
                        <option value="test">Test</option>
                        <option value="study">Studying</option>
                        <option value="project">Project</option>
                        <option value="chores">Chores</option>
                        <option value="collegeApps">College Applications</option>
                    </SelectField>
                    <Field label="Estimated time (minutes)*" type="number" value={form.estimated_minutes} onChange={v=>update('estimated_minutes', v)}/>
                    <Field label="Due date" type="date" value={form.due_date} onChange={v=>update('due_date', v)}/>
                    <Field label="Do date*" type="date" value={form.scheduled_date} onChange={v=>update('scheduled_date', v)}/>
                    <Field label="Description" value={form.description} onChange={v=>update('description', v)}/>
                    <SelectField label="Priority" value={form.priority} onChange={v=>update('priority', v)}>
                        <option value="important">Important</option>
                        <option value="should_do">Should do</option>
                        <option value="later">Later</option>
                    </SelectField>
                    <SelectField label="Parent task (if subtask)" value={form.parent_task_id} onChange={v=>update('parent_task_id', v)}>
                        <option value="">None</option>
                        {parentOptions.map(t => (
                            <option key={t.id} value={t.id}>{t.title}</option>
                        ))}
                    </SelectField>

                    {error && <p className="text-red-600 text-sm">{error}</p>}

                    <div className= "flex gap-2 pt-2">
                        <button onClick={handleSave} className="bg-indigo-500 text-white px-4 py-1 hover:underline">
                            Save
                        </button>
                        <button onClick={onClose} className="bg-white px-4 py-1 hover:underline">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default NewTaskModal;

 