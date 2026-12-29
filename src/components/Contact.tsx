import { useState } from 'react'
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const body = new URLSearchParams({
        'form-name': 'contact',
        ...formData,
      }).toString()

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const contactInfo: { icon: React.ReactNode; title: string; value: string; link?: string }[] = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: "Email",
      value: profile.email,
      link: `mailto:${profile.email}`
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Location",
      value: profile.location
    }
  ]

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container-max section-padding">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              I'm always open to discussing new iOS projects, interesting app ideas, 
              or just having a chat about mobile development and Apple technologies.
            </p>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <Reveal delay={150}>
              <h3 className="text-2xl font-bold text-white mb-6">
                Let's Connect
              </h3>
              <p className="text-gray-400 mb-8 font-light leading-relaxed">
                Feel free to reach out if you have any questions, want to collaborate 
                on an iOS project, or just want to say hello. I'll get back to you as soon as possible!
              </p>

              <div className="space-y-6 mb-10">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-center group">
                    <div className="flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 text-primary-400 rounded-2xl mr-5 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary-500/10">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{info.title}</h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-gray-400 font-light hover:text-primary-400 transition-colors duration-200"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-400 font-light">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex space-x-5">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 text-gray-300 rounded-2xl hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300"
                >
                  <FaLinkedin size={22} />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 text-gray-300 rounded-2xl hover:text-white hover:bg-white/10 hover:scale-110 transition-all duration-300"
                >
                  <FaGithub size={22} />
                </a>
              </div>
            </Reveal>

            {/* Contact Form */}
            <Reveal delay={300}>
              <div className="glass-card p-10">
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don't fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-200 outline-none placeholder-gray-600"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-200 outline-none placeholder-gray-600"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-200 outline-none placeholder-gray-600"
                    placeholder="What's this about?"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-200 outline-none resize-none placeholder-gray-600"
                    placeholder="Tell me about your iOS project or just say hello!"
                  ></textarea>
                </div>

                {status === 'success' && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-300 text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>Thank you! Your message has been sent. I'll get back to you soon.</p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>
                      Sorry, something went wrong while sending your message. Please email me directly at{' '}
                      <a href={`mailto:${profile.email}`} className="underline hover:text-white">
                        {profile.email}
                      </a>
                      .
                    </p>
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full btn-primary justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
