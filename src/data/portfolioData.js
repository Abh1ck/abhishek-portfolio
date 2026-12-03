export const profile = {
  name: 'Abhishek Kumar',
  role: 'B.Tech CSE Student · Software & AI/ML',
  university: 'JAIN (Deemed-to-be University)',
  location: 'Bengaluru, India',
  tenure: '2025 – 2029',
  email: 'abhishekkumaramba89@gmail.com',
  github: 'https://github.com/Abh1ck',
  linkedin: 'https://www.linkedin.com/in/abhishek-kumar-b67742380',
  sihLinkedInPost: 'https://lnkd.in/p/d_ezidXf',
  livePortfolio: 'https://abhishekku.vercel.app/',
  resumeUrl: '/images/resume.pdf',
  portrait: '/images/abhishek.png',
}

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'activities', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
]

export const featuredProjects = [
  {
    index: '01',
    id: 'cachex',
    title: 'CacheX',
    domain: 'Computer architecture & analytics',
    summary:
      'Adaptive cache memory simulator implementing FIFO, LRU, LFU, and adaptive replacement strategies with interactive visualization and performance analytics.',
    highlights: [
      'Compares hit/miss behavior across FIFO, LRU, LFU, and adaptive replacement strategies',
      'Interactive workload inspection and trace-driven performance charts in Streamlit and Plotly',
    ],
    tags: ['Python', 'Streamlit', 'Pandas', 'Plotly'],
    repoUrl: 'https://github.com/Abh1ck/CacheX',
    demoUrl: 'https://abhishek-cachex.streamlit.app/',
    kind: 'cachex',
  },
  {
    index: '02',
    id: 'medikiosk',
    title: 'MediKiosk',
    domain: 'Healthcare interface · SIH prototype',
    summary:
      'Healthcare kiosk interface built to simplify patient identification, structured clinical history collection, and medical document upload and preview.',
    highlights: [
      'Patient entry and guided clinical-history interview flow designed for kiosk use',
      'Document scanning, categorization, and consultation summary preview built with React Router',
    ],
    tags: ['React', 'Vite', 'Bootstrap', 'React Router', 'JavaScript'],
    repoUrl: 'https://github.com/Abh1ck/MediKiosk',
    screens: [
      {
        src: '/images/sih/project-screen-1.png',
        label: 'Landing',
        title: 'MediKiosk / Swastha AI — Kiosk entry',
        caption: 'Patient-facing welcome screen introducing guided symptom intake and report scanning.',
      },
      {
        src: '/images/sih/project-screen-2.png',
        label: 'Dashboard',
        title: 'Patient workflow hub',
        caption: 'Navigation across voice/text interview, document upload, and consultation summary.',
      },
      {
        src: '/images/sih/project-screen-3.png',
        label: 'Interview',
        title: 'Guided clinical history chat',
        caption: 'Structured symptom intake interface with consultation history sidebar.',
      },
      {
        src: '/images/sih/project-screen-4.png',
        label: 'Documents',
        title: 'Medical document upload',
        caption: 'Document classification and file selection flow for prescriptions, lab reports, and scans.',
      },
    ],
    kind: 'medikiosk',
  },
]

export const secondaryProjects = [
  {
    index: '03',
    id: 'portfolio',
    title: 'Developer Portfolio',
    domain: 'Frontend engineering',
    summary:
      'Personal web application built with React and Vite to document my projects, technical foundations, campus leadership, and verified certifications.',
    tags: ['React', 'Vite', 'CSS'],
    repoUrl: 'https://github.com/Abh1ck',
    demoUrl: 'https://abhishekku.vercel.app/',
    status: 'Live on Vercel',
  },
  {
    index: '04',
    id: 'skin-cancer',
    title: 'Skin Cancer Detection',
    domain: 'Machine learning research',
    summary:
      'Machine learning research exploring automated skin lesion classification using the HAM10000 dermatoscopic image dataset.',
    tags: ['Python', 'Machine Learning', 'HAM10000'],
    status: 'Research in progress',
  },
  {
    index: '05',
    id: 'dsa-60',
    title: '60-Day DSA Challenge',
    domain: 'Algorithms & problem solving',
    summary:
      'Structured daily C++ practice covering arrays, strings, searching, sorting, stacks, queues, recursion, and two-pointer techniques.',
    tags: ['C++', 'Data Structures', 'Algorithms', 'GeeksforGeeks'],
    repoUrl: 'https://github.com/Abh1ck/DSA-GFG-60',
    status: 'Public repository',
  },
]

