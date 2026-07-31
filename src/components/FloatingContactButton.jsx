function FloatingContactButton({ href, label, onClick }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      onClick={onClick}
      className="fixed bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-violet-500/20 bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_60px_-16px_rgba(124,58,237,0.55)] transition-all duration-200 hover:scale-[1.01] active:scale-[0.98] dark:bg-violet-600"
    >
      <span className="rounded-full bg-white/20 p-2">✦</span>
      {label}
    </a>
  )
}

export default FloatingContactButton
