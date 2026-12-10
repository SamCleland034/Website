export const profile = {
  name: 'Sam Cleland',
  role: 'Software Engineer',
  location: 'New York, NY',
  availability: 'Open to Full-Time Roles · NY Metro Area',
  summary:
    'Passionate about algorithmic trading—building LLM-driven research pipelines, quantitative trading signals, and production full-stack software.',
  email: 'esc11@fordham.edu',
  linkedin: 'https://linkedin.com/in/samcleland34',
  github: 'https://github.com/SamCleland034',
  tradingPortfolio: 'https://website-xi-ashen-fw2lvzoo5w.vercel.app',
  resumeFile: '/Sam_Cleland_AI.pdf',
};



export const focusAreas = [
  {
    key: 'ai',
    eyebrow: '01',
    title: 'Applied AI & LLM Systems',
    description:
      'Designing production RAG pipelines, agentic workflows, and structured output evaluations across frontier LLMs.',
  },
  {
    key: 'fintech',
    eyebrow: '02',
    title: 'FinTech & Quantitative Research',
    description:
      'Extracting market sentiment alpha, engineering high-frequency backtesting frameworks, and building risk-adjusted allocation models.',
  },
  {
    key: 'fullstack',
    eyebrow: '03',
    title: 'Full-Stack Software Engineering',
    description:
      'Shipping reliable end-to-end applications — from Python/FastAPI backends and automated data pipelines to TypeScript, React, and Next.js interfaces.',
  },
];

export const experience = [
  {
    period: 'Jun – Aug 2026',
    role: 'Data Security Engineer',
    organization: 'TKO Group',
    context: 'Data & AI Product Services',
    bullets: [
      'Built a Snowflake Streamlit app that centralized access reviews across Data & AI Product Services, improving SLA visibility and quarterly campaign tracking.',
      'Partnered with IT infrastructure to refine a Glean onboarding agent that tracks ServiceNow tickets for new hires.',
    ],
  },
  {
    period: 'Jan – Jun 2026',
    role: 'AI Research Developer',
    organization: 'MNNC Group × Fordham',
    context: 'Quantitative AI Research',
    bullets: [
      'Benchmarked frontier LLMs (Gemini, GPT, Grok) with agentic web-search loops as predictive alpha signals for cryptocurrency allocation strategies.',
      'Built end-to-end backtesting pipelines on minute-level Binance data to evaluate risk-adjusted returns across multiple assets.',
      'Refined prompt engineering and structured output parsing to reliably extract tradable signals at scale while optimizing token usage.',
    ],
  },
  {
    period: 'Mar 2020 – Jun 2024',
    role: 'Analyst, Technical Support & E-Commerce Operations',
    organization: 'Trinity Group International',
    context: 'Amazon & Walmart E-Commerce',
    bullets: [
      'Built automated research pipelines to evaluate product listings, track buy-box shifts and competitor entries, and surface pricing insights.',
      'Automated profitability audits and standardized reporting across accounts, integrating external market data tools into daily workflows.',
      'Created internal automation tooling adopted across teams to speed up operational research.',
    ],
  },
  {
    period: 'May – Aug 2018',
    role: 'Software Engineering Intern (R&D)',
    organization: 'NorthPage Inc.',
    context: 'AI Digital Marketing Platform',
    bullets: [
      'Worked on an R&D engineering team serving enterprise clients including IBM on a platform supporting 2,000+ concurrent users.',
      'Shipped 30+ tasks in 4 months across code refactoring, frontend improvements, and data consolidation.',
    ],
  },
];

