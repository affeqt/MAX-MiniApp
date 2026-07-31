import { Clock3, ExternalLink, Mail, MapPin, Phone, Send, MessageCircle } from 'lucide-react'

function OrganizationCard({ organization }) {
  return (
    <section className="rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-[0_25px_80px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">{organization.name}</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {organization.ticketsUrl ? (
            <a
              href={organization.ticketsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-700 transition-all duration-200 hover:bg-violet-500/20 dark:text-violet-300"
            >
              Билеты онлайн
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : null}

          {organization.vk ? (
            <a
              href={organization.vk}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
            >
              <MessageCircle className="h-4 w-4" />
              VK
            </a>
          ) : null}

          {organization.max ? (
            <a
              href={organization.max}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
            >
              <Send className="h-4 w-4" />
              MAX
            </a>
          ) : null}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4 rounded-[24px] border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white/70 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Clock3 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Часы работы</p>
              <div className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {organization.hours.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white/70 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Электронная почта</p>
              <div className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {organization.emails.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-[24px] border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white/70 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Телефоны</p>
              <div className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {organization.phones.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white/70 p-2 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Адреса</p>
              <div className="mt-2 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {organization.addresses.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={organization.website}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm font-medium text-violet-700 transition-colors duration-200 hover:text-violet-600 dark:text-violet-300"
            >
              Официальный сайт
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrganizationCard
