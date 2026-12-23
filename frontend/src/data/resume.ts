export interface NavItem {
  id: SectionId;
  label: string;
}

export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'experience'
  | 'contact';

export type SkillCategoryId = 'programming' | 'ai-ml' | 'dev-tools';

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategoryId;
  categoryLabel: string;
  shortTag: string;
  detail: string;
  accent: string;
}

export interface SkillDomain {
  id: SkillCategoryId;
  title: string;
  subtitle: string;
  orbitLabel: string;
  accent: string;
  skills: SkillNode[];
}

export interface ProjectWorkflowStep {
  phase: string;
  title: string;
  detail: string;
}

export interface ProjectTechRole {
  name: string;
  usage: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  roleScope: string;
  shortDescription: string;
  problemSolved: string;
  resumeDetail: string;
  highlights: string[];
  architectureSteps: ProjectWorkflowStep[];
  techBreakdown: ProjectTechRole[];
  keyLearning: string;
  technologies: string[];
  imageSrc: string;
  imageSrcSet: string;
  imageAlt: string;
  planetAccent: string;
  /** Only populated when an actual project repository URL exists. */
  githubUrl?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  credential: string;
  period?: string;
  score: string;
  accent: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  subtitle?: string;
  issuer: string;
  issuedBy?: string;
  issuedDate?: string;
  certificateId?: string;
  verifyUrl?: string;
  imageSrc: string;
  imageSrcSet: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  accent: string;
}

