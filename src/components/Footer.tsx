import { Heart, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/portfolio'

const quickLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Apps' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-black/8 dark:border-white/10 py-10 section-padding">
      <div className="container-max flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
              {profile.name}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Senior iOS Engineer · {profile.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-primary-700 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="pill-surface w-9 h-9 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-primary-700 dark:hover:text-white transition-colors"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="pill-surface w-9 h-9 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-primary-700 dark:hover:text-white transition-colors"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="pill-surface w-9 h-9 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-primary-700 dark:hover:text-white transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="border-t border-black/8 dark:border-white/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-zinc-500 dark:text-zinc-500">
          <p>© {currentYear} {profile.name}. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" /> using React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
