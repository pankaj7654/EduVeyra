import { SiteContent } from '../types';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  header: {
    brandPrefix: 'Edu',
    brandHighlight: 'Veyra',
    tagline: 'Learn. Build. Prepare. Succeed.',
    navProjects: 'Academic Projects',
    navInterview: 'Interview Prep',
    navCsNotes: 'CS Notes',
    navJobs: 'Job Vacancies',
    navAbout: 'About Us',
    navSupport: '24x7 Support',
    loginButtonText: 'Login',
    registerButtonText: 'Register Free',
  },
  home: {
    heroBadge: 'Academic Projects • CS Notes • Interviews • Jobs',
    heroHeadline: 'Learn. Build. Prepare.',
    heroHighlight: 'Succeed.',
    heroSubtext:
      'Complete final-year projects with full source code & viva guides, high-yield Computer Science study notes, curated HR & technical interviews, and verified campus placements—all in one platform.',
    primaryCtaText: 'Explore Projects',
    secondaryCtaText: 'Browse CS Notes',
    tertiaryCtaText: 'Interview Prep',
    checklist: ['Full Source & SQL', 'Core CS Notes', 'Viva Defense Q&A'],
    quickAccessTitle: 'Student Quick Access',
    quickAccessBadge: '2026 Academic Suite',
    stats: [
      { value: '1,250+', label: 'Academic Projects' },
      { value: '320+', label: 'CS Notes Pages' },
      { value: '45,000+', label: 'Students Guided' },
      { value: '98.4%', label: 'Viva Success Rate' },
    ],
    featuredNotesEyebrow: 'Core Computer Science Library',
    featuredNotesHeading: 'Top Revision CS Notes',
    featuredProjectsEyebrow: 'Verified Source Code & Viva Ready',
    featuredProjectsHeading: 'Trending Academic Projects',
  },
  about: {
    badge: 'About EduVeyra',
    headline: 'Empowering Engineering & CS Students from First Semester to Final Offer',
    subtitle:
      'EduVeyra unites production-grade academic projects, high-yield Computer Science study notes, structured interview preparation, and curated tech & PSU job vacancies into one student-first ecosystem.',
    missionTitle: 'Our Mission',
    missionText:
      'To eliminate guesswork for B.Tech, MCA, and BCA students by providing thoroughly tested academic project architectures, crystal-clear core CS revision material, and real-world placement resources.',
    visionTitle: 'Our Vision',
    visionText:
      'To become India’s most trusted academic engineering companion where every student builds meaningful software, defends their viva with confidence, and secures high-growth technical careers.',
    storyTitle: 'Why Students & Mentors Trust EduVeyra',
    storyText:
      'Founded by software engineers and university faculty mentors, EduVeyra was built to solve a recurring challenge across campuses: outdated project repositories, scattered study notes, and opaque interview expectations. Every asset on our platform—from downloadable ZIP bundles and SQL schemas to CS revision sheets and placement prep kits—is actively curated and updated by our academic administration team.',
    stats: [
      { value: '45,000+', label: 'Active College Students' },
      { value: '1,250+', label: 'Verified Project Builds' },
      { value: '320+', label: 'CS Revision Pages' },
      { value: '850+', label: 'Hiring Partner Roles' },
    ],
    pillarsHeading: 'Four Pillars of the EduVeyra Platform',
    pillars: [
      {
        title: 'Production-Ready Academic Projects',
        description:
          'Every minor, major, and final-year project includes verified source code, normalized database schemas, step-by-step setup documentation, ZIP downloads, and viva defense guides.',
      },
      {
        title: 'Structured Core CS Notes',
        description:
          'Concise, exam-ready Computer Science revision handbooks covering DSA, DBMS, Operating Systems, Computer Networks, OOPs, System Design, Software Engineering, and TOC.',
      },
      {
        title: 'Interview & Viva Mastery',
        description:
          'Real HR behavioral frameworks and frequently asked technical questions with strategy tips tagged by top product and service-based companies.',
      },
      {
        title: 'Private IT & PSU Careers',
        description:
          'Direct fresher job discovery, application tracking, and downloadable vacancy prep ZIP kits for software companies and government PSUs.',
      },
    ],
    ctaBadge: '100% Student-First Academic Guarantee',
    ctaHeadline: 'Ready to level up your semester projects & placements?',
    ctaSubtext:
      'Explore verified source code bundles, download core CS revision notes, or connect with our 24x7 mentor desk.',
  },
  pages: {
    projectsBadge: 'Verified Source Code & Viva Ready',
    projectsTitle: 'Academic Project Marketplace',
    projectsSubtitle:
      'Browse minor, major, and final-year projects complete with source code ZIPs, database files, setup guides, and viva defense questions.',
    csNotesBadge: 'Computer Science Core Library',
    csNotesTitle: 'CS Notes & Semester Revision Guides',
    csNotesSubtitle:
      'Structured, exam-focused and placement-ready Computer Science study notes covering DSA, DBMS, Operating Systems, Computer Networks, OOPs, System Design, Software Engineering, and TOC.',
    interviewBadge: 'Campus & SDE Interview Mastery',
    interviewTitle: 'HR & Technical Interview Preparation',
    interviewSubtitle:
      'Winning behavioral templates, deep technical questions from top recruiters, and structured explanations.',
    jobsBadge: 'Jobs • Internships • Contract Roles',
    jobsTitle: 'Job Vacancies, Internships & Contract Openings',
    jobsSubtitle:
      'Verified Private IT, Government PSU, Private & Government Internships, and Contract Basis roles—with PDF job notifications, short notice previews, prep ZIPs, and direct apply links.',
    supportBadge: '24x7 Student Helpdesk',
    supportTitle: 'Technical & Academic Support Center',
    supportSubtitle:
      'Stuck importing a SQL database, configuring your project environment, or need clarification on CS Notes? Our support engineers reply within 2 hours.',
    supportEmail: 'support@eduveyra.com',
    supportPhone: '+91 98765 43210',
    supportHours: 'Mon – Sun, 9:00 AM – 11:00 PM IST',
    mentorSessionTitle: '1-on-1 Live Setup Session',
    mentorSessionDescription:
      'Schedule a 30-minute screen-share session with an EduVeyra mentor to configure your local project and walk through viva defense questions.',
  },
  csNotesPage: {
    badge: 'Computer Science & Developer Notes Library',
    title: 'CS Notes, Framework Guides & Exam Revision Handbooks',
    subtitle:
      'Structured study notes across Core CS, Placement Preparation, University Exams, Python, Django, Flask, Fast API, React, Databases, and Digital Electronics—with instant free guides and premium deep-dive bundles.',
    stat1Label: 'Curated Study Guides',
    stat2Value: 'Free & Pro',
    stat2Label: 'Read & Download',
    searchPlaceholder:
      'Search CS Notes by topic, framework, or tag (e.g. Python, Django, Fast API, React, Normalization, DED)...',
    freeBadgeText: 'FREE',
    paidBadgeText: 'PREMIUM',
    readFreeBtnText: 'Read Free',
    unlockPaidBtnText: 'Unlock & Read',
    downloadBtnText: 'Download',
    emptyTitle: 'No matching CS Notes found',
    emptySubtitle: 'Try clearing your search keyword or switching to another subject tab.',
    tabs: [
      {
        id: 'All',
        label: 'All',
        description:
          'Browse every published free and premium study guide across Core Computer Science, Web Frameworks, Databases, and Digital Electronics.',
      },
      {
        id: 'Core CS',
        label: 'Core CS',
        description:
          'Foundational Computer Science notes built for B.Tech, MCA, BCA core courses and GATE preparation.',
      },
      {
        id: 'Placement Preparation',
        label: 'Placement Preparation',
        description:
          'Interview-focused coding patterns, system design blueprints, OOPs, and full-stack revision guides for campus & SDE placements.',
      },
      {
        id: 'University Exam',
        label: 'University Exam',
        description:
          'Semester-oriented concise notes, derivations, diagrams, and high-scoring viva/exam tips.',
      },
      {
        id: 'Python',
        label: 'Python',
        description:
          'Core Python syntax, generators, decorators, OOP, async I/O, and standard library notes for coding rounds and backend engineering.',
      },
      {
        id: 'Django',
        label: 'Django',
        description:
          'Django MVT architecture, ORM queries, Django REST Framework (DRF), authentication, middleware, and production deployment.',
      },
      {
        id: 'Flask',
        label: 'Flask',
        description:
          'Lightweight Python web development with Flask blueprints, Jinja2 templates, SQLAlchemy ORM, and JWT REST APIs.',
      },
      {
        id: 'Fast API',
        label: 'Fast API',
        description:
          'High-performance async Python APIs with Pydantic v2 validation, dependency injection, OAuth2, and OpenAPI docs.',
      },
      {
        id: 'Data Structure',
        label: 'Data Structure',
        description:
          'Arrays, Linked Lists, Trees, Graphs, Heaps, Tries, Dynamic Programming, and Big-O complexity cheatsheets.',
      },
      {
        id: 'React',
        label: 'React',
        description:
          'Modern React hooks, component architecture, state management, Context API, performance optimization, and TypeScript patterns.',
      },
      {
        id: 'Web Technology',
        label: 'Web Technology',
        description:
          'HTML5 semantics, CSS3 Flexbox/Grid, JavaScript ES6+, DOM, Fetch/AJAX, CORS, REST, and browser security essentials.',
      },
      {
        id: 'DBMS & SQL',
        label: 'DBMS & SQL',
        description:
          'ER diagrams, 1NF–BCNF normalization, ACID transactions, concurrency control, B+ Tree indexing, and SQL window functions.',
      },
      {
        id: 'SQLite',
        label: 'SQLite',
        description:
          'Embedded relational database design with SQLite, WAL journaling, pragmas, indexes, and Python/mobile integration.',
      },
      {
        id: 'MongoDB',
        label: 'MongoDB',
        description:
          'Document modeling, CRUD operations, aggregation pipelines, indexing, sharding, and Mongoose schema best practices.',
      },
      {
        id: 'Operating System',
        label: 'Operating System',
        description:
          'Processes vs threads, CPU scheduling, semaphores & mutexes, Banker’s deadlock avoidance, paging, and virtual memory.',
      },
      {
        id: 'Computer Networks',
        label: 'Computer Networks',
        description:
          '7-layer OSI model, TCP/IP, 3-way handshake, congestion control, IPv4 CIDR subnetting, DNS, HTTP/HTTPS, and TLS.',
      },
      {
        id: 'Object Oriented',
        label: 'Object Oriented',
        description:
          'Four pillars of OOP, polymorphism, abstract classes vs interfaces, SOLID principles, and GoF design patterns.',
      },
      {
        id: 'System Design',
        label: 'System Design',
        description:
          'Load balancing, CDN, Redis caching, database replication & sharding, CAP theorem, message queues, and real-world HLD.',
      },
      {
        id: 'Software Engineering',
        label: 'Software Engineering',
        description:
          'SDLC models, Agile Scrum, UML diagrams, cohesion & coupling, COCOMO estimation, and software testing strategies.',
      },
      {
        id: 'Compiler Design & TOC',
        label: 'Compiler Design & TOC',
        description:
          'Chomsky hierarchy, DFA/NFA, Pumping Lemma, CFG, PDA, Turing Machines, and lexical/syntax LL(1)/LR compiler phases.',
      },
      {
        id: 'Digital Electronic Design & DED',
        label: 'Digital Electronic Design & DED',
        description:
          'Boolean algebra, K-Maps, combinational circuits (MUX/Adder), sequential flip-flops, counters, FSMs, and logic families.',
      },
    ],
  },
  footer: {
    description:
      'Learn. Build. Prepare. Succeed. The all-in-one academic project marketplace, Computer Science study notes library, interview preparation hub, and placement portal for college students.',
    copyrightText: 'EduVeyra. All rights reserved.',
    bottomNote: 'Built for Engineering, MCA & BCA Students Nationwide.',
  },
  policies: {
    privacyTitle: 'Privacy Policy',
    privacyBody:
      'EduVeyra collects only the academic profile details you submit during registration (name, email, college, branch, and graduation year) to deliver purchased project packages, track saved CS Notes, and process job applications. We never sell student contact details to third parties.',
    termsTitle: 'Terms & Conditions',
    termsBody:
      'All source code, SQL schemas, documentation, and CS Notes downloaded from EduVeyra are licensed for personal learning, academic project submission, and viva preparation. Commercial redistribution or reselling of EduVeyra project bundles is prohibited.',
    refundTitle: 'Refund Policy',
    refundBody:
      'If a downloaded premium project fails to run on the documented environment and our technical support team cannot resolve the setup issue within 48 hours of raising a ticket, you are eligible for a 100% refund to your original payment method.',
  },
};