export const skillCategories = [
  {
    index: '01',
    title: 'Programming Languages',
    items: [
      { name: 'Python', note: 'Primary for data & ML' },
      { name: 'C++', note: 'DSA & problem solving' },
      { name: 'JavaScript', note: 'Frontend & app logic' },
      { name: 'Java', note: 'Fundamentals' },
      { name: 'SQL', note: 'Fundamentals' },
    ],
  },
  {
    index: '02',
    title: 'Frontend Development',
    items: [
      { name: 'React', note: 'Component interfaces' },
      { name: 'Vite', note: 'Build tooling' },
      { name: 'HTML & CSS', note: 'Semantic layout & styling' },
      { name: 'JavaScript', note: 'DOM & state handling' },
      { name: 'Bootstrap & React Router', note: 'UI layout & routing' },
    ],
  },
  {
    index: '03',
    title: 'Data Science & AI/ML',
    items: [
      { name: 'NumPy', note: 'Numerical computing' },
      { name: 'Pandas', note: 'Data manipulation' },
      { name: 'Matplotlib & Seaborn', note: 'Data visualization' },
      { name: 'Plotly & Streamlit', note: 'Interactive analytics' },
      { name: 'SQLite3', note: 'Local structured storage' },
    ],
  },
  {
    index: '04',
    title: 'Developer Tools',
    items: [
      { name: 'Git & GitHub', note: 'Version control' },
      { name: 'VS Code', note: 'Primary editor' },
      { name: 'Jupyter Notebook', note: 'Data & ML notebooks' },
      { name: 'Vercel', note: 'Web deployment' },
    ],
  },
  {
    index: '05',
    title: 'Core Computer Science',
    items: [
      { name: 'Data Structures & Algorithms', note: 'Daily GFG & LeetCode' },
      { name: 'Problem Solving', note: 'C++ & Python practice' },
      { name: 'Computer Architecture', note: 'Cache simulation & essentials' },
      { name: 'Responsive Web Design', note: 'Cross-device layouts' },
    ],
  },
]

export const griData = {
  organization: 'Centre for Grassroots Research and Innovations (GRI)',
  institution: 'Faculty of Engineering and Technology, JAIN (Deemed-to-be University)',
  role: 'Operations Co-Lead · GRI Core Team',
  period: '2026 – 2027',
  summary:
    'Appointed Operations Co-Lead for the 2026–2027 tenure, supporting logistics planning, event execution, on-ground coordination, and student team collaboration across Centre initiatives.',
  responsibilities: [
    'Assist in planning and executing operational and logistical tasks for technical events',
    'Coordinate with student team members and Operations Lead on timelines and execution',
    'Support participants and resolve on-ground operational issues during campus activities',
  ],
  media: [
    {
      src: '/images/gri-role.jpeg',
      title: 'GRI Operations Co-Lead announcement',
      meta: 'Role · 2026–2027',
      description: 'Official appointment poster for Operations Co-Lead at Centre for GRI, FET – JAIN University.',
    },
    {
      src: '/images/certi.png',
      title: 'GRI Operations Co-Lead selection letter',
      meta: 'Issued 25 Sep 2026',
      description: 'Formal appointment letter issued by the Office of Research (GRI), Faculty of Engineering and Technology.',
    },
    {
      src: '/images/grp1.png',
      title: 'Teacher’s Day & Engineer’s Day gathering',
      meta: 'Campus community',
      description: 'Students and faculty gathered outside the Faculty of Engineering and Technology building.',
    },
    {
      src: '/images/grp2.png',
      title: 'GRI student and faculty group',
      meta: 'Community photo',
      description: 'Faculty mentors and student coordinators from campus community activities.',
    },
  ],
}

