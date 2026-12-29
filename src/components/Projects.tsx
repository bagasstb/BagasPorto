import { ArrowUpRight } from 'lucide-react'
import { featuredProjects } from '../data/portfolio'
import Reveal from './Reveal'

const Projects = () => {
  return (
    <section id="projects" className="section-padding scroll-mt-24">
      <div className="container-max">
        <Reveal className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
            Featured iOS Apps
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Production apps shipped to the App Store.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {featuredProjects.map((project, index) => {
            const isIndigo = index % 2 === 1
            return (
              <Reveal key={project.title} delay={index * 100}>
                <div className="bento-card h-full p-6 sm:p-7 flex flex-col justify-between gap-5 group hover:-translate-y-1">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-14 h-14 rounded-2xl bg-white p-1.5 border border-black/10 shadow-sm flex items-center justify-center overflow-hidden flex-shrink-0">
                        <img
                          src={project.logoUrl}
                          alt={project.logoAlt}
                          loading="lazy"
                          className="w-full h-full object-contain rounded-xl"
                        />
                      </div>
                      <span className="pill-surface px-3 py-1 rounded-full text-xs font-medium text-zinc-600 dark:text-zinc-400">
                        {project.date}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-[#F5F5F7] mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-4">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            isIndigo
                              ? 'bg-indigo-100 text-indigo-700 dark:bg-accent-500/15 dark:text-accent-400'
                              : 'bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-400'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary-700 dark:text-primary-400 hover:underline"
                    >
                      App Store
                      <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
