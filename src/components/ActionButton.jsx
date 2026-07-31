function ActionButton({ href, label, icon: Icon, variant = 'primary', external = false }) {
  const sharedClasses =
    'flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98]'

  const variants = {
    primary:
      'border-violet-500/20 bg-violet-500/10 text-slate-900 hover:bg-violet-500/20 dark:bg-violet-500/15 dark:text-slate-100',
    secondary:
      'border-slate-200 bg-white/70 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300',
  }

  const content = (
    <>
      <span className="flex items-center gap-3">
        <span className="rounded-xl bg-white/70 p-2 shadow-sm dark:bg-slate-800/80">
          <Icon className="h-4 w-4" />
        </span>
        {label}
      </span>
      <span className="text-slate-500 dark:text-slate-400">↗</span>
    </>
  )

  if (href.startsWith('http')) {
    return (
      <a
        href={href}
        target={external ? '_blank' : '_self'}
        rel={external ? 'noreferrer noopener' : undefined}
        className={`${sharedClasses} ${variants[variant]}`}
      >
        {content}
      </a>
    )
  }

  return (
    <a href={href} className={`${sharedClasses} ${variants[variant]}`}>
      {content}
    </a>
  )
}

export default ActionButton
