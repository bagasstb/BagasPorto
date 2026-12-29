import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
import type { Theme } from '../App'

interface HeaderProps {
  theme: Theme
  onToggleTheme: () => void
}

const navItems = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#projects', id: 'projects', label: 'Apps' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

const Header = ({ theme, onToggleTheme }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-38% 0px -55% 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="max-w-3xl mx-auto relative">
        <nav
          aria-label="Primary"
          className="island-nav rounded-full px-3 sm:pl-5 sm:pr-2.5 py-2 flex items-center justify-between gap-2 transition-all duration-300"
        >
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-2 pl-1 text-sm font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400 animate-pulse" />
            <span>{profile.shortName}</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative text-sm font-medium py-1 transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-primary-700 dark:text-primary-400'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-primary-600 dark:bg-primary-400" />
                  )}
                </a>
              )
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="pill-surface w-8 h-8 rounded-full flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-primary-700 dark:hover:text-primary-400 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-1 rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-bold text-white whitespace-nowrap transition-transform duration-200 hover:scale-[1.03] active:scale-95"
              style={{
                background:
                  theme === 'dark'
                    ? 'linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)'
                    : 'linear-gradient(135deg, #4f46e5 0%, #0d9488 100%)',
              }}
            >
              Resume
              <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              className="md:hidden pill-surface w-8 h-8 rounded-full flex items-center justify-center text-zinc-700 dark:text-zinc-200 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Pill */}
        {isMenuOpen && (
          <div className="md:hidden island-nav rounded-3xl mt-2.5 p-2 flex flex-col gap-1 animate-fade-in-up">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-400'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
