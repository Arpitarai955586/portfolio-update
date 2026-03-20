import ExpressJs from '@/components/technologies/ExpressJs';
import Html from '@/components/technologies/Html';
import JavaScript from '@/components/technologies/JavaScript';
import JQuery from '@/components/technologies/JQuery';
import MongoDB from '@/components/technologies/MongoDB';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PHP from '@/components/technologies/PHP';
import ReactIcon from '@/components/technologies/ReactIcon';
import TailwindCss from '@/components/technologies/TailwindCss';
import TanStackQuery from '@/components/technologies/TanStackQuery';
import TypeScript from '@/components/technologies/TypeScript';
import WordPress from '@/components/technologies/WordPress';

export interface Technology {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export interface Experience {
  company: string;
  position: string;
  location: string;
  image: string;
  description: string[];
  startDate: string;
  endDate: string;
  website?: string;
  x?: string;
  linkedin?: string;
  github?: string;
  technologies: Technology[];
  isCurrent: boolean;
  isBlur?: boolean;
}

export const experiences: Experience[] = [
  {
    isCurrent: true,
    company: 'RytClick',
    position: 'Frontend Engineer',
    location: 'Noida (On-site)',
    image: '/company/rytclick.png',
    description: [
      'Architected a high-performance CRM infrastructure using Next.js and React Query, focusing on real-time data synchronization and complex state management.',
      'Implemented advanced data-fetching strategies with TanStack Query to handle large-scale MongoDB datasets, ensuring sub-second UI responsiveness.',
      'Developed modular, reusable UI systems designed to support dynamic, data-driven promotional campaign builders.',
      'Optimized frontend performance and Core Web Vitals, establishing the foundation for a scalable, enterprise-grade SaaS platform.',
    ],
    startDate: 'November 2025',
    endDate: 'Present',
    technologies: [
      { name: 'Next.js', href: 'https://nextjs.org/', icon: <NextJs /> },
      { name: 'TypeScript', href: 'https://typescriptlang.org/', icon: <TypeScript /> },
      { name: 'MongoDB', href: 'https://www.mongodb.com/', icon: <MongoDB /> },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com/', icon: <TailwindCss /> },
    ],
    linkedin: 'https://www.linkedin.com/company/rytclick/posts/?feedView=all',
  
  },
  {
    isCurrent: false,
    company: 'QSpider',
    position: 'MERN Fullstack Developer',
    location: 'Noida',
    image: '/company/download.png',
    description: [
      'Engineered high-performance, scalable web applications using MongoDB, Express.js, React.js, and Node.js, ensuring fast load times and seamless user experience.',
      'Designed and implemented robust RESTful APIs and optimized MongoDB schemas to efficiently handle dynamic data and real-time application needs.',
      'Built responsive and interactive user interfaces using React.js, following modern UI/UX principles to enhance user engagement and retention.',
      'Delivered end-to-end full stack solutions, managing the complete development lifecycle from frontend design to backend development and deployment.'
    ],
    startDate: 'August 2024',
    endDate: 'July 2025',
    technologies: [
      { name: 'Node.js', href: 'https://nodejs.org/', icon: <NodeJs /> },
      { name: 'Express.js', href: 'https://expressjs.com/', icon: <ExpressJs /> },
      { name: 'MongoDB', href: 'https://www.mongodb.com/', icon: <MongoDB /> },
      { name: 'React', href: 'https://react.dev/', icon: <ReactIcon /> },
    ],
    website: '#',
    linkedin: 'https://www.linkedin.com/in/arpita-rai-5b228a24a/',
    x: '#',
    github: 'https://github.com/Arpitarai955586',
  },
];
