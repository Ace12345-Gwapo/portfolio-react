// Shared types keep every component typed without duplicating content.

export type Accent = 'pink' | 'cyan' | 'violet' | 'lime'
export type PillSize = 'core' | 'mid' | 'light'
export type SkillCategory = 'frontend' | 'backend' | 'mobile' | 'tools'
export type ProjectVariant = 'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'p6' | 'p7'
export type OrbitIconClass = 'html' | 'css' | 'js' | 'php' | 'sql' | 'py'
export type BuildIconName = 'campus' | 'mobile' | 'learning' | 'practice'
export type ProjectCategory = 'capstone' | 'web' | 'mobile' | 'practice'
export type ProjectFilterId = ProjectCategory | 'all'
export type TimelineIconName = 'current' | 'projects' | 'opportunities'
export type SocialIconName = 'github' | 'facebook' | 'linkedin'

export interface NavLink {
  label: string
  href: string
  projectFilter?: ProjectFilterId
}

export interface NavbarContent {
  /** Rendered before the Projects dropdown. */
  primaryLinks: NavLink[]
  dropdownLabel: string
  dropdownLinks: NavLink[]
  /** Rendered after the Projects dropdown. */
  secondaryLinks: NavLink[]
  ctaLabel: string
}

export interface CallToAction {
  label: string
  href: string
}

export type OrbitDirection = 1 | -1

export interface OrbitConfig {
  /** Orbit lane: 1 is the inner lane, 2 is the outer lane. */
  lane: 1 | 2
  /** Orbit radius as a percentage of the hero card width. */
  radius: number
  /** Seconds per full revolution. */
  duration: number
  /** 1 for clockwise, -1 for counter-clockwise. */
  direction: OrbitDirection
  /** Starting angle in degrees. */
  phase: number
}

export interface OrbitIcon {
  label: string
  className: OrbitIconClass
  accent: Accent
  tooltip: string
  orbit: OrbitConfig
}

export interface HudReadout {
  label: string
  value: string
}

export interface PortraitLabels {
  alt: string
  openLabel: string
  viewerLabel: string
  closeLabel: string
}

export interface HeroHud {
  status: HudReadout
  node: HudReadout
  coordinates: HudReadout
  scan: HudReadout
  roleLabel: string
  roles: string[]
  orbitLabel: string
  portrait: PortraitLabels
}

export interface HeroContent {
  eyebrow: string
  headingStart: string
  glowWord: string
  headingEnd: string
  description: string
  primaryCta: CallToAction
  secondaryCta: CallToAction
  hud: HeroHud
  orbitIcons: OrbitIcon[]
}

export interface BuildItem {
  className: 'b1' | 'b2' | 'b3' | 'b4'
  accent: Accent
  icon: BuildIconName
  title: string
  description: string
  highlight: string
  mutedOnDark?: boolean
}

export interface FilterOption {
  id: ProjectFilterId
  label: string
}

export interface SkillPill {
  label: string
  size: PillSize
  category: SkillCategory
}

export interface TechGroup {
  id: SkillCategory
  label: string
  direction: 'left' | 'right'
  /** Seconds for one full marquee loop. */
  duration: number
}

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface Project {
  variant: ProjectVariant
  category: ProjectCategory
  accent: Accent
  featured?: boolean
  badge?: string
  title: string
  description: string
  tags: string[]
  image?: ProjectImage
  githubUrl?: string
  liveUrl?: string
  role?: string
  problem?: string
  solution?: string
  highlights?: string[]
  learned?: string
}

export interface TimelineItem {
  icon: TimelineIconName
  accent: Accent
  title: string
  text: string
}

export interface StatLabel {
  singular: string
  plural: string
}

export interface AboutFact {
  label: string
  value: string
}

export interface AboutContent {
  eyebrow: string
  title: string
  highlight: string
  lede: string
  paragraphs: string[]
  facts: AboutFact[]
}

export interface SocialLink {
  label: string
  href: string
  icon: SocialIconName
}

export interface ContactContent {
  availability: string
  statusHeading: string
  statusText: string
  heading: string
  text: string
  facebookUrl: string
  facebookLabel: string
  location: string
  /** Secondary profile links, rendered as round icon buttons. */
  socials: SocialLink[]
}

export interface FooterContent {
  brand: string
  text: string
  builtWith: string
  backToTopLabel: string
  navLinks: NavLink[]
  socials: SocialLink[]
}

