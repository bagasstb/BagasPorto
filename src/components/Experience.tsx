import { useState } from 'react'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { experiences, freelanceProjects } from '../data/portfolio'
import Reveal from './Reveal'

const Experience = () => {
  const tixSenior = experiences[0]
  const tixMid = experiences[1]
  const sekolahMu = experiences[2]
  const earlierFullTime = experiences.slice(3)

  const tixTabs = [
    { key: 'senior', label: 'Senior (2026)', items: tixSenior.description ?? [] },
    ...(tixMid.sections ?? []).map((s) => ({
      key: s.title.toLowerCase().replace(/\s+/g, '-'),
      label: s.title,
      items: s.items,
    })),
  ]

  const sekolahTabs = (sekolahMu.sections ?? []).map((s) => ({
    key: s.title.toLowerCase().replace(/\s+/g, '-'),
    label: s.title === 'Lead iOS Engineer' ? 'Lead iOS' : 'iOS Engineer',
    items: s.items,
  }))

  const earlierRoles = [
    ...freelanceProjects.map((p) => ({
      key: `${p.company}-${p.period}`,
      company: p.company,
      title: p.title,
      period: p.period,
      badge: 'Freelance',
      items: p.description ?? [],
    })),
    ...earlierFullTime.map((e) => ({
      key: `${e.company}-${e.period}`,
      company: e.company,
      title: e.title,
      period: e.period,
      badge: undefined,
      items: e.description ?? [],
    })),
  ]

  const [activeTixTab, setActiveTixTab] = useState(tixTabs[0].key)
  const [activeSekolahTab, setActiveSekolahTab] = useState(sekolahTabs[0].key)
  const [expandedRole, setExpandedRole] = useState<string | null>(null)

  const currentTixItems = tixTabs.find((t) => t.key === activeTixTab)?.items ?? []
  const currentSekolahItems = sekolahTabs.find((t) => t.key === activeSekolahTab)?.items ?? []

  return (
    <section id="experience" className="section-padding scroll-mt-24">
      <div className="container-max">
        <Reveal className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
            Experience
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            8+ years shipping consumer &amp; enterprise mobile apps.
          </p>
        </Reveal>

        <div className="space-y-5">
          {/* Featured Role: TIX.ID */}
          <Reveal>
            <div className="bento-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {tixSenior.company} · {tixSenior.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                    {tixSenior.location} · Promoted May 2026
                  </p>
                </div>
                <span className="self-start sm:self-auto inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium bg-primary-100 text-primary-700 border border-primary-500/25 dark:bg-primary-500/15 dark:text-primary-400 dark:border-primary-400/25 whitespace-nowrap">
                  Nov 2022 – Present
                </span>
              </div>

              {/* Interactive Tabs */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="TIX.ID role details">
                {tixTabs.map((tab) => {
                  const isActive = activeTixTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTixTab(tab.key)}
                      className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-primary-100 text-primary-700 border border-primary-500/30 dark:bg-primary-500/20 dark:text-primary-300 dark:border-primary-400/35'
                          : 'pill-surface text-zinc-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Tab Content */}
              <ul className="space-y-3" role="tabpanel">
                {currentTixItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400 mt-2.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* 2-Column Row: Sekolah.mu + Earlier & Freelance Roles */}
          <div className="grid md:grid-cols-2 gap-5 items-stretch">
            <Reveal delay={100}>
              <div className="bento-card h-full p-6 sm:p-7 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {sekolahMu.company}
                    </h3>
                    <p className="text-sm font-medium text-primary-700 dark:text-primary-400 mt-0.5">
                      {sekolahMu.title}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 whitespace-nowrap pt-1">
                    2021 – 2022
                  </span>
                </div>

                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sekolah.mu role details">
                  {sekolahTabs.map((tab) => {
                    const isActive = activeSekolahTab === tab.key
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSekolahTab(tab.key)}
                        className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                          isActive
                            ? 'bg-primary-100 text-primary-700 border border-primary-500/30 dark:bg-primary-500/20 dark:text-primary-300 dark:border-primary-400/35'
                            : 'pill-surface text-zinc-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                <ul className="space-y-2.5" role="tabpanel">
                  {currentSekolahItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-600 dark:bg-primary-400 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="bento-card h-full p-6 sm:p-7 flex flex-col gap-4">
                <div>
                  <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Earlier Roles &amp; Freelance
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Click any role to view details.
                  </p>
                </div>

                <div className="divide-y divide-black/8 dark:divide-white/10">
                  {earlierRoles.map((role) => {
                    const isOpen = expandedRole === role.key
                    return (
                      <div key={role.key} className="py-3 first:pt-1 last:pb-1">
                        <button
                          type="button"
                          onClick={() => setExpandedRole(isOpen ? null : role.key)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-3 text-left cursor-pointer group"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-[#1D1D1F] dark:text-zinc-100 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                                {role.company}
                              </span>
                              {role.badge && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-100 text-indigo-700 dark:bg-accent-500/15 dark:text-accent-400">
                                  {role.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                              {role.title}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-xs text-zinc-500 dark:text-zinc-500 whitespace-nowrap">
                              {role.period}
                            </span>
                            <ChevronDown
                              size={15}
                              className={`text-zinc-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                            />
                          </div>
                        </button>

                        {isOpen && (
                          <ul className="mt-3 space-y-2 pl-1">
                            {role.items.map((item) => {
                              if (item.startsWith('Link:')) {
                                const url = item.replace('Link: ', '')
                                return (
                                  <li key={item}>
                                    <a
                                      href={url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1 text-xs font-medium text-primary-700 dark:text-primary-400 hover:underline"
                                    >
                                      View on App Store
                                      <ArrowUpRight size={13} />
                                    </a>
                                  </li>
                                )
                              }
                              return (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed"
                                >
                                  <span className="w-1 h-1 rounded-full bg-primary-600 dark:bg-primary-400 mt-2 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              )
                            })}
                          </ul>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
