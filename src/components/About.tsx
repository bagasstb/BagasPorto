import { Code, Users, Lightbulb, Target } from 'lucide-react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'

const About = () => {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Clean Architecture",
      description: "Writing maintainable, scalable Swift code following industry best practices."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Collaborator",
      description: "Thriving in agile environments and cross-functional teams."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Problem Solver",
      description: "Engineering creative solutions to complex mobile challenges."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "User-Centric",
      description: "Obsessed with delivering pixel-perfect, liquid-smooth UX."
    }
  ]

  return (
    <section id="about" className="py-24 relative z-10 border-t border-white/5 bg-background/20 backdrop-blur-sm">
      <div className="container-max section-padding">
        <div className="max-w-5xl mx-auto">
          
          <Reveal className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              About Me
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
              Passionate iOS developer with expertise in Swift, SwiftUI, and UIKit,
              committed to creating exceptional mobile experiences for Apple platforms.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <Reveal delay={150}>
              <div className="glass-card w-full aspect-[4/5] md:h-[450px] overflow-hidden p-2">
                <img
                  src="/profile-photo.jpg"
                  alt="Satrio Bagaskoro with team"
                  loading="lazy"
                  className="w-full h-full object-cover object-left md:object-center rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </Reveal>
            
            <Reveal delay={300}>
              <div className="glass-card p-10">
                <h3 className="text-2xl font-bold text-white mb-6">
                  My Journey
                </h3>
                <div className="space-y-4 text-gray-400 font-light leading-relaxed mb-8">
                  <p>
                    As a dedicated iOS developer, I specialize in building native iOS applications
                    using Swift and SwiftUI. My experience spans across the entire iOS development
                    lifecycle, from concept to App Store deployment.
                  </p>
                  <p>
                    I'm passionate about staying up-to-date with the latest iOS technologies,
                    Apple's Human Interface Guidelines, and continuously improving my skills
                    to deliver high-quality mobile applications.
                  </p>
                </div>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  View LinkedIn
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <div key={item.title} className="glass-card p-8 group">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-white/5 text-primary-400 rounded-2xl mb-6 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary-500/20">
                  {item.icon}
                </div>
                <h4 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h4>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </Reveal>
          
        </div>
      </div>
    </section>
  )
}

export default About