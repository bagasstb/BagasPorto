export interface ProfileInfo {
  name: string
  shortName: string
  email: string
  location: string
  linkedinUrl: string
  githubUrl: string
  resumeUrl: string
}

export interface ExperienceSection {
  title: string
  items: string[]
}

export interface ExperienceItem {
  title: string
  company: string
  location: string
  period: string
  sections?: ExperienceSection[]
  description?: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  grade: string
  logo: string
}

export interface CertificationItem {
  title: string
  issuer: string
  issued: string
  expires: string
  credentialId: string
  credentialUrl: string
  logo: string
}

export interface SkillCategory {
  title: string
  skills: string[]
}

export interface ProjectItem {
  title: string
  description: string
  logoUrl: string
  logoAlt: string
  technologies: string[]
  liveUrl: string
  date: string
}

export const profile: ProfileInfo = {
  name: 'Satrio Teleng Bagaskoro',
  shortName: 'Bagas',
  email: 'bagasstb@gmail.com',
  location: 'Bogor, Indonesia',
  linkedinUrl: 'https://www.linkedin.com/in/satrio-teleng-bagaskoro-077473126',
  githubUrl: 'https://github.com/bagasstb',
  resumeUrl: '/satrio-teleng-bagaskoro.pdf',
}

export const experiences: ExperienceItem[] = [
  {
    title: 'Senior iOS Engineer',
    company: 'TIX.ID',
    location: 'Jakarta, Indonesia',
    period: 'May 2026 - Present',
    description: [
      'Developed Native Ads support for ad placements across multiple app sections using dedicated ad-tagged cards.',
      'Integrated Cinépolis food ordering into the TIX Food feature.',
    ],
  },
  {
    title: 'iOS Engineer',
    company: 'TIX.ID',
    location: 'Jakarta, Indonesia',
    period: 'Nov 2022 - May 2026',
    sections: [
      {
        title: 'Feature',
        items: [
          'Create share feature including share movie, attractions, events, and movie rating. Share platform including to Instagram story, Instagram Feed, Facebook Story, Facebook Feed, Tiktok Story, X, download share content feature, and share with native iOS share sheet.',
          'Create in-house shortlink feature to replace Firebase Dynamic Link.',
          'Create TIX Fun feature collaborate with Tiket.com.',
          'Create TIX Food feature collaborate with XXI Cafe.',
          'Event Ticketing on mobile app.',
          'New Payment Gateway integrate from DANA PG API. The feature including connect with e-wallet (Gopay, Shopee Pay, DANA, OVO), QRIS, and Virtual Account.',
          'Integrate MoEngage.',
          'Implement Firebase Remote Config.',
        ],
      },
      {
        title: 'Improvement',
        items: [
          'Migrate from old project folder to Buildable Folder to solve conflict in .pbxproj file.',
          'Implement Swift Package Manager to modularize the project and eliminate dependency.',
          'Create and initiate Github template.',
        ],
      },
      {
        title: 'Day to day',
        items: [
          'Do sprint task from Jira and submit PR to Github.',
          'Writing unit test using Swift Test.',
          'Review PR from iOS squad team and help to review another squad PR if needed. Also deliver the app into QA with Firebase distribution, help iOS lead to prepare app distribution to App Store Connect.',
        ],
      },
    ],
  },
  {
    title: 'Lead iOS Engineer / iOS Engineer',
    company: 'Sekolah.mu',
    location: 'Jakarta, Indonesia',
    period: 'Jun 2021 - Nov 2022',
    sections: [
      {
        title: 'Lead iOS Engineer',
        items: [
          'Manage list of OKR targets for 2022 every quarter',
          'Work closely with the product team to manage the design system',
          'Work closely with the technical writer team to manage app documentation',
          'Help iOS team manage MVP feature and app improvement',
        ],
      },
      {
        title: 'iOS Engineer',
        items: [
          'Develop and implement Karier.mu iOS App from scratch',
          'Create iOS project architecture such as resource management, reusable component, localization string, data model, and networking based on the module',
          'Build an app with VIPER Design Pattern',
          'Setup environment and app distribution to QA with Testflight and Firebase App Distribution',
          'Write Unit Test, Core Data example to implement later after MVP release',
          'Conduct an interview with the candidate',
        ],
      },
    ],
  },
  {
    title: 'iOS Engineer',
    company: 'Inspigo',
    location: 'Jakarta, Indonesia',
    period: 'Jun 2019 - Jun 2021',
    description: [
      'Developed and implemented Inspigo iOS application based on client requirements',
      'Write code with Swift programming language and XIB as the application interface',
      'Manage iOS frameworks such as Alamofire, Kingfisher, etc with Cocoapods',
      'Commit and push code to GitHub',
      'Released application to Testflight and Appstore',
    ],
  },
  {
    title: 'iOS Engineer',
    company: 'TALARIAX PTE LTD',
    location: 'Jakarta, Indonesia',
    period: 'Oct 2017 - Jan 2019',
    description: [
      'Design, create and develop the ChrgeOn iOS app from scratch using Google Maps',
      'Tested and refined app',
      'Released app to Beta and Production environment',
    ],
  },
  {
    title: 'Software Developer Internship',
    company: 'Indonesian Institute of Science (LIPI)',
    location: 'Jakarta, Indonesia',
    period: 'Feb 2017 - Jul 2017',
    description: [
      'Improved Sistem Informasi Pengadaan (SIPA) at LIPI',
      'Created approval workflow system for procurement processes',
      'Implemented PDF download and document printing features',
      'Developed complex form input functionality for data entry',
    ],
  },
]

