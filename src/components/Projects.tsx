import { ExternalLink, Calendar } from 'lucide-react'
import { featuredProjects } from '../data/portfolio'
import Reveal from './Reveal'

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative z-10 border-t border-white/5 bg-background/30 backdrop-blur-md">
      <div className="container-max section-padding">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Featured iOS Apps
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              A showcase of my recent iOS applications, demonstrating my skills in
              Swift, SwiftUI, and modern iOS development practices.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.title} delay={index * 150}>
                <div className="glass-card h-full overflow-hidden group hover:scale-[1.01] transition-transform duration-500">
                <div className="relative overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-white/5 to-primary-900/20 flex items-center justify-center p-6 border-b border-white/5">
                    <div className="w-full h-full flex items-center justify-center">
                      <img
                        src={project.logoUrl}
                        alt={project.logoAlt}
                        loading="lazy"
                        className="w-full h-full object-contain rounded-xl shadow"
                      />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center bg-background/80 border border-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-gray-300">
                    <Calendar className="w-3 h-3 mr-1.5 text-primary-400" />
                    {project.date}
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-6 font-light leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/5 border border-white/10 text-primary-300 text-xs rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors duration-200"
                    >
                      <ExternalLink size={16} />
                      App Store
                    </a>
                  </div>
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
