import { Code, Users, TrendingUp, Sparkles, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'

const focusAreas = ['SwiftUI & UIKit', 'Modular SPM', 'Payments & Growth', 'Apple HIG']

const highlights = [
  {
    icon: Code,
    title: 'Clean Architecture',
    description: 'VIPER, Modular SPM, & Swift Testing for maintainable codebases.',
    accent: 'teal' as const,
  },
  {
    icon: Users,
    title: 'Product-Minded',
    description: 'Partnering closely with product & design squads from MVP to scale.',
    accent: 'indigo' as const,
  },
  {
    icon: TrendingUp,
    title: 'Payments & Scale',
    description: 'DANA PG, e-wallets, QRIS, MoEngage, & Native Ads.',
    accent: 'teal' as const,
  },
  {
    icon: Sparkles,
    title: 'Apple Craft',
    description: 'Fluid animations and intuitive UX aligned with Apple HIG.',
    accent: 'indigo' as const,
  },
]

const About = () => {
  return (
    <section id="about" className="section-padding scroll-mt-24">
      <div className="container-max">
        <Reveal className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
            About &amp; Craft
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Building scalable, pixel-perfect apps for the Apple ecosystem.
          </p>
        </Reveal>

        {/* Row 1: Journey + Profile Card */}
        <div className="grid lg:grid-cols-12 gap-5 mb-5">
          <Reveal className="lg:col-span-7">
            <div className="bento-card h-full p-7 sm:p-8 flex flex-col justify-center gap-4">
              <span className="text-xs font-bold tracking-[0.14em] uppercase text-primary-700 dark:text-primary-400">
                My Journey
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                End-to-end iOS craftsmanship
              </h3>
              <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                I build native iOS applications using Swift, SwiftUI, and UIKit — owning the full lifecycle from modular architecture and unit testing to App Store release.
              </p>
              <p className="text-sm sm:text-[15px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Focused on clean, maintainable codebases, Apple Human Interface Guidelines, and collaborating with cross-functional squads to deliver smooth experiences at scale.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="pill-surface px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="bento-card-tinted h-full p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 aspect-[16/10] bg-zinc-200 dark:bg-zinc-900">
                <img
                  src="/profile-photo.jpg"
                  alt="Satrio Teleng Bagaskoro with team"
                  loading="lazy"
                  className="w-full h-full object-cover object-left md:object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {profile.name}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                    <MapPin size={14} className="text-primary-700 dark:text-primary-400" />
                    {profile.location} · GMT+7
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700 border border-primary-500/25 dark:bg-primary-500/15 dark:text-primary-400 dark:border-primary-400/25">
                    Open to Senior iOS Opportunities
                  </span>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-surface inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-primary-500/40 transition-colors"
                  >
                    View LinkedIn
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: 4 Highlights Bento */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {highlights.map((item, index) => {
            const Icon = item.icon
            const isTeal = item.accent === 'teal'
            return (
              <Reveal key={item.title} delay={index * 80}>
                <div className="bento-card h-full p-5 sm:p-6 flex flex-col gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isTeal
                        ? 'bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-400'
                        : 'bg-indigo-100 text-indigo-700 dark:bg-accent-500/15 dark:text-accent-400'
                    }`}
                  >
                    <Icon size={19} />
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
