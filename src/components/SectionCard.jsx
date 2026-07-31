function SectionCard({ title, description, icon: Icon, children, accent = 'from-violet-500/20 to-fuchsia-500/10' }) {
  return (
    <section className="group rounded-[28px] border border-white/60 bg-white/70 p-5 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_70px_-25px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-slate-900/70">
      <div className={`mb-4 inline-flex rounded-2xl bg-gradient-to-br ${accent} p-3 text-slate-900 dark:text-slate-100`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default SectionCard
