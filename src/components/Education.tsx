import { useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { educations } from '../data/portfolio'
import Reveal from './Reveal'

const Education = () => {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({})

  return (
    <Reveal className="h-full">
      <div id="education" className="bento-card h-full p-6 sm:p-7 flex flex-col gap-5 scroll-mt-24">
        <h2 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
          Education
        </h2>

        <div className="space-y-5">
          {educations.map((edu) => (
            <div key={edu.institution} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white p-1 border border-black/10 shadow-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                {failedLogos[edu.institution] ? (
                  <GraduationCap className="w-6 h-6 text-primary-600" />
                ) : (
                  <img
                    src={edu.logo}
                    alt={`${edu.institution} logo`}
                    loading="lazy"
                    className="w-full h-full object-contain"
                    onError={() =>
                      setFailedLogos((prev) => ({ ...prev, [edu.institution]: true }))
                    }
                  />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-[#1D1D1F] dark:text-zinc-100">
                  {edu.institution}
                </h3>
                <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 mt-0.5 leading-snug">
                  {edu.degree}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
                  {edu.period} · GPA {edu.grade}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export default Education
