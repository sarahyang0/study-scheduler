import { useState } from 'react';
import { todayString } from '../utils/dates';

function EventModal({ event, defaultDate='', onSave, onDelete, onClose }) {
    const [form, setForm] = useState({
        title: event?.title ?? '',
        date: event?.date ?? (defaultDate || todayString()),
        time: event?.time ?? '',
        minutes: event?.minutes ?? 60,
        counts: event?.counts ?? true,
    });
    const [error, setError] = useState('');

    const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
    const h = Math.floor(form.minutes / 60);
    const m = form.minutes % 60;
    const input = 'block w-full border border-gray-300 px-2 py-1 mt-0.5 bg-white';

    function handleSave() {
        if (!form.title.trim() || !form.date) {
        setError('Name and date are required.');
        return;
        }
        if (form.counts && form.minutes <= 0) {
        setError('Add how long it takes, or turn off "Takes away from study time".');
        return;
        }
        onSave({ ...form, title: form.title.trim() });
        onClose();
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
        <div className="bg-gray-200 w-96 max-h-screen overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h2 className="bg-indigo-800 text-white text-xl px-3 py-2">{event ? 'Edit Event' : 'New Event'}</h2>
            <div className="p-3 space-y-2">
            <label className="block text-sm">
                Name*
                <input className={input} value={form.title} onChange={e => update('title', e.target.value)} />
            </label>

            <div className="flex gap-2">
                <label className="block text-sm flex-1">
                Date*
                <input type="date" className={input} value={form.date} onChange={e => update('date', e.target.value)} />
                </label>
                <label className="block text-sm flex-1">
                Start time (optional)
                <input type="time" className={input} value={form.time} onChange={e => update('time', e.target.value)} />
                </label>
            </div>

            <div className="text-sm">
                How long
                <div className="flex items-center gap-1 mt-0.5">
                <input
                    type="number" min="0" max="23" value={h}
                    onChange={e => update('minutes', Math.max(0, Number(e.target.value)) * 60 + m)}
                    className="w-14 border border-gray-300 px-1 py-1 text-right bg-white"
                />
                <span>hr</span>
                <input
                    type="number" min="0" max="59" value={m}
                    onChange={e => update('minutes', h * 60 + Math.min(59, Math.max(0, Number(e.target.value))))}
                    className="w-14 border border-gray-300 px-1 py-1 text-right bg-white"
                />
                <span>min</span>
                </div>
            </div>

            <label className="flex items-center gap-2 text-sm hover:underline">
                <input
                    type="checkbox" checked={form.counts}
                    onChange={e => update('counts', e.target.checked)}
                    className="accent-indigo-800 "
                />
                Takes away from study time
            </label>

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <div className="flex gap-2 pt-2">
                <button onClick={handleSave} className="bg-indigo-800 text-white px-4 py-1 hover:underline">Save</button>
                <button onClick={onClose} className="bg-white px-4 py-1 hover:underline">Cancel</button>
                {onDelete && (
                    <button onClick={onDelete} className="ml-auto bg-red-500 text-white px-3 py-1 hover:underline">Delete</button>
                )}
            </div>
            </div>
        </div>
        </div>
    );
}

export default EventModal;