export const freelanceProjects: ExperienceItem[] = [
  {
    title: 'iOS Engineer',
    company: 'Reka Cipta Digital',
    location: 'Jakarta, Indonesia',
    period: 'Aug 2021 - Jun 2022',
    description: [
      'Develop the Jalan Kita application from scratch until publish to Appstore',
      'Implement worker tracking feature with Google Maps polylines',
      'Using VIPER as a design pattern',
      'Link: https://apps.apple.com/id/app/jalan-kita-2-0/id1600748345',
    ],
  },
  {
    title: 'Android Engineer',
    company: 'Arjuna Media Nusantara',
    location: 'Jakarta, Indonesia',
    period: 'Aug 2017 - Aug 2018',
    description: [
      'Developed a native Android application for Olimpiade Mahasiswa Diploma IPB (D3 IPB University)',
      'Implemented score updates covering all sports categories competed in the event',
    ],
  },
]

export const educations: EducationItem[] = [
  {
    institution: 'BINUS University',
    degree: "Bachelor's degree, Information System",
    period: '2018 - 2020',
    grade: '3,59',
    logo: '/images/binus-logo.jpg',
  },
  {
    institution: 'IPB University',
    degree: 'Associate Degree (D3), Management Information Systems',
    period: '2014 - 2017',
    grade: '3,48',
    logo: '/images/ipb-logo.png',
  },
]

export const certifications: CertificationItem[] = [
  {
    title: 'Belajar Prinsip Pemrograman SOLID',
    issuer: 'Dicoding Academy',
    issued: 'Sep 2025',
    expires: 'Sep 2028',
    credentialId: 'RVZKGJ54OXD5',
    credentialUrl: 'https://www.dicoding.com/certificates/RVZKGJ54OXD5',
    logo: '/images/dicoding-logo.png',
  },
  {
    title: 'Belajar Membuat Aplikasi iOS untuk Pemula',
    issuer: 'Dicoding Academy',
    issued: 'Aug 2021',
    expires: 'Aug 2024',
    credentialId: 'ERZR4KYGWZYV',
    credentialUrl: 'https://www.dicoding.com/certificates/ERZR4KYGWZYV',
    logo: '/images/dicoding-logo.png',
  },
  {
    title: 'Memulai Pemrograman Dengan Swift',
    issuer: 'Dicoding Academy',
    issued: 'Aug 2021',
    expires: 'Aug 2024',
    credentialId: 'L4PQ38844PO1',
    credentialUrl: 'https://www.dicoding.com/certificates/L4PQ38844PO1',
    logo: '/images/dicoding-logo.png',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'iOS Development',
    skills: [
      'Swift',
      'SwiftUI',
      'UIKit',
      'Xcode',
      'Core Data',
      'XCTest',
      'Swift Testing',
      'UI Test',
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      'Foundation',
      'AVFoundation',
      'Core Animation',
      'In-App Purchase',
      'Google Maps API',
      'Snapkit',
      'Core Location',
      'Midtrans',
      'RxSwift',
    ],
  },
  {
    title: 'Tools & Technologies',
    skills: [
      'Git',
      'RESTful APIs',
      'Firebase',
      'TestFlight',
      'App Store Connect',
      'CocoaPods/SPM',
      'Jenkins',
      'Proxyman',
      'CircleCi',
    ],
  },
]

export const featuredProjects: ProjectItem[] = [
  {
    title: 'TIX.ID',
    description:
      'TIX.ID is an entertainment application that provides movie and event ticket booking services. It allows users to browse movies, check schedules, book tickets, and manage their bookings. The app also features a user-friendly interface, secure payment options, and personalized recommendations based on user preferences.',
    logoUrl: '/images/tixid-logo.webp',
    logoAlt: 'TIX.ID Logo',
    technologies: ['SwiftUI', 'Core Data', 'CloudKit', 'Combine', 'UserNotifications'],
    liveUrl: 'https://apps.apple.com/id/app/tix-id/id1362497752',
    date: '2024',
  },
  {
    title: 'Inspigo',
    description:
      'Inspigo is a learning application that provides audio content in the form of inspiring podcasts from professionals and experts in various fields. This content focuses on self-development and career, covering a variety of topics around relevant skills and knowledge. Inspigo aims to provide a flexible and easily accessible learning experience, allowing users to listen to podcasts anytime and anywhere.',
    logoUrl: '/images/inspigo-logo.png',
    logoAlt: 'Inspigo Logo',
    technologies: ['UIKit', 'XIB', 'In-app Purchase', 'Cocoapods', 'Core Data', 'AVKit'],
    liveUrl: 'https://apps.apple.com/id/app/inspigo-learning-experience/id1294193080',
    date: '2022',
  },
  {
    title: 'Jalan Kita 2.0',
    description:
      'Jalan Kita 2.0 is a public service application by the Ministry of Public Works and Housing (PUPR) that serves as a complaint and aspiration center for citizens. Users can report local infrastructure issues such as damaged roads, floods, collapsed bridges, or other disasters, connecting the public directly with the Ministry of PUPR for timely government response.',
    logoUrl: '/images/jalankita-logo.png',
    logoAlt: 'Jalan Kita Logo',
    technologies: ['UIKit', 'Google Maps', 'Google Maps Route', 'Midtrans', 'Alamofire'],
    liveUrl: 'https://apps.apple.com/id/app/jalan-kita-2-0/id1600748345',
    date: '2023',
  },
]
