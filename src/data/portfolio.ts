// Shared types keep every component typed without duplicating content.

export type Accent = 'pink' | 'cyan' | 'violet' | 'lime'
export type PillSize = 'core' | 'mid' | 'light'
export type ProjectVariant = 'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'p6' | 'p7'
export type OrbitIconClass = 'html' | 'css' | 'js' | 'php' | 'sql' | 'py'
export type BuildIconName = 'campus' | 'mobile' | 'learning' | 'practice'
export type ProjectCategory = 'capstone' | 'web' | 'mobile' | 'practice'
export type ProjectFilterId = ProjectCategory | 'all'
export type TimelineIconName = 'current' | 'projects' | 'opportunities'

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
  /** Orbit radius as a percentage of the stage width. */
  radius: number
  /** Seconds per full revolution. */
  duration: number
  /** 1 for clockwise, -1 for counter-clockwise. */
  direction: OrbitDirection
  /** Starting angle in degrees. */
  phase: number
  /** Faint trail length in px. */
  trail: number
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
  mutedOnDark?: boolean
}

export interface FilterOption {
  id: ProjectFilterId
  label: string
}

export interface SkillPill {
  label: string
  size: PillSize
}

export interface Project {
  variant: ProjectVariant
  category: ProjectCategory
  badge?: string
  title: string
  description: string
  tags: string[]
  href?: string
}

export interface TimelineItem {
  icon: TimelineIconName
  accent: Accent
  title: string
  text: string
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
}

