import { Mail, Download, Check, ArrowRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { useState } from 'react'
import { profile } from '../data/portfolio'

const metrics = [
  { value: '8+ Years', shortValue: '8+ Yrs', label: 'iOS & Mobile Engineering', shortLabel: 'Experience' },
  { value: '4+ Apps', shortValue: '4+ Apps', label: 'Shipped to App Store', shortLabel: 'Shipped' },
  { value: 'Swift · SwiftUI', shortValue: 'SwiftUI', label: 'UIKit · SPM · VIPER', shortLabel: 'UIKit · SPM' },
]

const Hero = () => {
  const [showSuccess, setShowSuccess] = useState(false)
  const [downloaded, setDownloaded] = useState(false)

  const handleDownload = () => {
    setDownloaded(true)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
    setTimeout(() => setDownloaded(false), 2000)
  }

  return (
    <section className="relative pt-32 sm:pt-40 pb-6 section-padding">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 animate-slide-in-right">
          <div className="bento-card px-5 py-3.5 flex items-center gap-3 border-emerald-500/30">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Check size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1D1D1F] dark:text-white">CV Downloaded</p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Thank you for your interest</p>
            </div>
          </div>
        </div>
      )}

      <div className="container-max text-center flex flex-col items-center">
        {/* Status Pill */}
        <div className="mb-7 animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium bg-primary-100 text-primary-700 border border-primary-500/25 dark:bg-primary-500/10 dark:text-primary-400 dark:border-primary-400/25">
            <span className="w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400 animate-pulse" />
            <span className="hidden sm:inline">Currently Senior iOS Engineer @ TIX.ID</span>
            <span className="sm:hidden">Senior iOS @ TIX.ID</span>
          </span>
        </div>

        {/* Name */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-4 animate-fade-in-up animation-delay-200 leading-[1.1]">
          {profile.name}
        </h1>

        {/* Subtitle */}
        <h2 className="text-lg sm:text-2xl md:text-[28px] font-semibold tracking-tight text-primary-700 dark:text-primary-400 mb-5 animate-fade-in-up animation-delay-400 max-w-2xl">
          Senior iOS Engineer crafting native Apple experiences.
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-[17px] text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed mb-8 animate-fade-in-up animation-delay-400">
          Specializing in Swift, SwiftUI, and UIKit — building high-scale consumer apps from modular architecture to App Store release.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3.5 justify-center w-full sm:w-auto mb-8 animate-fade-in-up animation-delay-600">
          <a
            href={profile.resumeUrl}
            download
            onClick={handleDownload}
            className="btn-primary w-full sm:w-auto text-sm sm:text-[15px]"
          >
            {downloaded ? <Check size={18} /> : <Download size={18} />}
            Download Resume
          </a>
          <a href="#projects" className="btn-secondary w-full sm:w-auto text-sm sm:text-[15px]">
            Explore Apps
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-5 mb-12 animate-fade-in-up animation-delay-800">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-500 hover:text-primary-700 dark:text-zinc-400 dark:hover:text-white transition-all duration-200 hover:scale-110"
          >
            <FaLinkedin size={22} />
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-500 hover:text-primary-700 dark:text-zinc-400 dark:hover:text-white transition-all duration-200 hover:scale-110"
          >
            <FaGithub size={22} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-zinc-500 hover:text-primary-700 dark:text-zinc-400 dark:hover:text-white transition-all duration-200 hover:scale-110"
          >
            <Mail size={22} />
          </a>
        </div>

        {/* Metrics Bento Strip */}
        <div className="w-full max-w-3xl grid grid-cols-3 gap-3 sm:gap-4 animate-fade-in-up animation-delay-800">
          {metrics.map((metric) => (
            <div
              key={metric.value}
              className="bento-card px-3 py-4 sm:px-6 sm:py-5 flex flex-col items-center justify-center text-center"
            >
              <span className="text-lg sm:text-2xl md:text-[26px] font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                <span className="hidden sm:inline">{metric.value}</span>
                <span className="sm:hidden">{metric.shortValue}</span>
              </span>
              <span className="text-[11px] sm:text-[13px] text-zinc-600 dark:text-zinc-400 mt-1">
                <span className="hidden sm:inline">{metric.label}</span>
                <span className="sm:hidden">{metric.shortLabel}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
