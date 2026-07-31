import FloatingContactButton from './components/FloatingContactButton'
import OrganizationCard from './components/OrganizationCard'
import museumHero from '../img/1.png'
import { company } from './config/company'
import { organizations } from './config/organizations'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'

function App() {
  const prefersReducedMotion = usePrefersReducedMotion()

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

        <div className="mt-4">
          <OrganizationCard organization={organizations[0]} />
        </div>
      </div>

      <FloatingContactButton href={company.max} label="Связаться" onClick={handleOpenChat} />
    </div>
  )
}

export default App