export interface PortfolioContent {
  navbar: NavbarContent
  hero: HeroContent
  build: {
    title: string
    lede: string
    items: BuildItem[]
  }
  technologies: {
    title: string
    lede: string
    pills: SkillPill[]
  }
  projects: {
    title: string
    lede: string
    filters: FilterOption[]
    items: Project[]
  }
  timeline: {
    title: string
    lede: string
    items: TimelineItem[]
  }
  stats: {
    title: string
    lede: string
  }
  resume: {
    visible: boolean
    label: string
    description: string
    viewLabel: string
    downloadLabel: string
  }
  contact: ContactContent
  footer: {
    text: string
  }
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
      coordinates: { label: 'COORD', value: '8.0631° N / 123.7472° E' },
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
        orbit: { radius: 35, duration: 44, direction: 1, phase: 0, trail: 22 },
      },
      {
        label: 'CSS',
        className: 'css',
        accent: 'violet',
        tooltip: 'CSS — visual systems',
        orbit: { radius: 38, duration: 52, direction: -1, phase: 60, trail: 18 },
      },
      {
        label: 'JS',
        className: 'js',
        accent: 'lime',
        tooltip: 'JavaScript — interactive behavior',
        orbit: { radius: 41, duration: 36, direction: 1, phase: 120, trail: 16 },
      },
      {
        label: 'PHP',
        className: 'php',
        accent: 'cyan',
        tooltip: 'PHP — server logic',
        orbit: { radius: 36, duration: 48, direction: -1, phase: 180, trail: 20 },
      },
      {
        label: 'SQL',
        className: 'sql',
        accent: 'violet',
        tooltip: 'SQL — data models',
        orbit: { radius: 39, duration: 40, direction: 1, phase: 240, trail: 18 },
      },
      {
        label: 'PY',
        className: 'py',
        accent: 'pink',
        tooltip: 'Python — scripting and automation',
        orbit: { radius: 37, duration: 56, direction: -1, phase: 300, trail: 24 },
      },
    ],
  },

  build: {
    title: 'What I build',
    lede: 'Four kinds of projects keep showing up in my work — from full systems to weekend practice builds.',
    items: [
      {
        className: 'b1',
        accent: 'pink',
        icon: 'campus',
        title: 'Campus systems',
        description:
          "Tournament management and instructor attendance tools built for real use at TCGC — role-based access, live data, and schedules that don't double-book.",
      },
      {
        className: 'b2',
        accent: 'violet',
        icon: 'mobile',
        title: 'Mobile apps',
        description:
          'Flutter apps wired up to Firebase, Supabase, and SQLite — where I learn how a real backend behaves outside the classroom.',
        mutedOnDark: true,
      },
      {
        className: 'b3',
        accent: 'lime',
        icon: 'learning',
        title: 'Learning tools',
        description:
          'Browser games and analyzers built around compiler and grammar concepts, made to explain themselves as you play.',
      },
      {
        className: 'b4',
        accent: 'cyan',
        icon: 'practice',
        title: 'Small practice builds',
        description:
          'API projects, CRUD apps, and single-file experiments — the fast, low-stakes builds I use to try out something new.',
      },
    ],
  },

  technologies: {
    title: 'Technologies I work with',
    lede: 'No percentages — just what I actually reach for, sized by how often I use it.',
    pills: [
      { label: 'HTML', size: 'core' },
      { label: 'CSS', size: 'core' },
      { label: 'JavaScript', size: 'core' },
      { label: 'Flutter', size: 'mid' },
      { label: 'Firebase', size: 'mid' },
      { label: 'SQL / SQLite', size: 'mid' },
      { label: 'PHP', size: 'mid' },
      { label: 'Git', size: 'mid' },
      { label: 'Python', size: 'light' },
      { label: 'Dart', size: 'light' },
      { label: 'Supabase', size: 'light' },
      { label: 'REST APIs', size: 'light' },
    ],
  },

  projects: {
    title: 'Projects',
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
        badge: 'Capstone project',
        title: 'TCGC Sport Hub',
        description:
          'A web-based sports tournament management and monitoring system built with Firebase and vanilla JavaScript. Handles registration, match scheduling with conflict detection, bracket generation, and live score tracking — plus a public viewer so teams can follow matches as they happen.',
        tags: ['Firebase', 'JavaScript', 'HTML/CSS'],
      },
      {
        variant: 'p2',
        category: 'web',
        title: 'Good Appearance App',
        description:
          'A modern single-page web application designed with a clean and user-friendly interface. Built to provide an organized and responsive experience, with interactive features powered by JavaScript and a structured layout using HTML and CSS.',
        tags: ['HTML', 'CSS', 'JavaScript'],
      },
      {
        variant: 'p3',
        category: 'mobile',
        title: 'Instructor Attendance Monitoring System',
        description:
          'A Flutter app for tracking instructor attendance, with role-based views, an attendance history log, and profile photo uploads.',
        tags: ['Flutter', 'Firebase', 'SQLite'],
      },
      {
        variant: 'p4',
        category: 'practice',
        title: 'Lexical Analyzer',
        description:
          'A coursework project that breaks source code into tokens — a first look at how a compiler reads code before it can run.',
        tags: ['Flutter', 'Compilers'],
      },
      {
        variant: 'p5',
        category: 'web',
        title: 'EduTracker',
        description:
          'An academic tracking tool for keeping coursework, grades, and deadlines in one place instead of scattered across notes.',
        tags: ['HTML', 'JavaScript'],
      },
      {
        variant: 'p7',
        category: 'web',
        badge: 'Live demo',
        title: 'Workout Log',
        description:
          'A React + TypeScript workout log with Firebase Auth and Firestore, offline sync, and an admin dashboard.',
        tags: ['React', 'TypeScript', 'Firebase Auth', 'Firestore', 'Offline sync'],
        href: 'https://react-backin.web.app',
      },
      {
        variant: 'p6',
        category: 'practice',
        title: 'Rick and Morty API Explorer',
        description:
          'A practice build for working with external data — pulling character info from the public Rick and Morty API and making it searchable.',
        tags: ['JavaScript', 'REST API'],
      },
    ],
  },

  timeline: {
    title: 'Path so far',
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
    title: 'By the numbers',
    lede: "A quick look at what I've built so far.",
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
  },

  footer: {
    text: '© 2026 Ace F. Dumandagan. All rights reserved.',
  },
}
