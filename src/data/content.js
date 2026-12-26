export const profile = {
  name: 'Haowei Wang',
  subtitle: 'NLP researcher · Generative AI · Information retrieval',
  university: 'Wuhan University',
  email: 'hw_wang@whu.edu.cn',
  github: 'https://github.com/haowei2000',
  summary:
    'I build language-focused systems that turn unstructured information into useful, reliable answers.',
  bio: 'I am a master\'s graduate (Class of 2025) from the School of Information Management at Wuhan University. My research focused on natural language processing and generative artificial intelligence.',
  interests: ['Natural Language Processing', 'Large Language Models & Generative AI', 'Information Retrieval & Knowledge Management', 'Text Mining & Semantic Analysis'],
  skills: [
    ['Programming', 'Python · Shell/Linux'],
    ['Deep learning', 'PyTorch · HuggingFace Transformers'],
    ['AI & NLP', 'LLM fine-tuning · RAG · text classification'],
    ['Data & tools', 'MongoDB · Git · Jupyter · LaTeX'],
  ],
};

export const publications = [
  {
    year: 2026,
    title: 'RBLU: A Benchmark to Evaluate the Reverse Inference Ability of Large Language Models',
    venue: 'Database Systems for Advanced Applications (DASFAA 2025) · LNCS 15991 · pp. 88–105',
    authors: 'Wang, Haowei · Wang, Fan · Xia, Sudi · Liu, Liyi · Liu, Xingshen',
    doi: '10.1007/978-981-95-4158-4_6',
  },
  {
    year: 2024,
    title: 'Recognizing Implicitly Toxic Content Based on Multiple Attention Mechanisms',
    venue: 'Proceedings of the Association for Information Science and Technology',
    authors: 'Deng, Shengli · Wang, Fan · Wang, Haowei · Cai, Yunna',
    doi: '10.1002/pra2.1127',
    preview: '/assets/img/publication_preview/assit.png',
  },
  {
    year: 2024,
    title: 'Prediction and Analysis of Multiple Causes of Mental Health Problems Based on Machine Learning',
    venue: 'Wisdom, Well-Being, Win-Win · Springer Nature Switzerland',
    authors: 'Deng, Shengli · Wang, Fan · Cai, Yunna · Wang, Haowei et al.',
    doi: '10.1007/978-3-031-57867-0_11',
    preview: '/assets/img/publication_preview/iconference.png',
  },
  {
    year: 2023,
    title: 'Identification of ChatGPT Answers and Physician Answers in the Online Medical Community',
    venue: 'Data Science and Informetrics',
    authors: 'Shengli, Deng · Wang, Haowei',
    doi: '10.59494/dsi.2023.3.2',
    preview: '/assets/img/publication_preview/dsi.png',
  },
];

export const projects = [
  {
    name: 'RBLU',
    label: 'Reverse Bilingual Language Understanding',
    summary: 'A benchmark for evaluating the reverse inference ability of large language models by providing answers and requiring corresponding questions.',
    tools: 'Python · PyTorch',
    url: 'https://github.com/haowei2000/RBLU',
  },
  {
    name: 'Traffic Congestion Detection',
    label: 'Video analytics · Time-series prediction',
    summary: 'Identifies vehicles from highway video, counts traffic data, predicts congestion, and investigates whether emergency lanes are open.',
    tools: 'Python · AutoGluon',
    url: 'https://github.com/haowei2000/Traffic-Congestion-Detection',
  },
  {
    name: 'everyai',
    label: 'Open-source experiments',
    summary: 'A collection of practical experiments around AI tools, language models, and applied software engineering.',
    tools: 'Python · LLMs',
    url: 'https://github.com/haowei2000/everyai',
  },
];

export const education = [
  { years: '2022—2025', institution: 'Wuhan University', program: 'Secrecy Management', detail: 'Master\'s graduate · Wuhan, China' },
  { years: '2018—2022', institution: 'Wuhan University', program: 'Information Management and Information System', detail: 'Bachelor\'s degree · Wuhan, China' },
];

export const awards = [
  '2024 National Scholarship',
  '2023 National Scholarship',
  '2024 Wuhan University First-Class Scholarship',
  '2023 Wuhan University First-Class Scholarship',
  'National Second Prize · Postgraduate Mathematical Contest in Modeling',
  'National Third Prize · Postgraduate Fintech Innovation Competition',
];

export const principles = [
  {
    slug: 'speak',
    title: 'Speak',
    label: 'Ideas in public',
    summary: 'Research, writing, and the careful work of making difficult information understandable.',
  },
  {
    slug: 'love',
    title: 'Love',
    label: 'Things worth keeping',
    summary: 'People, places, books, and small observations that give the work a reason to exist.',
  },
  {
    slug: 'trash',
    title: 'Trash',
    label: 'Useful ruins',
    summary: 'Experiments, unfinished thoughts, broken prototypes, and everything learned by making.',
  },
];
