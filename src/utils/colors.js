import { parseDate, todayString } from './dates';

export const PRIORITIES = {
  important: { dot: 'bg-red-500', hex: '#ef4444', rank: 0 },
  should_do: { dot: 'bg-yellow-400', hex: '#facc15', rank: 1 },
  later: { dot: 'bg-green-500', hex: '#22c55e', rank: 2 },
};

const ORDER = ['later', 'should_do', 'important'];
const ESCALATE_DAYS = 2; // how close to the due date before bumping one level

export function effectivePriority(task) {
  const base = task.priority;
  if (task.done || !task.due_date) return base;

  const days = Math.round((parseDate(task.due_date) - parseDate(todayString())) / 86400000);
  if (days <= 0) return 'important';
  if (days <= ESCALATE_DAYS) {
    const i = ORDER.indexOf(base);
    return i === -1 ? base : ORDER[Math.min(i + 1, ORDER.length - 1)];
  }
  return base;
}
export const priorityDot = task => PRIORITIES[effectivePriority(task)]?.dot ?? 'bg-gray-400';
export const priorityHex = task => PRIORITIES[effectivePriority(task)]?.hex ?? '#9ca3af';
export const priorityRank = task => PRIORITIES[effectivePriority(task)]?.rank ?? 3;


// keys = the values the Class dropdown stores
const CLASS_COLORS = {
  physics: 'bg-purple-200 text-purple-900',   // AP Physics C
  linAlg: 'bg-cyan-200 text-cyan-900',        // LinAlg & MultiVar Calc
  research: 'bg-pink-200 text-pink-900',      // AP Research
  psychology: 'bg-green-200 text-green-900',  // AP Psychology
  cs: 'bg-orange-200 text-orange-900',        // Advanced Topics
  wbl: 'bg-teal-200 text-teal-900',           // Workplace Learning
};
export function classStyle(name) {
  if (!name) return 'bg-gray-200 text-gray-700';
  return CLASS_COLORS[name] ?? 'bg-gray-200 text-gray-700';
}
