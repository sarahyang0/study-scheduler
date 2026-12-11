const Dot = ({ className, children }) => (
  <span className="flex items-center gap-1">
    <span className={`inline-block h-3 w-3 rounded-sm ${className}`} />
    {children}
  </span>
)

export default function Legend() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 px-1 py-2 text-xs text-gray-600">
      <span className="font-semibold">Bars:</span>
      <Dot className="bg-slate-300 border border-slate-400">Events</Dot>
      <Dot className="bg-white border border-gray-400">Planned tasks</Dot>
      <Dot className="bg-gray-700">Free time</Dot>
      <Dot className="bg-red-500">Over budget</Dot>
      <span className="ml-3 font-semibold">Chips:</span>
      <Dot className="bg-red-500">Important</Dot>
      <Dot className="bg-yellow-300">Should do</Dot>
      <Dot className="bg-green-500">Later</Dot>
      <Dot className="bg-indigo-900">Event</Dot>
      <Dot className="border border-gray-400 bg-white">Due date</Dot>
      <Dot className="bg-gray-300">Done</Dot>
    </div>
  )
}