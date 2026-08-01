import { useEffect, useState } from 'react'
import FloatingContactButton from './components/FloatingContactButton'
import OrganizationCard from './components/OrganizationCard'
import museumHero from '../img/1.png'
import { company } from './config/company'
import { organizations } from './config/organizations'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { initializeMaxBridge } from './lib/maxBridge'

function App() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [maxContext, setMaxContext] = useState({
    available: false,
    isInMax: false,
    queryId: null,
    user: null,
    chat: null,
  })

  useEffect(() => {
    const context = initializeMaxBridge(window, (nextContext) => {
      setMaxContext(nextContext)
    })

    setMaxContext(context)
  }, [])

  const handleOpenChat = () => {
    window.open(company.max, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={`min-h-screen bg-[radial-gradient(circle_at_top,_rgba(192,132,252,0.22),_transparent_45%),linear-gradient(135deg,_#f5f3ff_0%,_#ffffff_55%,_#eef2ff_100%)] text-slate-900 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.3),_transparent_45%),linear-gradient(135deg,_#09090b_0%,_#111827_55%,_#18181b_100%)] dark:text-slate-100 ${prefersReducedMotion ? 'motion-reduce:transition-none' : ''}`}>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="overflow-hidden rounded-[18px] border border-white/70 bg-white/70 p-2 shadow-[0_10px_36px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70">
          <div className="flex items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-r from-slate-50 via-white to-slate-100 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800">
            <img src={museumHero} alt="Чайковский историко-художественный музей" className="h-[100px] w-full object-cover object-center sm:h-[122px] lg:h-[142px]" />
          </div>
        </header>

        <div className="mt-4 rounded-[18px] border border-violet-500/20 bg-white/80 p-4 shadow-[0_12px_40px_-24px_rgba(124,58,237,0.35)] backdrop-blur dark:border-violet-400/20 dark:bg-slate-900/70">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-violet-700 dark:text-violet-300">
                {maxContext.isInMax ? 'MAX Bridge инициализирован' : 'Открыто как обычная веб-страница'}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {maxContext.available
                  ? 'Приложение обнаружило объект MAX Bridge и готово к взаимодействию с вебвью.'
                  : 'Для работы внутри MAX откройте это приложение в webview MAX и убедитесь, что доступен объект WebApp.'}
              </p>
            </div>
            <div className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-violet-700 dark:text-violet-200">
              {maxContext.isInMax ? 'MAX' : 'WEB'}
            </div>
          </div>

          {maxContext.user ? (
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Пользователь: {maxContext.user.first_name || maxContext.user.username || 'MAX'}
            </p>
          ) : null}

          {maxContext.chat ? (
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Чат: {maxContext.chat.title || maxContext.chat.type || 'unknown'}
            </p>
          ) : null}

          {maxContext.queryId ? (
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Query ID: {maxContext.queryId}
            </p>
          ) : null}
        </div>

        <div className="mt-4">
          <OrganizationCard organization={organizations[0]} />
        </div>
      </div>

      <FloatingContactButton href={company.max} label="Связаться" onClick={handleOpenChat} />
    </div>
  )
}

export default App
