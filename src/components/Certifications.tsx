import { useState } from 'react'
import { Award, ArrowUpRight } from 'lucide-react'
import { certifications } from '../data/portfolio'
import Reveal from './Reveal'

const Certifications = () => {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({})

  return (
    <Reveal delay={120} className="h-full">
      <div id="certifications" className="bento-card h-full p-6 sm:p-7 flex flex-col gap-5 scroll-mt-24">
        <h2 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
          Certifications
        </h2>

        <div className="space-y-4">
          {certifications.map((cert, index) => (
            <div key={cert.credentialId} className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white p-1 border border-black/10 shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden mt-0.5">
                  {failedLogos[cert.credentialId] ? (
                    <Award className="w-5 h-5 text-primary-600" />
                  ) : (
                    <img
                      src={cert.logo}
                      alt={`${cert.issuer} logo`}
                      loading="lazy"
                      className="w-full h-full object-contain rounded-lg"
                      onError={() =>
                        setFailedLogos((prev) => ({ ...prev, [cert.credentialId]: true }))
                      }
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#1D1D1F] dark:text-zinc-100 hover:text-primary-700 dark:hover:text-primary-400 transition-colors leading-snug"
                  >
                    <span>{cert.title}</span>
                    <ArrowUpRight size={13} className="flex-shrink-0 opacity-60" />
                  </a>
                  <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-0.5">
                    {cert.issuer} · ID {cert.credentialId}
                  </p>
                </div>
              </div>

              <span
                className={`text-[11px] sm:text-xs font-medium whitespace-nowrap pt-0.5 ${
                  index === 0
                    ? 'text-primary-700 dark:text-primary-400'
                    : 'text-zinc-500 dark:text-zinc-500'
                }`}
              >
                {cert.issued.split(' ')[1]}–{cert.expires.split(' ')[1]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export default Certifications
