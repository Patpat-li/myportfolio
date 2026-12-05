export interface Project {
  id: string
  title: string
  description: string
  details: string
  category: string
  technologies: string[]
  /** Optional screenshot URL or imported asset. A placeholder is shown when empty. */
  image?: string
  /** Add a real repository URL here when available. */
  github?: string
}

export interface SkillGroup {
  id: string
  title: string
  skills: string[]
}

export interface JourneyStep {
  title: string
  description: string
}

import profileImage from '../assets/images/MyProfPic.webp'

export { profileImage }

export const profile = {
  name: 'Cheron Patrick Lisondra',
  initials: 'CPL',
  degree: 'Bachelor of Science in Computer Science',
  email: 'cheronlisondra@gmail.com',
  github: 'https://github.com/Patpat-li',
  interests: ['Software Development', 'Data Analysis'],
  intro:
    "I'm a Computer Science enthusiast passionate about software development, data analysis, and creating practical digital solutions. I enjoy transforming ideas into functional applications through technology, creativity, and problem-solving.",
  about:
    "I'm Cheron Patrick Lisondra, a Computer Science enthusiast interested in software development, data analysis, and modern technologies. I enjoy building applications, solving technical problems, and developing digital solutions that make everyday processes more efficient.",
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming and Development',
    skills: ['Java', 'PHP', 'JavaScript', 'HTML', 'CSS', 'React', 'TypeScript'],
  },
  { id: 'database', title: 'Database Management', skills: ['MySQL', 'Database Management'] },
  {
    id: 'tools',
    title: 'Development Tools',
    skills: ['Apache NetBeans', 'Visual Studio Code', 'Git', 'GitHub', 'Laragon'],
  },
  {
    id: 'other',
    title: 'Other Skills',
    skills: [
      'Problem Solving',
      'Software Development',
      'Data Analysis',
      'UI Design',
      'Application Development',
    ],
  },
]

// Editable examples: replace descriptions, technologies, images and repository links with your real details.
export const projects: Project[] = [
  {
    id: 'student-records',
    title: 'Student Records Management System',
    description:
      'A web-based application designed to manage student information and records efficiently.',
    details:
      'Centralizes student information so records can be added, viewed, and updated from one web interface. Edit this text to describe your actual features and role.',
    category: 'Web',
    technologies: ['PHP', 'MySQL', 'Bootstrap'],
  },
  {
    id: 'blog-management',
    title: 'Blog Management System',
    description:
      'A Java-based blogging application that allows users to create, manage, and organize blog posts.',
    details:
      'Lets users create, manage, and organize blog posts, with data stored in a MySQL database. Edit this text to describe your actual features and role.',
    category: 'Java',
    technologies: ['Java', 'MySQL', 'Apache NetBeans'],
  },
  {
    id: 'attendance-tracking',
    title: 'Attendance Tracking System',
    description:
      'An application designed to organize attendance records and simplify attendance monitoring.',
    details:
      'Organizes attendance records to make monitoring simpler. Add the technologies and features you actually used in src/data/portfolioData.ts.',
    category: 'Application',
    technologies: [],
  },
]

export const journey: JourneyStep[] = [
  {
    title: 'Computer Science Education',
    description: 'Building a foundation in computing through a Bachelor of Science in Computer Science.',
  },
  {
    title: 'Programming and Software Development',
    description: 'Learning to write, structure, and debug software in languages such as Java, PHP, and JavaScript.',
  },
  {
    title: 'Academic and Personal Projects',
    description: 'Applying what I learn by building management systems and other practical applications.',
  },
  {
    title: 'Exploring New Technologies',
    description: 'Picking up modern tools like React and TypeScript to build better interfaces.',
  },
  {
    title: 'Continuous Learning and Improvement',
    description: 'Keeping skills current and improving the quality of every project I build.',
  },
]