export const competitions = [
  {
    period: 'Dec 2025',
    badge: 'Production Delivery',
    title: 'United Nations Technology Sprint — UNMAS / OICT',
    description:
      'Delivered a production web app for UNMAS to replace manual Excel workflows, including SharePoint architecture, PowerApps integration, and a Power BI dashboard for annual UN publication.',
    tags: ['SharePoint', 'PowerApps', 'Power BI', 'Architecture'],
  },
  {
    period: 'Feb – Apr 2025',
    badge: '2nd of 10 Teams',
    title: 'Fordham / Deloitte March Madness Data Competition',
    description:
      'Built a Siamese Neural Network to predict NCAA tournament win probabilities using historical bracket data, team stats, and campus altitude.',
    tags: ['Python', 'TensorFlow', 'Siamese NN', 'Feature Engineering'],
    link: 'https://github.com/SamCleland034/March-Madness',
  },
];

export const education = [
  {
    period: 'Aug 2024 – May 2026',
    school: 'Fordham University, Gabelli School of Business',
    degree: 'MBA, Financial Technology',
    meta: 'GPA: 3.96',
    highlights: [
      'Graduate Research Assistant: Built an image-processing pipeline using Multimodal LLMs and CNNs for facial feature extraction.',
      'VP of Tech & Research, Fordham GSB AI Society: Managed the club website and developed technical AI workshops and events.',
      'Coursework: Cryptocurrency Algorithmic Trading, NLP, RAG & Context Engineering, Data Analytics for Finance, FinTech & Portfolio Management.',
    ],
  },
  {
    period: 'Aug 2015 – Dec 2019',
    school: 'McGill University',
    degree: 'BEng, Computer Engineering',
    meta: 'Head TA · Core ECE',
    highlights: [
      'Head Teaching Assistant for Design Principles & Methods (core Electrical & Computer Engineering course).',
      'Coursework: Applied Machine Learning, Artificial Intelligence, Software Engineering, Engineering Economy.',
    ],
  },
];

export const skillGroups = [
  {
    key: 'languages',
    label: 'Languages & Frameworks',
    skills: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'C', 'C#', 'React', 'Next.js', 'FastAPI', 'Spring Boot'],
  },
  {
    key: 'ai-ml',
    label: 'AI & Machine Learning',
    skills: ['TensorFlow', 'PyTorch', 'RAG Pipelines', 'LangChain', 'ChromaDB', 'Gemini API', 'OpenAI API', 'xAI API', 'NLTK', 'GPT Agents'],
  },
  {
    key: 'quant-data',
    label: 'Quant & Data Analytics',
    skills: ['Backtesting Frameworks', 'Binance API', 'Algorithmic Trading Signals', 'Feature Engineering', 'Time-Series Analysis', 'Regression Modeling', 'Hadoop'],
  },
  {
    key: 'infrastructure',
    label: 'Cloud, Data & Tooling',
    skills: ['Git', 'Linux', 'Vercel', 'Google Cloud', 'Power BI', 'PowerApps', 'PowerAutomate', 'SharePoint'],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & LLMs',
  'Quant & FinTech',
  'ML & NLP',
  'Full-Stack & Systems',
];

