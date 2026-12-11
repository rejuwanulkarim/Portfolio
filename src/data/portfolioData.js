export const developerProfile = {
  name: 'Md Rejuwanul Karim',
  role: 'Frontend & Fullstack Developer',
  tagline: 'React.js • React Native • Node.js • Real-Time Systems',
  location: 'Kolkata, West Bengal, India',
  resumeUrl: '/Md Rejuwanul Karim.pdf',
  profileImage: '/images/profile2.png',
  aboutImage: '/images/profile3.png',
  shortBio:
    'Frontend and Fullstack Developer focused on building modern, responsive, and maintainable web and mobile interfaces with React.js, React Native, JavaScript (ES6+), and TypeScript.',
  longBio: [
    'I specialize in architecting component-driven web applications and cross-platform mobile apps using React.js, Vite, React Native CLI, TanStack Query, and Zustand.',
    'Beyond frontend engineering, I build end-to-end systems integrating REST APIs, real-time MQTT messaging, Firebase Cloud Messaging, Node.js/Express microservices, MySQL/Redis databases, and Linux VPS deployments with Nginx and PM2.',
  ],
  highlights: [
    { label: 'Core Focus', value: 'React & RN' },
    { label: 'Production Apps', value: '4+ Systems' },
    { label: 'Deployment', value: 'Linux / Nginx' },
  ],
};

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Contact', path: '/contact' },
];

export const skillsList = [
  { name: 'React.js & Vite', level: 92, category: 'Frontend' },
  { name: 'React Native CLI', level: 88, category: 'Mobile' },
  { name: 'JavaScript (ES6+)', level: 90, category: 'Frontend' },
  { name: 'TypeScript', level: 84, category: 'Frontend' },
  { name: 'HTML5 & CSS3', level: 95, category: 'Frontend' },
  { name: 'NativeWind / Tailwind', level: 88, category: 'Frontend' },
  { name: 'TanStack Query & Zustand', level: 86, category: 'State & API' },
  { name: 'REST APIs & Axios', level: 90, category: 'State & API' },
  { name: 'MQTT & FCM', level: 82, category: 'State & API' },
  { name: 'Node.js & Express.js', level: 80, category: 'Backend & Ops' },
  { name: 'MySQL & Redis', level: 78, category: 'Backend & Ops' },
  { name: 'Linux, Nginx & PM2', level: 82, category: 'Backend & Ops' },
];

export const projectsList = [
  {
    slug: 'oms-student-app',
    title: 'OMS Student Application',
    category: 'Mobile & Web',
    summary:
      'Cross-platform student management application built with React Native CLI, TypeScript, and feature-based architecture.',
    description:
      'A responsive cross-platform student portal designed for Android and web, featuring attendance tracking, academic records, authentication, and offline-friendly local session persistence.',
    tech: ['React Native', 'TypeScript', 'NativeWind', 'TanStack Query', 'Zustand', 'Axios', 'React Navigation'],
    highlights: [
      'Built reusable UI components and a scalable feature-based directory structure.',
      'Integrated REST APIs and managed server-state caching with TanStack Query.',
      'Implemented lightweight global session state with Zustand and React Navigation.',
    ],
  },
  {
    slug: 'oms-staff-app',
    title: 'OMS Staff Application',
    category: 'Mobile & Web',
    summary:
      'Staff operations and academic workflow app with reusable screens, role-based navigation, and cached API workflows.',
    description:
      'Designed for faculty and administrative staff to manage daily operational tasks, schedules, and student workflows across mobile viewports with consistent responsive layouts.',
    tech: ['React Native', 'TypeScript', 'NativeWind', 'React Navigation', 'TanStack Query'],
    highlights: [
      'Developed modular screen templates and shared form/card primitives.',
      'Implemented optimistic UI updates and query-cache invalidation strategies.',
      'Streamlined authenticated workflows with clean navigation guards.',
    ],
  },
  {
    slug: 'oms-realtime-messaging',
    title: 'OMS Real-Time Messaging System',
    category: 'Real-Time Systems',
    summary:
      'Low-latency real-time chat and topic subscription engine powered by MQTT, Node.js, and Express.js.',
    description:
      'End-to-end messaging architecture bridging React Native clients with a Node.js/Express backend over MQTT for instant delivery, topic routing, and presence updates.',
    tech: ['React Native', 'TypeScript', 'MQTT', 'Node.js', 'Express.js'],
    highlights: [
      'Managed MQTT connection lifecycle, auto-reconnect logic, and topic subscriptions.',
      'Synchronized message streams with authenticated user sessions and REST APIs.',
      'Optimized payload serialization for low-bandwidth mobile connections.',
    ],
  },
  {
    slug: 'fcm-push-notifications',
    title: 'Push Notification Pipeline',
    category: 'Backend & Cloud',
    summary:
      'Multi-state push notification delivery pipeline using Firebase Cloud Messaging and Firebase Admin SDK.',
    description:
      'Reliable notification service enabling targeted alerts, device token lifecycle management, and deep-link navigation across foreground, background, and killed app states.',
    tech: ['React Native Firebase', 'FCM', 'Firebase Admin SDK', 'Node.js', 'Express.js'],
    highlights: [
      'Implemented automated device-token registration and refresh synchronization.',
      'Built backend dispatch endpoints with Firebase Admin SDK.',
      'Handled foreground, background, and tap-interaction routing workflows.',
    ],
  },
];

export const experienceTimeline = [
  {
    period: 'Frontend & Cross-Platform Development',
    role: 'React.js & React Native Developer',
    organization: 'OMS Ecosystem Projects',
    points: [
      'Engineered reusable React and React Native UI component libraries with TypeScript and NativeWind.',
      'Standardized server-state management using TanStack Query, Axios interceptors, and Zustand.',
      'Delivered responsive layouts compatible across Android devices and modern web browsers.',
    ],
  },
  {
    period: 'Backend, Real-Time & DevOps',
    role: 'Fullstack & Deployment Engineer',
    organization: 'Node.js & Linux Infrastructure',
    points: [
      'Built RESTful APIs and real-time MQTT brokers with Node.js, Express.js, MySQL, and Redis.',
      'Configured production Linux servers with Nginx reverse proxies, PM2 process managers, and GitHub Actions CI/CD.',
    ],
  },
];
