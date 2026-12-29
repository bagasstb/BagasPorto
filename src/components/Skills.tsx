import type { ReactNode } from 'react'
import {
  SiSwift,
  SiXcode,
  SiApple,
  SiFirebase,
  SiGithub,
  SiCocoapods,
  SiAppstore,
  SiMapbox,
  SiApollographql,
  SiGooglemaps,
  SiJenkins,
  SiCircleci,
} from 'react-icons/si'
import { FaCheckCircle, FaSnapchatGhost, FaRegEye, FaStream, FaFan } from 'react-icons/fa'
import { GiSnake, GiAstronautHelmet } from 'react-icons/gi'
import { skillCategories } from '../data/portfolio'
import Reveal from './Reveal'

const skillIconMap: Record<string, ReactNode | undefined> = {
  CircleCi: <SiCircleci className="w-4 h-4 text-zinc-900 dark:text-white" />,
  Proxyman: <GiAstronautHelmet className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
  Swift: <SiSwift className="w-4 h-4 text-orange-500" />,
  SwiftUI: <SiSwift className="w-4 h-4 text-blue-500" />,
  UIKit: <SiApple className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />,
  Xcode: <SiXcode className="w-4 h-4 text-blue-500" />,
  'Core Data': <SiApple className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />,
  Foundation: <SiApple className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />,
  AVFoundation: <SiApple className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />,
  'Core Animation': <SiApple className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />,
  'Google Maps API': <SiGooglemaps className="w-4 h-4 text-green-600 dark:text-green-500" />,
  Snapkit: <FaSnapchatGhost className="w-4 h-4 text-amber-500 dark:text-yellow-400" />,
  'Core Location': <SiMapbox className="w-4 h-4 text-green-600 dark:text-green-500" />,
  Git: <SiGithub className="w-4 h-4 text-zinc-900 dark:text-white" />,
  'RESTful APIs': <SiApollographql className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
  Firebase: <SiFirebase className="w-4 h-4 text-amber-500" />,
  TestFlight: <FaFan className="w-4 h-4 text-blue-500 dark:text-blue-400" />,
  'App Store Connect': <SiAppstore className="w-4 h-4 text-blue-500" />,
  'CocoaPods/SPM': <SiCocoapods className="w-4 h-4 text-red-500" />,
  Jenkins: <SiJenkins className="w-4 h-4 text-red-600 dark:text-red-400" />,
  XCTest: <FaCheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  'Swift Testing': <FaCheckCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
  'In-App Purchase': <SiApple className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />,
  'UI Test': <FaRegEye className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
  RxSwift: <GiSnake className="w-4 h-4 text-rose-500 dark:text-rose-400" />,
  Midtrans: <FaStream className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
}

const Skills = () => {
  return (
    <section id="skills" className="section-padding scroll-mt-24">
      <div className="container-max">
        <Reveal className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] mb-3">
            Skills &amp; Technologies
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Core languages, Apple frameworks, and tooling I use daily.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-5">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 100}>
              <div className="bento-card h-full p-6 sm:p-7 flex flex-col gap-5">
                <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tracking-tight">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="pill-surface inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium text-zinc-800 dark:text-zinc-200 hover:border-primary-500/45 transition-colors"
                    >
                      {skillIconMap[skill] ?? null}
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
