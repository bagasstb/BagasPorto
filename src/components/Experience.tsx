import { Calendar, MapPin, Laptop } from 'lucide-react'
import { experiences, freelanceProjects } from '../data/portfolio'
import Reveal from './Reveal'

const Experience = () => {
  return (
    <>
      <section id="experience" className="py-24 relative z-10 border-t border-white/5 bg-background/30 backdrop-blur-md">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto">
            <Reveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Work Experience
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                My professional journey in iOS development, building innovative
                mobile applications and growing expertise in Apple technologies.
              </p>
            </Reveal>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <Reveal key={`${exp.company}-${exp.period}`} delay={index * 100}>
                <div
                  className="glass-card p-8 lg:p-10 hover:scale-[1.01] transition-transform duration-500"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {exp.company}
                      </h3>
                      <div className="flex items-center text-primary-400 mb-3">
                        <Laptop className="w-5 h-5 mr-2" />
                        <span className="font-semibold tracking-wide">{exp.title}</span>
                      </div>
                      <div className="flex items-center text-gray-400 text-sm">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-300 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm font-medium shadow-sm backdrop-blur-sm">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {exp.sections ? (
                    <div className="space-y-8">
                      {exp.sections.map((section) => (
                        <div key={section.title}>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 opacity-80">
                            {section.title}
                          </h4>
                          <ul className="space-y-3">
                            {section.items.map((item) => (
                              <li key={item} className="text-gray-400 font-light text-[15px] leading-relaxed flex items-start">
                                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-4 flex-shrink-0 shadow-[0_0_8px_rgba(20,184,166,0.6)]"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-3">
                      {exp.description?.map((item) => (
                        <li key={item} className="text-gray-400 font-light text-[15px] leading-relaxed flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-4 flex-shrink-0 shadow-[0_0_8px_rgba(20,184,166,0.6)]"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="freelance-projects" className="py-24 relative z-10">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto">
            <Reveal className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                Projects
              </h2>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                Freelance and project-based work, delivering custom solutions
                for various clients and organizations.
              </p>
            </Reveal>

            <div className="space-y-8">
              {freelanceProjects.map((exp, index) => (
                <Reveal key={`${exp.company}-${exp.period}`} delay={index * 150}>
                <div
                  className="glass-card p-8 lg:p-10 hover:scale-[1.01] transition-transform duration-500"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {exp.company}
                      </h3>
                      <div className="flex items-center text-primary-400 mb-3">
                        <Laptop className="w-5 h-5 mr-2" />
                        <span className="font-semibold tracking-wide">{exp.title}</span>
                      </div>
                      <div className="flex items-center text-gray-400 text-sm">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-300 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm font-medium shadow-sm backdrop-blur-sm">
                      <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {exp.description?.map((item) => {
                      if (item.startsWith('Link:')) {
                        const link = item.replace('Link: ', '')
                        return (
                          <li key={item} className="text-primary-400 font-light text-[15px] leading-relaxed flex items-center mt-4">
                            <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center">
                              {link}
                            </a>
                          </li>
                        )
                      }
                      return (
                        <li key={item} className="text-gray-400 font-light text-[15px] leading-relaxed flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 mr-4 flex-shrink-0 shadow-[0_0_8px_rgba(20,184,166,0.6)]"></span>
                          {item}
                        </li>
                      )
                    })}
                  </ul>
                </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Experience
