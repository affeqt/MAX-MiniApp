function WorkingHours({ hours }) {
  return (
    <div className="space-y-3">
      {hours.map((item) => (
        <div key={item.day} className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3 py-3 text-sm dark:border-slate-800 dark:bg-slate-950/60">
          <span className="font-medium text-slate-700 dark:text-slate-300">{item.day}</span>
          <span className="text-slate-500 dark:text-slate-400">{item.time}</span>
        </div>
      ))}
    </div>
  )
}

export default WorkingHours
