import { useState } from 'react'
import { Award, Calendar, ExternalLink, FileCheck } from 'lucide-react'
import { certifications } from '../data/portfolio'
import Reveal from './Reveal'

const Certifications = () => {
    const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({})

    return (
        <section id="certifications" className="py-24 relative z-10 border-t border-white/5 bg-background/30 backdrop-blur-md">
            <div className="container-max section-padding">
                <div className="max-w-4xl mx-auto">
                    <Reveal className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            Licenses & Certifications
                        </h2>
                        <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                            Professional certifications and continuous learning achievements that demonstrate my commitment to staying current with industry best practices.
                        </p>
                    </Reveal>

                    <div className="space-y-8">
                        {certifications.map((cert, index) => (
                            <Reveal key={cert.credentialId} delay={index * 150}>
                                <div className="glass-card p-8 lg:p-10 hover:scale-[1.01] transition-transform duration-500">
                                    <div className="flex flex-col md:flex-row md:items-start mb-4">
                                        <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mr-6 mb-6 md:mb-0 flex-shrink-0 shadow-xl overflow-hidden p-1 border border-white/10">
                                            {failedLogos[cert.credentialId] ? (
                                                <Award className="w-8 h-8 text-primary-500" />
                                            ) : (
                                                <img
                                                    src={cert.logo}
                                                    alt={`${cert.issuer} logo`}
                                                    loading="lazy"
                                                    className="w-full h-full object-contain rounded-xl"
                                                    onError={() =>
                                                        setFailedLogos((prev) => ({ ...prev, [cert.credentialId]: true }))
                                                    }
                                                />
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-white mb-2">
                                                {cert.title}
                                            </h3>
                                            <div className="flex items-center text-primary-400 mb-4">
                                                <Award className="w-5 h-5 mr-2" />
                                                <span className="font-semibold tracking-wide">{cert.issuer}</span>
                                            </div>
                                            
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                                                <div className="flex items-center text-gray-400 text-sm bg-white/5 border border-white/5 px-3 py-2 rounded-lg">
                                                    <Calendar className="w-4 h-4 mr-2 text-primary-500" />
                                                    <span>Issued {cert.issued} · Expires {cert.expires}</span>
                                                </div>
                                                <div className="flex items-center text-gray-400 text-sm bg-white/5 border border-white/5 px-3 py-2 rounded-lg">
                                                    <FileCheck className="w-4 h-4 mr-2 text-primary-500" />
                                                    <span>ID: {cert.credentialId}</span>
                                                </div>
                                            </div>
                                            
                                            <a
                                                href={cert.credentialUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center px-5 py-2.5 border border-white/10 rounded-full text-white font-medium hover:border-primary-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-300 group"
                                            >
                                                <span>Show credential</span>
                                                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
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

export default Certifications
