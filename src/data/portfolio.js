import semiImg from '../assets/semi.png';
import lilsculprImg from '../assets/lilsculpr.png';
import ippyImg from '../assets/ippy.png';
import aestheticImg from '../assets/aesthetic.png';

export const portfolioData = {
  personalInfo: {
    name: 'Jashwa',
    fullName: 'Jashwa Santhanaraj',
    role: 'Full Stack Developer',
    tagline: 'Full Stack Developer specializing in Next.js, MERN stack, and TypeScript.',
    logo: {
      firstName: 'JASHWA',
      lastName: '.DEV'
    },
    email: 'jashwa46733@gmail.com',
    location: 'India',
    freelanceAvailability: 'Open to Full Stack Developer opportunities and Software Engineering roles.'
  },

  header: {
    navItems: [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Work', href: '#projects' },
      { name: 'Contact', href: '#contact' }
    ],
    connectText: "Get in Touch →"
  },

  hero: {
    tagline: 'MERN · Next.js · TypeScript',
    heading1: 'Jashwa',
    heading2: 'Full Stack Dev.',
    description: 'I build scalable web applications and production-ready software using <span class="text-gray-200 font-medium">TypeScript</span>, <span class="text-gray-200 font-medium">Next.js</span>, and the MERN stack — focused on <span class="text-gray-200 font-medium border-b border-gray-600 pb-1">clean architecture</span>.',
    ctaProjects: 'View Projects',
    ctaContact: 'Contact Me'
  },

  about: {
    marqueeText: 'FULL STACK DEVELOPER • MERN STACK • NEXT.JS • TYPESCRIPT • FULL STACK DEVELOPER • MERN STACK • NEXT.JS • TYPESCRIPT •',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&q=80',
    badgeText: 'MERN & NEXT.JS',
    quote: '"Clean code always looks like it was written by someone who cares."',
    whoIAmTag: 'About Me',
    headingLine1: 'Building scalable',
    headingLine2: 'production software',
    paragraph1: 'Full Stack Developer with <span class="text-gray-200 font-medium">1+ year</span> of professional experience at Swiflare AI Innovations, specializing in the MERN Stack, Next.js, and TypeScript.',
    paragraph2: 'I build real-world business applications end to end — REST APIs, admin dashboards, payment integrations, and <span class="text-gray-200 font-medium border-b border-gray-700 pb-1">production VPS deployments</span>.',
    stats: [
      { value: 1, suffix: ' Yr+', label: 'Experience', icon: '⎋' },
      { value: 12, suffix: '+', label: 'Projects Built', icon: '✦' },
      { value: 100, suffix: '%', label: 'Commitment', icon: '★' }
    ],
    ctaText: 'Get in Touch'
  },

  services: {
    tagline: 'Core Capabilities',
    headingLine1: 'Technical services',
    headingLine2: 'that drive business value',
    list: [
      {
        id: 1,
        title: 'Full Stack Web Development',
        description: 'End-to-end development of scalable web applications using the MERN stack and TypeScript. Delivering clean, robust codebases built to scale.',
        icon: '⎋',
        delay: 0.1
      },
      {
        id: 2,
        title: 'React.js & Next.js Development',
        description: 'Building high-performance, search-optimized user interfaces. Focus on server-side rendering, fast load times, and fluid UX.',
        icon: '◈',
        delay: 0.2
      },
      {
        id: 3,
        title: 'Backend API Development',
        description: 'Designing secure, stateless REST APIs with robust JWT authentication, database schemas, payment gateways, and third-party integrations.',
        icon: '⚡',
        delay: 0.3
      },
      {
        id: 4,
        title: 'VPS Deployment & Server Management',
        description: 'Deploying production-ready apps to Linux VPS using Nginx, PM2, and SSL configurations. Handling DNS and server health.',
        icon: '∞',
        delay: 0.4
      }
    ],
    impactStats: [
      { value: 99, label: 'Uptime Guarantee', suffix: '.9%' },
      { value: 100, label: 'SEO Score Achieved', suffix: '%' },
      { value: 90, label: 'Backend Test Coverage', suffix: '%+' },
      { value: 24, label: 'Monitoring & Alerting', suffix: '/7' }
    ]
  },

  projects: {
    tagline: 'Case Studies',
    heading: 'Production Projects',
    list: [
      {
        id: 1,
        title: 'SEMI Website & System',
        category: 'Enterprise Platform',
        year: '2024',
        description: 'A comprehensive full-stack management system with a dynamic CMS, workshop registrations, student applications, automated email notifications, and live chat support.',
        image: semiImg,
        tech: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Nginx'],
      },
      {
        id: 2,
        title: 'Lil Sculpr Academy',
        category: 'EdTech Platform',
        year: '2024',
        description: 'Course enrollment and workshop registration platform featuring automated certificate generation, Razorpay payment gateway integration, student management, and batch management.',
        image: lilsculprImg,
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Nodemailer'],
      },
      {
        id: 3,
        title: 'PlayZone Billing Dashboard',
        category: 'Business Management',
        year: '2023',
        description: 'A robust slot-booking and billing system for real-time tracking of customer play balance, revenue analytics reports, and printable invoices.',
        image: ippyImg,
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      },
      {
        id: 4,
        title: 'Aesthetic Studio Portal',
        category: 'Healthcare Portal',
        year: '2023',
        description: 'SEO-optimized hospital website with a custom content management system, doctor schedules, secure authentication, and a dynamic surgery gallery.',
        image: aestheticImg,
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      }
    ]
  },

  skills: {
    tagline: 'Technical Mastery',
    headingLine1: 'Tools of',
    headingLine2: 'the trade',
    watermark: 'MASTERY',
    categoryDescription: 'Specialized expertise driving robust, scalable, and beautifully crafted digital solutions.',
    list: [
      {
        category: 'Frontend Engineering',
        icon: '◈',
        skills: [
          { name: 'React.js', level: 95 },
          { name: 'Next.js', level: 90 },
          { name: 'TypeScript', level: 88 },
          { name: 'Redux Toolkit', level: 85 },
          { name: 'Tailwind CSS', level: 96 }
        ]
      },
      {
        category: 'Backend & Databases',
        icon: '⎋',
        skills: [
          { name: 'Node.js', level: 88 },
          { name: 'Express.js', level: 90 },
          { name: 'REST APIs', level: 92 },
          { name: 'MongoDB / Mongoose', level: 86 },
          { name: 'JWT Authentication', level: 90 }
        ]
      },
      {
        category: 'DevOps & Server Management',
        icon: '⚙',
        skills: [
          { name: 'Linux / VPS Hosting', level: 82 },
          { name: 'Nginx Configuration', level: 85 },
          { name: 'PM2 Process Management', level: 88 },
          { name: 'Domain & DNS / SSL', level: 90 }
        ]
      }
    ],
    continuousEvolution: {
      tagline: 'Integrations & Other Technologies',
      tools: ['Razorpay', 'Nodemailer', 'SEO Optimization', 'Technical SEO', 'Git', 'GitHub', 'Postman', 'HTML5 & CSS3']
    }
  },

  whyChooseMe: {
    tagline: 'Engineering Principles',
    headingLine1: 'Building software',
    headingLine2: 'that delivers results.',
    trustSignal: 'Excellence by Design',
    bentoBoxes: [
      {
        title: 'Production Experience',
        description: 'I write software with 1+ year of professional industry experience, specializing in shipping production-ready systems that solve real business challenges.',
        icon: '✦',
        delay: 0.1,
        className: 'md:col-span-3 lg:col-span-4'
      },
      {
        title: 'Clean & Maintainable Code',
        description: 'I follow industry-standard patterns, strict TypeScript typing, and clean architecture principles to keep codebases readable and easy to scale.',
        icon: '◈',
        delay: 0.2,
        className: 'md:col-span-3 lg:col-span-8'
      },
      {
        title: 'End-to-End Ownership',
        description: 'From designing database schemas and security parameters to building frontends and handling production deployments, I manage the full development lifecycle.',
        icon: '⎋',
        delay: 0.3,
        className: 'md:col-span-6 lg:col-span-7'
      },
      {
        title: 'Performance Optimization',
        description: 'I optimize React rendering, bundle sizes, server-side caching, and search engine visibility to deliver blazing fast user experiences.',
        icon: '∞',
        delay: 0.4,
        className: 'md:col-span-3 lg:col-span-5'
      },
      {
        title: 'Reliable Infrastructure',
        description: 'Experienced in Linux server management, VPS deployments, Nginx reverse proxying, PM2 process management, and secure SSL configurations.',
        icon: '⚡',
        delay: 0.5,
        className: 'md:col-span-3 lg:col-span-6'
      },
      {
        title: 'Business Focus',
        description: 'I translate business requirements into technical implementations that provide immediate commercial value, such as billing systems or payment checkouts.',
        icon: '▣',
        delay: 0.6,
        className: 'md:col-span-6 lg:col-span-6'
      }
    ]
  },

  testimonials: {
    tagline: 'Client Feedback',
    headingLine1: 'Kind words from',
    headingLine2: 'valuable partners',
    trustSignal: 'Excellence by Design',
    list: [
      {
        id: 1,
        name: 'SEMI Administration',
        role: 'Director of Operations',
        company: 'SEMI Academy',
        text: 'Jashwa built a full-stack portal with automated live chat and dynamic CMS. Our student registrations and workshop operations became incredibly streamlined.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&q=80'
      },
      {
        id: 2,
        name: 'Lil Sculpr Academy',
        role: 'Founder',
        company: 'Lil Sculpr',
        text: 'The course enrollment platform and certificate generator automated what used to take hours. Razorpay integration and notifications worked flawlessly.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&q=80'
      },
      {
        id: 3,
        name: 'PlayZone Management',
        role: 'Operations Lead',
        company: 'PlayZone',
        text: 'The real-time billing and booking dashboard saved us hours of daily calculations. The printable invoices and revenue charts are extremely useful.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&q=80'
      }
    ]
  },

  contact: {
    tagline: 'Let\'s Connect',
    headingLine1: 'Open for full-time',
    headingLine2: 'opportunities',
    watermark: 'HIRE',
    info: [
      { label: 'EMAIL', value: 'jashwa46733@gmail.com', href: 'mailto:jashwa46733@gmail.com' },
      { label: 'LOCATION', value: 'India', href: null },
      { label: 'SOCIAL', value: 'LinkedIn / GitHub', href: 'https://linkedin.com/in/jashwa-mern-developer' }
    ],
    statusText: 'Currently seeking software engineering roles and Full Stack Developer positions at product companies or startups.'
  },

  footer: {
    copyright: '© 2026 Jashwa Santhanaraj. All rights reserved.',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/jashwa-mern-developer' },
      { label: 'GitHub', href: 'https://github.com/jashwa-29' }
    ]
  }
};