export const projects = [
  {
    id: 'crypto-sentiment-signal',
    title: 'LLM-Based Crypto Sentiment Trading Signal & Dashboard',
    category: 'Quant & FinTech',
    categories: ['Quant & FinTech', 'AI & LLMs', 'Full-Stack & Systems'],
    featured: true,
    outcome: 'Backtested Jan 2023–Sep 2025 · Minute-Level Data',
    description:
      'Multi-asset trading signal that classifies market sentiment into numerical scores for a regression model, backtested on minute-level Binance data with a real-time dashboard.',
    link: 'https://github.com/SamCleland034/Trading-Algorithm-UI',
    demoLink: 'https://website-xi-ashen-fw2lvzoo5w.vercel.app/#live',
    tags: ['Python', 'Gemini API', 'Binance API', 'Next.js', 'TypeScript', 'Backtesting'],
  },
  {
    id: 'nourish-ai',
    title: 'NourishAI — RAG Meal-Prep Service',
    category: 'AI & LLMs',
    categories: ['AI & LLMs', 'Full-Stack & Systems'],
    featured: true,
    outcome: 'Live App · Google Calendar Integration',
    description:
      'Full-stack RAG platform that generates personalized 7-day meal plans and syncs them directly to Google Calendar.',
    link: 'https://github.com/SamCleland034/NourishAI',
    demoLink: 'https://nourish-ai-nu.vercel.app',
    tags: ['Python', 'FastAPI', 'React', 'ChromaDB', 'GPT-4o', 'Gemini', 'RAG', 'Vercel'],
  },
  {
    id: 'lol-ai-analyzer',
    title: 'LoL AI Analyzer',
    category: 'AI & LLMs',
    categories: ['AI & LLMs', 'Full-Stack & Systems'],
    featured: true,
    outcome: 'Live App · Riot Developer API',
    description:
      'League of Legends match analyzer that evaluates game telemetry, spots recurring play patterns, and generates coaching recommendations.',
    link: 'https://github.com/SamCleland034/lol-coach',
    demoLink: 'https://lol-ai-analyzer.vercel.app',
    tags: ['Python', 'React', 'TypeScript', 'Gemini', 'Riot API', 'Vercel'],
  },
  {
    id: 'unmas-sprint',
    title: 'UNMAS Operations Web App & Power BI Dashboard',
    category: 'Full-Stack & Systems',
    categories: ['Full-Stack & Systems', 'Quant & FinTech'],
    featured: false,
    outcome: 'UN Tech Sprint · Dec 2025',
    description:
      'Production web app for UNMAS replacing manual Excel workflows with SharePoint architecture, PowerApps integration, and a Power BI dashboard.',
    tags: ['SharePoint', 'PowerApps', 'Power BI', 'Systems Architecture'],
  },
  {
    id: 'march-madness',
    title: 'NCAA March Madness Win-Probability Predictor',
    category: 'ML & NLP',
    categories: ['ML & NLP', 'Quant & FinTech'],
    featured: false,
    outcome: '2nd of 10 Teams · Fordham / Deloitte',
    description:
      'Siamese Neural Network predicting NCAA tournament win probabilities from historical bracket data, team metrics, and campus altitude.',
    link: 'https://github.com/SamCleland034/March-Madness',
    tags: ['Python', 'TensorFlow', 'Siamese NN', 'Feature Engineering'],
  },
  {
    id: 'contract-risk-nlp',
    title: 'Contract Risk Analysis NLP Pipeline',
    category: 'ML & NLP',
    categories: ['ML & NLP', 'Quant & FinTech'],
    featured: false,
    outcome: 'Automated Clause Classification',
    description:
      'Automated NLP pipeline that classifies legal contract clauses into low, moderate, and high risk tiers.',
    link: 'https://github.com/SamCleland034/NLP-Contract-Risk-Analyzer',
    tags: ['Python', 'TensorFlow', 'Bi-LSTM', 'NLTK', 'NLP'],
  },
  {
    id: 'box-office-scraper',
    title: 'IMDB & Box Office Mojo Data Pipeline',
    category: 'Quant & FinTech',
    categories: ['Quant & FinTech', 'Full-Stack & Systems'],
    featured: false,
    outcome: 'Automated Data Extraction',
    description:
      'Automated scraping and cleaning pipeline that pulls historical box office revenue and metadata from IMDB and Box Office Mojo.',
    link: 'https://github.com/SamCleland034/IMDB-Box-Office-Mojo-Web-Scraper',
    tags: ['Python', 'Web Scraping', 'Data Analysis'],
  },
  {
    id: 'autonomous-robot',
    title: 'Autonomous Robot Navigation (McGill)',
    category: 'Full-Stack & Systems',
    categories: ['Full-Stack & Systems'],
    featured: false,
    outcome: 'McGill ECSE-211 Competition',
    description:
      'Autonomous robot control and localization software built to navigate an obstacle course and complete timed objectives in McGill’s ECSE-211 competition.',
    link: 'https://github.com/SamCleland034/ECSE-211-Design-Team-3',
    tags: ['Java', 'Robotics', 'Embedded Systems'],
  },
];