export const sihData = {
  title: 'Smart India Hackathon 2026',
  subtitle: 'Internal Hackathon · JAIN (Deemed-to-be University)',
  date: '11–12 September 2026',
  summary:
    'Participated in the Smart India Hackathon 2026 Internal Hackathon with a team building a structured clinical-history and medical-document kiosk workflow.',
  contributions: [
    'Frontend interface implementation and responsive multi-step navigation',
    'Clinical intake and document upload user flow design',
    'Problem framing and team presentation during internal evaluation',
  ],
  linkedInPost: 'https://lnkd.in/p/d_ezidXf',
  media: [
    {
      src: '/images/sih/sih-certificate.jpg',
      title: 'SIH 2026 Certificate of Participation',
      meta: '11–12 Sep 2026',
      description: 'Official certificate for participating in the Smart India Hackathon 2026 Internal Hackathon at JAIN University.',
    },
    {
      src: '/images/sih/team-photo-1.jpg',
      title: 'SIH team on campus',
      meta: 'Team collaboration',
      description: 'Project team outside the campus block during the Smart India Hackathon internal round.',
    },
    {
      src: '/images/sih/team-photo-2.jpg',
      title: 'Evaluation & presentation room',
      meta: 'Internal round',
      description: 'Team with faculty/evaluator inside the presentation classroom during SIH 2026.',
    },
  ],
}

export const alteraEvent = {
  title: 'Altera Innovators Day',
  location: 'Bengaluru, India',
  date: 'November 2026',
  summary:
    'Attended Altera Innovators Day to observe FPGA and AI hardware demonstrations, including the Agilex 5 MIPI-to-HDMI pipeline and Holoscan Sensor Bridge motion-tracking setup.',
  tags: ['FPGA', 'Agilex 5', 'Holoscan Sensor Bridge', 'AI Hardware'],
  photos: [
    {
      src: '/images/altera/altera-1.jpeg',
      title: 'Altera & Macnica demonstration booth',
      meta: 'Agilex 5 · Holoscan',
      description: 'Exhibition booth showcasing the Agilex 5 MIPI-to-HDMI and Holoscan Sensor Bridge motion-tracking setup.',
    },
    {
      src: '/images/altera/altera-2.jpeg',
      title: 'Motion-tracking hardware bench',
      meta: 'Hardware setup',
      description: 'Embedded sensor and board hardware driving the real-time motion-tracking demo.',
    },
    {
      src: '/images/altera/altera-3.jpeg',
      title: 'Interactive sensor display',
      meta: 'Live demo',
      description: 'Close-up view of the interactive display and connected FPGA hardware rig.',
    },
    {
      src: '/images/altera/altera-4.jpeg',
      title: 'Innovators Day stage',
      meta: 'Conference hall',
      description: 'Main presentation stage at Altera Innovators Day in Bengaluru.',
    },
    {
      src: '/images/altera/altera-5.jpeg',
      title: 'Technical session',
      meta: 'Speaker presentation',
      description: 'Technical talk covering FPGA architecture and edge AI deployment.',
    },
  ],
}

export const certifications = [
  { title: 'AWS Solutions Architecture Job Simulation', issuer: 'Forage / AWS', year: '2026' },
  { title: 'Microsoft Copilot AI Suite', issuer: 'Microsoft', year: '2026' },
  { title: 'Machine Learning Fundamentals & Cybersecurity Fundamentals', issuer: 'Certification', year: '2026' },
  { title: 'Learning Graph Neural Networks', issuer: 'LinkedIn Learning', year: "Sep '26" },
  { title: 'Artificial Intelligence Foundations: Machine Learning', issuer: 'LinkedIn Learning', year: "Sep '26" },
  { title: 'Computer Architecture Essentials', issuer: 'LinkedIn Learning', year: "Sep '26" },
  { title: 'Nestlé E-learning 2026 | Resilience — Nesternship Programme', issuer: 'Nestlé Needs YOUth', year: '2026' },
]
