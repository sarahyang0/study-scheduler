import { classStyle as baseStyle } from './colors'
const KEY = 'study-scheduler-classes'

export const COLOR_CHOICES = [
  'bg-red-200 text-red-900',
  'bg-orange-200 text-orange-900',
  'bg-amber-200 text-amber-900',
  'bg-lime-200 text-lime-900',
  'bg-emerald-200 text-emerald-900',
  'bg-teal-200 text-teal-900',
  'bg-sky-200 text-sky-900',
  'bg-indigo-200 text-indigo-900',
  'bg-purple-200 text-purple-900',
  'bg-pink-200 text-pink-900',
  'bg-gray-200 text-gray-800',
]


function defaults() {
    return [
        { id: 'math', name: 'Math', style: 'bg-sky-200 text-sky-900' },
        { id: 'science', name: 'Science', style: 'bg-emerald-200 text-emerald-900' },
        { id: 'english', name: 'English', style: 'bg-amber-200 text-amber-900' },
    ]
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (Array.isArray(saved)) return saved
  } catch {}
  const d = defaults()
  try { localStorage.setItem(KEY, JSON.stringify(d)) } catch {}
  return d
}

let classes = load()
export const getClasses=()=>classes

export function saveClasses(next){
    classes= next
    try{localStorage.setItem(KEY, JSON.stringify(next))} catch{}
}

export function classLabel(id){
    if (!id) return 'N/A'
    return classes.find((c) => c.id ===id)?.name?? id
}

export function classStyle(id){
    return classes.find((c) => c.id === id)?.style ?? 'bg-gray-100 text-gray-700'
}