const ASSET_BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function publicAsset(path: string): string {
  return `${ASSET_BASE}${path.replace(/^\/+/, '')}`;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const RESUME_DATA = {
  identity: {
    name: 'C P Charan Sai',
    headingName: 'C P CHARAN SAI',
    subtitle: 'Artificial Intelligence Student | Aspiring AI Engineer',
    heroIntroduction:
      'I am a B.Tech Artificial Intelligence student passionate about building intelligent systems, exploring Generative AI and developing technology-driven solutions to real-world problems.',
    resumeHref: publicAsset('resume.pdf'),
  },
  about: {
    originTitle: 'My Origin',
    portraitSrc: publicAsset('images/profile/charan-editorial.webp'),
    portraitSrcSet: `${publicAsset('images/profile/charan-editorial-sm.webp')} 400w, ${publicAsset('images/profile/charan-editorial.webp')} 720w`,
    portraitAlt:
      'Editorial silver-slate portrait of C P Charan Sai in a black blazer',
    portraitWidth: 720,
    portraitHeight: 903,
    introduction:
      'I am a B.Tech student with a strong interest in Artificial Intelligence. I am curious about how intelligent systems learn, understand language and help people solve everyday problems. I enjoy turning ideas into working projects and keeping up with new developments in AI. I am looking for an internship where I can learn from experienced people, contribute to real work and grow as an AI professional.',
    profileFacts: [
      { label: 'Degree', value: 'B.Tech in Artificial Intelligence' },
      { label: 'University', value: 'SRM University' },
      { label: 'Timeline', value: '2025–2029' },
      { label: 'Academic Standing', value: 'CGPA: 8.4' },
    ],
    languages: ['English', 'Telugu', 'Tamil', 'Japanese (basic)'],
  },
  skillDomains: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core languages for AI systems, backend services, data queries, and web structure.',
      orbitLabel: 'Orbit 01 · Languages',
      accent: '#FFB732',
      skills: [
        {
          id: 'python',
          name: 'Python',
          category: 'programming',
          categoryLabel: 'Programming',
          shortTag: 'AI & DSA',
          detail:
            'Primary programming language used for Data Structures and Algorithms and for building the AI Tourist Assistant RAG workflow.',
          accent: '#FFB732',
        },
        {
          id: 'java',
          name: 'Java',
          category: 'programming',
          categoryLabel: 'Programming',
          shortTag: 'Backend',
          detail:
            'Object-oriented programming language used alongside Spring Boot to develop the Campus Complaint Management System.',
          accent: '#FFB732',
        },
        {
          id: 'sql',
          name: 'SQL',
          category: 'programming',
          categoryLabel: 'Programming',
          shortTag: 'Databases',
          detail:
            'Structured query language used to store, manage, and track records reliably in relational databases.',
          accent: '#FFB732',
        },
        {
          id: 'html',
          name: 'HTML',
          category: 'programming',
          categoryLabel: 'Programming',
          shortTag: 'Web Markup',
          detail:
            'Foundational markup language used across web interfaces including the Campus Complaint Management System and Personal Portfolio.',
          accent: '#FFB732',
        },
      ],
    },
    {
      id: 'ai-ml',
      title: 'AI and Machine Learning',
      subtitle: 'Foundational intelligence concepts, language understanding, and generative AI architectures.',
      orbitLabel: 'Orbit 02 · Intelligence',
      accent: '#D11D53',
      skills: [
        {
          id: 'machine-learning',
          name: 'Machine Learning',
          category: 'ai-ml',
          categoryLabel: 'AI and Machine Learning',
          shortTag: 'Core AI',
          detail:
            'Foundational study of how intelligent systems learn patterns from data to support real-world problem solving.',
          accent: '#D11D53',
        },
        {
          id: 'deep-learning',
          name: 'Deep Learning',
          category: 'ai-ml',
          categoryLabel: 'AI and Machine Learning',
          shortTag: 'Neural Nets',
          detail:
            'Knowledge of multi-layer neural network principles powering modern perception and language models.',
          accent: '#D11D53',
        },
        {
          id: 'nlp',
          name: 'Natural Language Processing',
          category: 'ai-ml',
          categoryLabel: 'AI and Machine Learning',
          shortTag: 'Language',
          detail:
            'Understanding how AI systems interpret, process, and respond to everyday human language queries.',
          accent: '#D11D53',
        },
        {
          id: 'generative-ai',
          name: 'Generative AI',
          category: 'ai-ml',
          categoryLabel: 'AI and Machine Learning',
          shortTag: 'GenAI',
          detail:
            'Exploring generative AI capabilities and applying language-driven models to practical assistant workflows.',
          accent: '#D11D53',
        },
        {
          id: 'llms',
          name: 'Large Language Models',
          category: 'ai-ml',
          categoryLabel: 'AI and Machine Learning',
          shortTag: 'LLMs',
          detail:
            'Connected Large Language Models with structured travel information in the AI Tourist Assistant and tested generated responses.',
          accent: '#D11D53',
        },
        {
          id: 'prompt-engineering',
          name: 'Prompt Engineering',
          category: 'ai-ml',
          categoryLabel: 'AI and Machine Learning',
          shortTag: 'Prompting',
          detail:
            'Structuring clear inputs and instructions so language models produce relevant, reliable, and well-grounded answers.',
          accent: '#D11D53',
        },
        {
          id: 'rag',
          name: 'Retrieval-Augmented Generation',
          category: 'ai-ml',
          categoryLabel: 'AI and Machine Learning',
          shortTag: 'RAG',
          detail:
            'Applied in the AI Tourist Assistant so responses come from collected and organised travel data rather than guesses.',
          accent: '#D11D53',
        },
      ],
    },
    {
      id: 'dev-tools',
      title: 'Development and Tools',
      subtitle: 'Software engineering fundamentals, backend frameworks, containers, and version control.',
      orbitLabel: 'Orbit 03 · Engineering',
      accent: '#F2541B',
      skills: [
        {
          id: 'spring-boot',
          name: 'Spring Boot',
          category: 'dev-tools',
          categoryLabel: 'Development and Tools',
          shortTag: 'Framework',
          detail:
            'Java framework used to build structured backend workflows and separate student and staff views in the complaint system.',
          accent: '#F2541B',
        },
        {
          id: 'oop',
          name: 'Object-Oriented Programming',
          category: 'dev-tools',
          categoryLabel: 'Development and Tools',
          shortTag: 'CS Core',
          detail:
            'Software design principles focused on modular components, clean data modeling, and maintainable problem decomposition.',
          accent: '#F2541B',
        },
        {
          id: 'dsa',
          name: 'Data Structures and Algorithms',
          category: 'dev-tools',
          categoryLabel: 'Development and Tools',
          shortTag: 'With Python',
          detail:
            'Understanding core data structures and algorithmic problem solving practiced with Python.',
          accent: '#F2541B',
        },
        {
          id: 'linux',
          name: 'Linux',
          category: 'dev-tools',
          categoryLabel: 'Development and Tools',
          shortTag: 'OS & CLI',
          detail:
            'Command-line environment used for software development, tooling, and workspace workflows.',
          accent: '#F2541B',
        },
        {
          id: 'docker',
          name: 'Docker',
          category: 'dev-tools',
          categoryLabel: 'Development and Tools',
          shortTag: 'Containers',
          detail:
            'Container tooling used to package and run software applications in consistent environments.',
          accent: '#F2541B',
        },
        {
          id: 'git',
          name: 'Git',
          category: 'dev-tools',
          categoryLabel: 'Development and Tools',
          shortTag: 'Versioning',
          detail:
            'Distributed version control used to track project updates and iterative code changes.',
          accent: '#F2541B',
        },
        {
          id: 'github',
          name: 'GitHub',
          category: 'dev-tools',
          categoryLabel: 'Development and Tools',
          shortTag: 'Collaboration',
          detail:
            'Code hosting and portfolio version management used for maintaining and sharing software projects.',
          accent: '#F2541B',
        },
      ],
    },
  ] as SkillDomain[],
  projects: [
    {
      id: 'ai-tourist-assistant',
      title: 'AI Tourist Assistant',
      roleScope: 'End-to-End RAG Assistant & Travel Data Curation',
      shortDescription:
        'An AI-based assistant that helps travellers discover places, get local information and plan trips using simple language.',
      problemSolved:
        'Travellers often face scattered destination information or unreliable AI guesses when planning trips. This assistant lets users ask natural-language questions and receive answers grounded strictly in curated travel records.',
      resumeDetail:
        'I built an AI-based assistant that helps travellers discover places, get local information and plan their trips by asking questions in simple language. It uses Retrieval-Augmented Generation (RAG) so that answers come from collected travel information instead of guesses, which makes the responses more accurate and relevant. I worked on collecting and organising the data, connecting it to the language model and testing the answers. This project taught me how AI can be applied to a real need and why clear, reliable responses matter.',
      highlights: [
        'Natural-language Q&A for discovering destinations, local details, and trip planning',
        'Retrieval-Augmented Generation (RAG) grounded in collected and organised travel data',
        'Connected curated travel datasets to the language model and tested response reliability',
      ],
      architectureSteps: [
        {
          phase: '01 · Data Curation',
          title: 'Collect & Organise Travel Data',
          detail:
            'Gathered destination notes, local information, and place details into a clean, structured knowledge source.',
        },
        {
          phase: '02 · Grounded Retrieval',
          title: 'RAG Context Matching',
          detail:
            'Retrieves relevant entries from the collected travel dataset so generated trip guidance relies on real context instead of guesses.',
        },
        {
          phase: '03 · LLM Integration',
          title: 'Model Connection & Testing',
          detail:
            'Connected the retrieved context to a Large Language Model in Python and tested answer clarity and relevance across everyday queries.',
        },
      ],
      techBreakdown: [
        {
          name: 'Python',
          usage: 'Core implementation language for organizing travel data and orchestrating the assistant workflow.',
        },
        {
          name: 'RAG',
          usage: 'Grounds every generated response in retrieved travel records to reduce hallucinations and improve relevance.',
        },
        {
          name: 'Large Language Models',
          usage: 'Understands simple natural-language trip questions and synthesizes clear, readable itinerary guidance.',
        },
      ],
      keyLearning:
        'This project taught me how AI can be applied to a real everyday need and why clear, grounded, reliable responses matter.',
      technologies: ['Python', 'RAG', 'Large Language Models'],
      imageSrc: publicAsset('images/projects/project-tourist.webp'),
      imageSrcSet: `${publicAsset('images/projects/project-tourist-sm.webp')} 480w, ${publicAsset('images/projects/project-tourist.webp')} 800w`,
      imageAlt:
        'AI Tourist Assistant web interface showing natural-language trip planning and Retrieval-Augmented Generation recommendations',
      planetAccent: '#FFB732',
    },
    {
      id: 'campus-complaint-management',
      title: 'Campus Complaint Management System',
      roleScope: 'Full-Stack Java, Spring Boot & SQL Workflow',
      shortDescription:
        'A system where students submit complaints about campus facilities and track progress while staff review, organize and resolve complaints.',
      problemSolved:
        'Campus facility issues can easily get lost without structured tracking. This system connects students and campus staff through separate role-focused views backed by persistent database records.',
      resumeDetail:
        'I developed a system where students submit complaints about campus facilities and track their progress, while staff review, organise and resolve them. It has separate views for students and staff, and stores every complaint with its status so nothing is lost. Through it, I learned how to design a user flow, manage records in a database and break a bigger problem into smaller parts.',
      highlights: [
        'Separate dedicated portal views tailored for students and campus staff',
        'Persistent database storage tracking every complaint and resolution status',
        'Structured user flow design and modular problem decomposition',
      ],
      architectureSteps: [
        {
          phase: '01 · Student Portal',
          title: 'Submit & Track Progress',
          detail:
            'Provides students with a clean interface to submit facility complaints and monitor their live status.',
        },
        {
          phase: '02 · Staff Console',
          title: 'Review, Organise & Resolve',
          detail:
            'Dedicated staff view enabling systematic review, categorization, and resolution updates for incoming cases.',
        },
        {
          phase: '03 · Persistence',
          title: 'Status-Tracked SQL Records',
          detail:
            'Stores every complaint record and lifecycle state in an SQL database via Spring Boot so nothing is misplaced.',
        },
      ],
      techBreakdown: [
        {
          name: 'Java',
          usage: 'Object-oriented backend logic structuring complaint models, status transitions, and modular components.',
        },
        {
          name: 'Spring Boot',
          usage: 'Powers application routing, server-side processing, and clean separation between student and staff workflows.',
        },
        {
          name: 'SQL',
          usage: 'Persists every complaint entry and resolution status reliably inside a relational database.',
        },
        {
          name: 'HTML',
          usage: 'Builds clean, structured form and status interfaces for both student and staff portals.',
        },
      ],
      keyLearning:
        'Through it, I learned how to design a clear user flow, manage records reliably in a database, and break a larger problem into smaller parts.',
      technologies: ['Java', 'Spring Boot', 'SQL', 'HTML'],
      imageSrc: publicAsset('images/projects/project-campus.webp'),
      imageSrcSet: `${publicAsset('images/projects/project-campus-sm.webp')} 480w, ${publicAsset('images/projects/project-campus.webp')} 800w`,
      imageAlt:
        'Campus Complaint Management System web dashboard with separate student complaint submission portal and staff status table',
      planetAccent: '#F2541B',
    },
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio',
      roleScope: 'Web Structure, Content Design & Version Control',
      shortDescription:
        'A personal website presenting education, skills, projects, certifications and contact information.',
      problemSolved:
        'Brings academic background, technical skills, projects, verified certifications, and direct contact links together in one clear, easy-to-read place for recruiters and collaborators.',
      resumeDetail:
        'I created a website that presents my education, skills, projects, certifications and contact details in one place. It is simple, clean and easy to read, and it helped me practise organising content and presenting my work clearly. I keep adding my new projects to it as I learn.',
      highlights: [
        'Brings together education, skills, projects, certifications, and contact information',
        'Structured for clarity, readability, and clean presentation of work',
        'Continuously maintained and versioned as new projects are built',
      ],
      architectureSteps: [
        {
          phase: '01 · Structure',
          title: 'Unified Career Narrative',
          detail:
            'Organises education, technical skills, project case studies, internship experience, and certifications cleanly.',
        },
        {
          phase: '02 · Presentation',
          title: 'Readable & Accessible UI',
          detail:
            'Focused on clean typography, responsive layouts across mobile and desktop, and straightforward navigation.',
        },
        {
          phase: '03 · Evolution',
          title: 'Versioned Updates via Git',
          detail:
            'Maintained iteratively using Git and GitHub so new projects, credentials, and skills can be added smoothly over time.',
        },
      ],
      techBreakdown: [
        {
          name: 'HTML',
          usage: 'Semantic document structure ensuring clean accessibility, readable hierarchy, and fast web delivery.',
        },
        {
          name: 'Git',
          usage: 'Tracks incremental improvements, section additions, and layout refinements locally.',
        },
        {
          name: 'GitHub',
          usage: 'Hosts the project repository and keeps portfolio code organised for continuous updates.',
        },
      ],
      keyLearning:
        'Helped me practise organising technical content effectively, presenting my work clearly, and continuously iterating as I build new projects.',
      technologies: ['HTML', 'Git', 'GitHub'],
      imageSrc: publicAsset('images/projects/project-portfolio.webp'),
      imageSrcSet: `${publicAsset('images/projects/project-portfolio-sm.webp')} 480w, ${publicAsset('images/projects/project-portfolio.webp')} 800w`,
      imageAlt:
        'Personal Portfolio website home view featuring interactive 3D AI universe planet and navigation',
      planetAccent: '#D11D53',
    },
  ] as ProjectEntry[],
  education: [
    {
      id: 'srm-university',
      institution: 'SRM University',
      credential: 'B.Tech – Artificial Intelligence',
      period: '2025–2029',
      score: 'CGPA: 8.4',
      accent: '#FFB732',
    },
    {
      id: 'sri-chaitanya',
      institution: 'Sri Chaitanya Junior College, Chittoor',
      credential: 'Class 12',
      period: '2023–2025',
      score: '81.2%',
      accent: '#F2541B',
    },
    {
      id: 'keshava-reddy',
      institution: 'Keshava Reddy School, Chittoor',
      credential: 'Class 10',
      period: '2022–2023',
      score: '66%',
      accent: '#D11D53',
    },
  ] as EducationEntry[],
  experience: [
    {
      id: 'mgn-textiles',
      company: 'MGN Textiles',
      role: 'E-commerce Operations Intern',
      duration: 'Duration: 2 Months',
      description:
        'I did a two-month internship at MGN Textiles, working on the e-commerce operations system. I learned how online business activities are managed day to day, and how software helps keep information organised. This experience improved my communication, teamwork, time management and problem-solving skills, and showed me how work is done in a professional environment.',
      highlights: [
        'E-commerce operations',
        'Communication',
        'Teamwork',
        'Time management',
        'Problem-solving',
      ],
    },
  ] as ExperienceEntry[],
  certifications: [
    {
      id: 'anthropic-ai-fluency',
      title: 'AI Fluency: Framework & Foundations',
      issuer: 'Anthropic',
      imageSrc: publicAsset('images/certificates/cert-anthropic.webp'),
      imageSrcSet: `${publicAsset('images/certificates/cert-anthropic-sm.webp')} 420w, ${publicAsset('images/certificates/cert-anthropic.webp')} 678w`,
      imageAlt:
        'Certificate of Completion awarded to Charan Sai for AI Fluency: Framework & Foundations by Anthropic',
      imageWidth: 678,
      imageHeight: 515,
      accent: '#FFB732',
    },
    {
      id: 'openai-ai-certificate',
      title: 'AI Certificate',
      subtitle: 'Course: AI Foundations',
      issuer: 'OpenAI',
      issuedBy: 'OpenAI Academy',
      issuedDate: 'July 13, 2026',
      certificateId: '98bt6d5moa',
      verifyUrl: 'https://academy.openai.com/public/certificate/98bt6d5moa',
      imageSrc: publicAsset('images/certificates/cert-openai.webp'),
      imageSrcSet: `${publicAsset('images/certificates/cert-openai-sm.webp')} 420w, ${publicAsset('images/certificates/cert-openai.webp')} 610w`,
      imageAlt:
        'OpenAI Academy Course Completion Certificate awarded to Charan Sai for AI Foundations on July 13, 2026',
      imageWidth: 610,
      imageHeight: 410,
      accent: '#D11D53',
    },
    {
      id: 'ibm-beginning-ai',
      title: 'Beginning with AI',
      subtitle: 'Getting Started with Artificial Intelligence',
      issuer: 'IBM',
      issuedBy: 'IBM SkillsBuild',
      issuedDate: 'Feb 02, 2026',
      verifyUrl:
        'https://www.credly.com/badges/82011a49-0ad8-4fd3-92ea-b4b71e86265c',
      imageSrc: publicAsset('images/certificates/cert-ibm.webp'),
      imageSrcSet: `${publicAsset('images/certificates/cert-ibm-sm.webp')} 420w, ${publicAsset('images/certificates/cert-ibm.webp')} 1118w`,
      imageAlt:
        'IBM SkillsBuild certificate awarded to Charan Sai for Getting Started with Artificial Intelligence on Feb 02, 2026',
      imageWidth: 1118,
      imageHeight: 838,
      accent: '#F2541B',
    },
  ] as CertificationEntry[],
  contact: {
    closingMessage:
      "Every great journey begins with an idea. Let's build something intelligent.",
    email: 'charansaicp05@gmail.com',
    emailHref: 'mailto:charansaicp05@gmail.com',
    phone: '+91 9398846135',
    phoneHref: 'tel:+919398846135',
    githubLabel: 'github.com/charano5',
    githubUrl: 'https://github.com/charano5',
    linkedinLabel: 'linkedin.com/in/charansaicp05',
    linkedinUrl: 'https://linkedin.com/in/charansaicp05',
  },
};