export interface PortfolioContent {
  navbar: NavbarContent
  hero: HeroContent
  build: {
    eyebrow: string
    title: string
    highlight: string
    lede: string
    items: BuildItem[]
  }
  technologies: {
    eyebrow: string
    title: string
    highlight: string
    lede: string
    groups: TechGroup[]
    pills: SkillPill[]
  }
  projects: {
    eyebrow: string
    title: string
    highlight: string
    lede: string
    filters: FilterOption[]
    items: Project[]
  }
  about: AboutContent
  timeline: {
    eyebrow: string
    title: string
    highlight: string
    lede: string
    items: TimelineItem[]
  }
  stats: {
    eyebrow: string
    title: string
    highlight: string
    lede: string
    labels: {
      build: StatLabel
      technologies: StatLabel
      projects: StatLabel
      liveLinks: StatLabel
    }
  }
  resume: {
    visible: boolean
    label: string
    description: string
    viewLabel: string
    downloadLabel: string
  }
  contact: ContactContent
  footer: FooterContent
}

// All visible copy and links live here; components only render this data.
export const portfolio: PortfolioContent = {
  navbar: {
    primaryLinks: [
      { label: 'Home', href: '#home' },
      { label: 'What I Build', href: '#build' },
      { label: 'Skills', href: '#skills' },
    ],
    dropdownLabel: 'Projects',
    dropdownLinks: [
      { label: 'Web Development', href: '#projects', projectFilter: 'web' },
      { label: 'Mobile Development', href: '#projects', projectFilter: 'mobile' },
      { label: 'All Projects', href: '#projects', projectFilter: 'all' },
    ],
    secondaryLinks: [{ label: 'Contact', href: '#contact' }],
    ctaLabel: 'Get in touch',
  },

  hero: {
    eyebrow: 'Available for internships',
    headingStart: "Hi, I'm Ace — I build ",
    glowWord: 'software',
    headingEnd: ' that solves campus-sized problems.',
    description:
      "I'm a Computer Science student at Tangub City Global College. Most of what I build starts as coursework or a capstone need — tournament systems, attendance trackers, small tools that make a real process less annoying — then turns into something I keep improving.",
    primaryCta: { label: 'See my projects', href: '#projects' },
    secondaryCta: { label: 'Open to opportunities', href: '#contact' },
    hud: {
      status: { label: 'STATUS', value: 'ONLINE' },
      node: { label: 'NODE', value: 'AFD-2026' },
      coordinates: { label: 'COORD', value: '8.06°N 123.75°E' },
      scan: { label: 'SCAN', value: 'ACTIVE' },
      roleLabel: 'ROLE',
      roles: [
        'BSCS Student',
        'Web Developer',
        'Mobile App Builder',
        'Capstone Systems Builder',
      ],
      orbitLabel: 'Technology orbit',
      portrait: {
        alt: 'Portrait of Ace F. Dumandagan',
        openLabel: 'View full-size portrait of Ace F. Dumandagan',
        viewerLabel: 'Full-size portrait of Ace F. Dumandagan',
        closeLabel: 'Close portrait',
      },
    },
    orbitIcons: [
      {
        label: 'HTML',
        className: 'html',
        accent: 'pink',
        tooltip: 'HTML — semantic structure',
        orbit: { lane: 1, radius: 36.5, duration: 46, direction: 1, phase: 0 },
      },
      {
        label: 'CSS',
        className: 'css',
        accent: 'violet',
        tooltip: 'CSS — visual systems',
        orbit: { lane: 1, radius: 36.5, duration: 46, direction: 1, phase: 120 },
      },
      {
        label: 'JS',
        className: 'js',
        accent: 'lime',
        tooltip: 'JavaScript — interactive behavior',
        orbit: { lane: 1, radius: 36.5, duration: 46, direction: 1, phase: 240 },
      },
      {
        label: 'PHP',
        className: 'php',
        accent: 'cyan',
        tooltip: 'PHP — server logic',
        orbit: { lane: 2, radius: 44, duration: 62, direction: -1, phase: 60 },
      },
      {
        label: 'SQL',
        className: 'sql',
        accent: 'violet',
        tooltip: 'SQL — data models',
        orbit: { lane: 2, radius: 44, duration: 62, direction: -1, phase: 180 },
      },
      {
        label: 'PY',
        className: 'py',
        accent: 'pink',
        tooltip: 'Python — scripting and automation',
        orbit: { lane: 2, radius: 44, duration: 62, direction: -1, phase: 300 },
      },
    ],
  },

  build: {
    eyebrow: '01 / Build',
    title: 'What I build',
    highlight: 'build',
    lede: 'Four kinds of projects keep showing up in my work — from full systems to weekend practice builds.',
    items: [
      {
        className: 'b1',
        accent: 'pink',
        icon: 'campus',
        title: 'Campus systems',
        description:
          "Tournament management and instructor attendance tools built for real use at TCGC — role-based access, live data, and schedules that don't double-book.",
        highlight: 'Role-based access · conflict-free scheduling',
      },
      {
        className: 'b2',
        accent: 'violet',
        icon: 'mobile',
        title: 'Mobile apps',
        description:
          'Flutter apps wired up to Firebase, Supabase, and SQLite — where I learn how a real backend behaves outside the classroom.',
        highlight: 'Flutter + Firebase · Supabase · SQLite',
        mutedOnDark: true,
      },
      {
        className: 'b3',
        accent: 'lime',
        icon: 'learning',
        title: 'Learning tools',
        description:
          'Browser games and analyzers built around compiler and grammar concepts, made to explain themselves as you play.',
        highlight: 'Compilers & grammars, explained visually',
      },
      {
        className: 'b4',
        accent: 'cyan',
        icon: 'practice',
        title: 'Small practice builds',
        description:
          'API projects, CRUD apps, and single-file experiments — the fast, low-stakes builds I use to try out something new.',
        highlight: 'APIs · CRUD · fast weekend experiments',
      },
    ],
  },

  technologies: {
    eyebrow: '02 / Skills',
    title: 'Technologies I work with',
    highlight: 'Technologies',
    lede: 'No percentages — just what I actually reach for, grouped by where I use it.',
    groups: [
      { id: 'frontend', label: 'Frontend', direction: 'left', duration: 38 },
      { id: 'backend', label: 'Backend & Data', direction: 'right', duration: 52 },
      { id: 'mobile', label: 'Mobile', direction: 'left', duration: 46 },
      { id: 'tools', label: 'Tools', direction: 'right', duration: 60 },
    ],
    pills: [
      { label: 'HTML', size: 'core', category: 'frontend' },
      { label: 'CSS', size: 'core', category: 'frontend' },
      { label: 'JavaScript', size: 'core', category: 'frontend' },
      { label: 'React', size: 'mid', category: 'frontend' },
      { label: 'TypeScript', size: 'mid', category: 'frontend' },
      { label: 'Flutter', size: 'mid', category: 'mobile' },
      { label: 'Firebase', size: 'mid', category: 'backend' },
      { label: 'SQL / SQLite', size: 'mid', category: 'backend' },
      { label: 'PHP', size: 'mid', category: 'backend' },
      { label: 'Git', size: 'mid', category: 'tools' },
      { label: 'Python', size: 'light', category: 'backend' },
      { label: 'Dart', size: 'light', category: 'mobile' },
      { label: 'Supabase', size: 'light', category: 'backend' },
      { label: 'REST APIs', size: 'light', category: 'backend' },
      { label: 'Vite', size: 'light', category: 'tools' },
      { label: 'GitHub', size: 'light', category: 'tools' },
    ],
  },

  projects: {
    eyebrow: '03 / Work',
    title: 'Projects',
    highlight: 'Projects',
    lede: 'A mix of capstone work, coursework, and things I built to figure out how something works.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'capstone', label: 'Capstone' },
      { id: 'web', label: 'Web' },
      { id: 'mobile', label: 'Mobile' },
      { id: 'practice', label: 'Practice' },
    ],
    items: [
      {
        variant: 'p1',
        category: 'capstone',
        accent: 'pink',
        featured: true,
        badge: 'Capstone project',
        title: 'TCGC Sport Hub',
        description:
          'A web-based sports tournament management and monitoring system built with Firebase and vanilla JavaScript. Handles registration, match scheduling with conflict detection, bracket generation, and live score tracking — plus a public viewer so teams can follow matches as they happen.',
        tags: ['Firebase', 'JavaScript', 'HTML/CSS'],
        role: 'Lead developer & capstone researcher',
        problem:
          'Tournament schedules, brackets, and scores were handled manually, which made conflicts hard to catch and results slow to share with teams.',
        solution:
          'Built a Firebase-backed system with role-based organizer tools, conflict-aware scheduling, and a public viewer for live match updates.',
        highlights: [
          'Registration and team management',
          'Conflict-aware scheduling and bracket generation',
          'Live scoring with a public match viewer',
        ],
        learned:
          'Designing for real campus operations means planning around slow connections, non-technical users, and match days that cannot pause for bugs.',
      },
      {
        variant: 'p2',
        category: 'web',
        accent: 'violet',
        title: 'Good Appearance App',
        description:
          'A modern single-page web application designed with a clean and user-friendly interface. Built to provide an organized and responsive experience, with interactive features powered by JavaScript and a structured layout using HTML and CSS.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        role: 'Frontend developer',
        problem:
          'The practice brief called for a polished single-page experience that stayed usable without a framework or backend.',
        solution:
          'Structured the page around reusable layout patterns, responsive CSS, and focused JavaScript interactions.',
        highlights: [
          'Responsive single-page layout',
          'Interactive JavaScript behavior',
          'Reusable HTML/CSS components',
        ],
        learned:
          'Small, deliberate interface choices matter more than adding features when the goal is a clean first impression.',
      },
      {
        variant: 'p3',
        category: 'mobile',
        accent: 'cyan',
        title: 'Instructor Attendance Monitoring System',
        description:
          'A Flutter app for tracking instructor attendance, with role-based views, an attendance history log, and profile photo uploads.',
        tags: ['Flutter', 'Firebase', 'SQLite'],
        role: 'Mobile developer',
        problem:
          'Attendance records were spread across paper and spreadsheets, making history difficult to review and roles difficult to separate.',
        solution:
          'Created a Flutter app with dedicated views for administrators and instructors, backed by Firebase and local SQLite support.',
        highlights: [
          'Role-based admin and instructor views',
          'Attendance history log',
          'Profile photo uploads',
        ],
        learned:
          'Mobile data flows have to tolerate interrupted connectivity and still feel immediate to the person using the app.',
      },
      {
        variant: 'p4',
        category: 'practice',
        accent: 'lime',
        title: 'Lexical Analyzer',
        description:
          'A coursework project that breaks source code into tokens — a first look at how a compiler reads code before it can run.',
        tags: ['Flutter', 'Compilers'],
        role: 'Student developer',
        problem:
          'Compiler theory was easier to understand when the tokenization step could be explored interactively instead of only on paper.',
        solution:
          'Built a small analyzer that accepts source input, classifies tokens, and shows the result in a readable interface.',
        highlights: ['Token classification', 'Interactive source input', 'Compiler fundamentals'],
        learned:
          'A visual tool makes abstract parsing rules much easier to explain and debug than a wall of console output.',
      },
      {
        variant: 'p5',
        category: 'web',
        accent: 'pink',
        title: 'EduTracker',
        description:
          'An academic tracking tool for keeping coursework, grades, and deadlines in one place instead of scattered across notes.',
        tags: ['HTML', 'JavaScript'],
        role: 'Frontend developer',
        problem:
          'Coursework, grades, and deadlines lived in separate notes, which made it easy to miss what needed attention next.',
        solution:
          'Built a simple tracking interface that keeps academic tasks and records in one organized view.',
        highlights: ['Coursework and deadline tracking', 'Single organized view', 'Lightweight browser build'],
        learned:
          'The most useful student tools are usually the ones that remove one specific friction point completely.',
      },
      {
        variant: 'p7',
        category: 'web',
        accent: 'violet',
        badge: 'Live demo',
        title: 'Workout Log',
        description:
          'A React + TypeScript workout log with Firebase Auth and Firestore, offline sync, and an admin dashboard.',
        tags: ['React', 'TypeScript', 'Firebase Auth', 'Firestore', 'Offline sync'],
        liveUrl: 'https://react-backin.web.app',
        role: 'Full-stack developer',
        problem:
          'I wanted a workout log that kept working when the connection dropped and still synced once it returned.',
        solution:
          'Built a typed React app on Firebase Auth and Firestore with offline persistence and an admin dashboard.',
        highlights: [
          'Firebase Authentication',
          'Firestore data with offline sync',
          'Admin dashboard for workout records',
        ],
        learned:
          'Offline-first behavior is an architecture decision, not a feature toggle — it changes how every write and screen is designed.',
      },
      {
        variant: 'p6',
        category: 'practice',
        accent: 'lime',
        title: 'Rick and Morty API Explorer',
        description:
          'A practice build for working with external data — pulling character info from the public Rick and Morty API and making it searchable.',
        tags: ['JavaScript', 'REST API'],
        role: 'Frontend developer',
        problem:
          'I wanted more practice handling external APIs, loading states, and searchable records in a browser app.',
        solution:
          'Built a searchable explorer that fetches character data from the public Rick and Morty API and renders the results.',
        highlights: ['External REST API integration', 'Searchable results', 'Loading and error states'],
        learned:
          'Public APIs are a fast way to practice the unglamorous parts of frontend work: loading states, empty states, and unexpected responses.',
      },
    ],
  },

  about: {
    eyebrow: '04 / About',
    title: 'A little about me',
    highlight: 'about',
    lede: 'The person behind the projects, in a little more context.',
    paragraphs: [
      "I'm Ace, a BS Computer Science student at Tangub City Global College. I learn best by building something useful, then finding out where it breaks.",
      'Most of my work starts with a campus process that could be less annoying — tournament schedules, attendance records, or a study tool. I enjoy turning those small problems into systems people can actually use.',
    ],
    facts: [
      { label: 'Location', value: 'Tangub City, Philippines' },
      { label: 'School', value: 'Tangub City Global College' },
      { label: 'Focus', value: 'Web & mobile systems' },
      { label: 'Availability', value: 'Open to internships & freelance' },
    ],
  },

  timeline: {
    eyebrow: '05 / Journey',
    title: 'Path so far',
    highlight: 'Path',
    lede: 'Where the work comes from, and what I am looking for next.',
    items: [
      {
        icon: 'current',
        accent: 'pink',
        title: 'Currently',
        text: 'BSCS student at Tangub City Global College.',
      },
      {
        icon: 'projects',
        accent: 'violet',
        title: 'Project work',
        text:
          'Capstone and coursework builds — tournament systems, attendance trackers, and small tools that make a process less annoying.',
      },
      {
        icon: 'opportunities',
        accent: 'cyan',
        title: 'Open to',
        text: 'Internships, freelance opportunities, and collaborations on interesting projects.',
      },
    ],
  },

  stats: {
    eyebrow: '06 / Snapshot',
    title: 'By the numbers',
    highlight: 'numbers',
    lede: "A quick look at what I've built so far.",
    labels: {
      build: { singular: 'Build focus area', plural: 'Build focus areas' },
      technologies: { singular: 'Technology', plural: 'Technologies' },
      projects: { singular: 'Project', plural: 'Projects' },
      liveLinks: { singular: 'Live link', plural: 'Live links' },
    },
  },

  resume: {
    visible: true,
    label: 'Resume PDF',
    description: 'Open my resume or save a copy.',
    viewLabel: 'View resume',
    downloadLabel: 'Download',
  },

  contact: {
    availability: 'Open to opportunities',
    statusHeading:
      'A BSCS student at TCGC, building my skills through projects and hands-on experience.',
    statusText:
      'Open to internships, freelance opportunities, and collaborations on interesting projects.',
    heading: "Let's talk about your project.",
    text: 'Message me on Facebook. I reply as soon as I can.',
    facebookUrl: 'https://www.facebook.com/ace.dumandagan.7',
    facebookLabel: 'Message me on Facebook',
    location: 'Tangub City, Philippines',
    socials: [
      {
        label: 'GitHub',
        href: 'https://github.com/Ace12345-Gwapo',
        icon: 'github',
      },
    ],
  },

  footer: {
    brand: 'Ace F. Dumandagan',
    text: '© 2026 Ace F. Dumandagan. All rights reserved.',
    builtWith: 'Built with React, TypeScript and Vite.',
    backToTopLabel: 'Back to top',
    navLinks: [
      { label: 'Home', href: '#home' },
      { label: 'What I Build', href: '#build' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
    socials: [
      {
        label: 'GitHub',
        href: 'https://github.com/Ace12345-Gwapo',
        icon: 'github',
      },
      {
        label: 'Facebook',
        href: 'https://www.facebook.com/ace.dumandagan.7',
        icon: 'facebook',
      },
    ],
  },
}
