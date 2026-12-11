import { useState } from 'react'
import { COLOR_CHOICES } from '../utils/classes'

export default function ClassesModal({classes, onChange, onDelete, onClose}){
    const [name, setName] = useState('')
    const [style, setStyle] = useState(COLOR_CHOICES[0])
    const [confirmId, setConfirmId] = useState(null)
    const edit = (id, patch) =>
    onChange(classes.map((c) => (c.id === id ? { ...c, ...patch } : c)))

    function add(e) {
        e.preventDefault()
        const n = name.trim()
        if (!n) return
        onChange([...classes, { id: `c${Date.now()}`, name: n, style }])
        setName('')
    }

    const Swatches = ({ value, onPick }) => (
    <div className="flex flex-wrap gap-1">
      {COLOR_CHOICES.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onPick(s)}
          className={`h-5 w-5 rounded ${s} ${value === s ? 'ring-2 ring-indigo-600' : ''}`}
        />
      ))}
    </div>
    )

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
            <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-5" onClick={(e) => e.stopPropagation()}>
                <div className="mb-3 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-indigo-700">Classes</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 hover:underline">✕</button>
                </div>

                <div className="space-y-3">
                    {classes.map((c) => (
                        <div key={c.id} className="space-y-1 border-b border-gray-100 pb-3">
                            <div className="flex items-center gap-2">
                                <input
                                    value={c.name}
                                    onChange={(e) => edit(c.id, { name: e.target.value })}
                                    className={`flex-1 rounded px-2 py-1 ${c.style}`}
                                />
                                {confirmId === c.id ? (
                                <span className="flex items-center gap-2 text-sm">
                                    <button onClick={() => { onDelete(c.id); setConfirmId(null) }} className="font-semibold text-red-600 hover:underline">Delete?</button>
                                    <button onClick={() => setConfirmId(null)} className="text-gray-500 hover:underline">Cancel</button>
                                </span>
                                ) : (
                                <button onClick={() => setConfirmId(c.id)} className="text-sm text-red-500 hover:underline hover:underline">Delete</button>
                                )}
                            </div>
                            <Swatches value={c.style} onPick={(s) => edit(c.id, { style: s })} />
                        </div>
                    ))}
                </div>

                <form onSubmit={add} className="mt-4 space-y-2">
                    <div className="flex gap-2">
                        <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="New class name"
                        className="flex-1 rounded border border-gray-300 px-2 py-1"
                        />
                        <button className="rounded bg-indigo-600 px-3 py-1 text-white hover:underline">Add</button>
                    </div>
                    <Swatches value={style} onPick={setStyle} />
                </form>
                <p className="mt-3 text-xs text-gray-500">Deleting a class moves its tasks to N/A.</p>
            </div>
        </div>
    )
}