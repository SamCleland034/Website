export const profile = {
  name: 'Sam Cleland',
  role: 'Applied AI Engineer & FinTech Systems Builder',
  location: 'New York, NY',
  availability: 'Open to Full-Time Roles · NY Metro Area',
  summary:
    'Fordham MBA (Financial Technology, 3.94 GPA) and McGill Computer Engineering graduate building LLM-driven research pipelines, quantitative trading signals, and production full-stack software. Currently collaborating with MNNC Group × Fordham on LLM alpha signal extraction and systematic backtesting.',
  email: 'esc11@fordham.edu',
  linkedin: 'https://linkedin.com/in/samcleland34',
  github: 'https://github.com/SamCleland034',
  resumeFile: '/Sam_Cleland_AI.pdf',
};

export const highlights = [
  {
    label: 'MBA, Financial Technology',
    value: 'Fordham University · 3.94 GPA',
  },
  {
    label: 'BEng, Computer Engineering',
    value: 'McGill University · Head TA',
  },
  {
    label: 'AI Research Collaboration',
    value: 'MNNC Group × Fordham',
  },
  {
    label: 'Production Delivery',
    value: 'UN Tech Sprint (UNMAS/OICT)',
  },
];

export const focusAreas = [
  {
    key: 'ai',
    eyebrow: '01',
    title: 'Applied AI & LLM Systems',
    description:
      'Designing production RAG pipelines, agentic workflows, structured output parsing, and multi-model evaluations across Gemini, OpenAI GPT-4o, and xAI Grok.',
  },
  {
    key: 'fintech',
    eyebrow: '02',
    title: 'FinTech & Quantitative Research',
    description:
      'Extracting market sentiment alpha from LLMs, engineering minute-level backtesting frameworks with Binance API data, and building risk-adjusted allocation models.',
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
    period: '2025 – Present',
    role: 'AI Research Collaborator',
    organization: 'MNNC Group × Fordham',
    context: 'Quantitative AI Research',
    bullets: [
      'Designed and executed systematic experiments to extract alpha signals from LLMs (Gemini, OpenAI GPT, xAI Grok), benchmarking model outputs as predictive signals for cryptocurrency allocation strategies.',
      'Built end-to-end Python backtesting pipelines integrating minute-level Binance API price data with LLM-generated signals to evaluate risk-adjusted returns across multiple assets.',
      'Iterated on prompt engineering and structured output parsing to reliably extract tradable signals from model responses at scale.',
    ],
  },
  {
    period: 'Mar 2020 – Jun 2024',
    role: 'Analyst, Technical Support & E-Commerce Operations',
    organization: 'Trinity Group International',
    context: 'Amazon & Walmart E-Commerce',
    bullets: [
      'Built automated research pipelines to evaluate product listings, detect buy-box shifts and new competitor entries, and surface actionable pricing and market insights.',
      'Automated profitability audits in Python and standardized reporting across accounts, integrating external data tools (Helium 10, Keepa, Amazon Alerts) into systematic workflows.',
      'Created scalable automation and internal tooling adopted across teams to rapidly prototype and deploy operational research infrastructure.',
    ],
  },
  {
    period: 'May – Aug 2018',
    role: 'Software Engineering Intern (R&D)',
    organization: 'NorthPage Inc.',
    context: 'AI Digital Marketing Platform',
    bullets: [
      'Contributed within an R&D engineering group serving enterprise clients including IBM on a platform supporting 2,000+ concurrent users.',
      'Completed 30+ development tasks in 4 months spanning code refactoring, frontend improvements, and regex-based data consolidation.',
    ],
  },
];

export const competitions = [
  {
    period: 'Dec 2025',
    badge: 'Production Delivery',
    title: 'United Nations Technology Sprint — UNMAS / OICT',
    description:
      'Delivered a production web application for UNMAS to replace manual Excel-based procedures; led SharePoint List architecture design, PowerApps report integration, and a Power BI dashboard for annual UN website publication.',
    tags: ['SharePoint', 'PowerApps', 'Power BI', 'Architecture'],
  },
  {
    period: 'Feb – Apr 2025',
    badge: '2nd of 10 Teams',
    title: 'Fordham / Deloitte March Madness Data Competition',
    description:
      'Built a TensorFlow Siamese Neural Network to predict NCAA tournament win probabilities by enriching tournament history with external college basketball stats and campus altitude features.',
    tags: ['Python', 'TensorFlow', 'Siamese NN', 'Feature Engineering'],
    link: 'https://github.com/SamCleland034/March-Madness',
  },
];

export const education = [
  {
    period: 'Aug 2024 – May 2026',
    school: 'Fordham University, Gabelli School of Business',
    degree: 'MBA, Financial Technology',
    meta: 'GPA: 3.94',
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
      'Engineered a multi-asset trading signal using the Gemini API to classify market sentiment (bearish/neutral/bullish) into numerical scores fed into a regression model, backtested on minute-level Binance data and monitored through a real-time Next.js/TypeScript dashboard.',
    link: 'https://github.com/SamCleland034/Trading-Algorithm-UI',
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
      'Built a full-stack Retrieval-Augmented Generation platform (React, FastAPI, ChromaDB) powered by GPT-4o and Gemini to automate personalized 7-day meal plans with Google Calendar integration, deployed on Vercel.',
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
      'Built a League of Legends match performance analyzer combining the Riot Developer API with Gemini to evaluate game telemetry, surface recurring play patterns, and generate actionable coaching recommendations.',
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
      'Delivered a production web application for the United Nations Mine Action Service (UNMAS/OICT) to replace manual Excel workflows; led SharePoint List architecture, PowerApps report integration, and a Power BI dashboard for annual UN publication.',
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
      'Developed a TensorFlow Siamese Neural Network to predict NCAA tournament win probabilities using historical bracket data enriched with external college basketball metrics and campus altitude features.',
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
      'Built an automated NLP pipeline to classify legal contract clauses into low, moderate, and high risk tiers using NLTK, WordNet preprocessing, and a Bidirectional LSTM model in TensorFlow.',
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
      'Automated Python web-scraping and data-cleaning pipeline that extracts historical box office revenue and metadata from IMDB and Box Office Mojo for downstream quantitative reporting.',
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
      'Engineered Java control and localization software for an autonomous robot to navigate an obstacle course, localize accurately, and complete timed objectives in McGill University’s ECSE-211 engineering design competition.',
    link: 'https://github.com/SamCleland034/ECSE-211-Design-Team-3',
    tags: ['Java', 'Robotics', 'Embedded Systems'],
  },
];
