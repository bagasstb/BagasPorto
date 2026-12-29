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
    message: '',
  })
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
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

  const inputClass =
    'w-full px-4 py-3 rounded-2xl text-sm bg-white/80 dark:bg-black/35 border border-black/10 dark:border-white/10 text-[#1D1D1F] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all'

  return (
    <section id="contact" className="section-padding scroll-mt-24">
      <div className="container-max">
        <Reveal>
          <div className="bento-card-tinted rounded-[32px] p-7 sm:p-10 lg:p-12">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Left Copy & Direct Contact */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Let&apos;s build your next iOS app.
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Open for senior iOS roles, product collaborations, and consulting. Drop a message and I&apos;ll get back to you soon.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/80 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm font-medium text-[#1D1D1F] dark:text-white hover:border-primary-500/45 transition-colors w-fit"
                  >
                    <Mail size={17} className="text-primary-700 dark:text-primary-400" />
                    {profile.email}
                  </a>
                  <span className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 text-sm text-zinc-600 dark:text-zinc-300 w-fit">
                    <MapPin size={17} className="text-primary-700 dark:text-primary-400" />
                    {profile.location}
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-2xl bg-white/80 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-primary-700 dark:hover:text-primary-400 hover:border-primary-500/40 transition-all"
                  >
                    <FaLinkedin size={19} />
                  </a>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-11 h-11 rounded-2xl bg-white/80 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:text-primary-700 dark:hover:text-primary-400 hover:border-primary-500/40 transition-all"
                  >
                    <FaGithub size={19} />
                  </a>
                </div>
              </div>

              {/* Right Netlify Form */}
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="lg:col-span-7 space-y-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don&apos;t fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className={`${inputClass} resize-none`}
                    placeholder="Tell me about your iOS project or just say hello!"
                  />
                </div>

                {status === 'success' && (
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>Thank you! Your message has been sent. I&apos;ll get back to you soon.</p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>
                      Sorry, something went wrong while sending your message. Please email me directly at{' '}
                      <a href={`mailto:${profile.email}`} className="underline font-medium">
                        {profile.email}
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full sm:w-auto btn-primary text-sm sm:text-[15px] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send size={17} />
                  {status === 'submitting' ? 'Sending...' : 'Send a Message'}
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
