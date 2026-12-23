/** The story order describes areas of expertise, not a project's request topology. */
export const STACK_CHAPTERS = [
  {
    id: 'frontend', name: 'Frontend', number: '01', accent: '#c2f970',
    heading: ['FRONT', 'END.'], eyebrow: 'The experience layer',
    tagline: 'Where people meet the product.',
    description: 'Responsive web interfaces, offline-first PWAs, and desktop UIs built for speed and clarity.',
    groups: [
      { label: 'Languages', items: ['JavaScript', 'HTML', 'CSS'] },
      { label: 'Frameworks & UI', items: ['React', 'PyQt6', 'IndexedDB'] }
    ],
    highlights: [
      { mark: 'R', name: 'React', role: 'StockSense AI web interface', search: 'React' },
      { mark: 'JS', name: 'JavaScript', role: 'Offline-first PWA & web logic', search: 'JavaScript' },
      { mark: 'Qt', name: 'PyQt6', role: 'FRIDAY desktop assistant UI', search: 'PyQt6' },
      { mark: 'UI', name: 'HTML & CSS', role: 'Responsive layouts & dashboards', search: 'HTML' }
    ],
    application: 'StockSense AI, Workflow Pro & FRIDAY UI', sceneLabel: 'INTERFACES / PWA / DESKTOP',
    layerIndexes: [0], detail: 'Inspect frontend', next: 'Next: backend & logic'
  },
  {
    id: 'backend', name: 'Backend', number: '02', accent: '#70dfa1',
    heading: ['BACK', 'END.'], eyebrow: 'The application layer',
    tagline: 'Give every interaction its logic.',
    description: 'FastAPI services, Firebase Cloud Functions, and REST APIs connecting external data and real-time sync.',
    groups: [
      { label: 'Languages', items: ['Python', 'JavaScript', 'C++', 'Java'] },
      { label: 'Frameworks & services', items: ['FastAPI', 'Node.js', 'Firebase', 'REST APIs'] }
    ],
    highlights: [
      { mark: 'Py', name: 'FastAPI', role: 'Async Python APIs & caching', search: 'FastAPI' },
      { mark: 'Fb', name: 'Firebase', role: 'Auth, Cloud Functions & VAPID push', search: 'Firebase' },
      { mark: 'Nd', name: 'Node.js', role: 'Serverless & backend tooling', search: 'Node.js' },
      { mark: 'API', name: 'REST APIs', role: 'Groww & Yahoo Finance feeds', search: 'REST APIs' }
    ],
    application: 'StockSense AI APIs & Workflow Pro Cloud Functions', sceneLabel: 'APIS / CLOUD FUNCTIONS / SYNC',
    layerIndexes: [1], detail: 'Inspect backend', next: 'Next: databases & storage'
  },
  {
    id: 'databases', name: 'Databases', number: '03', accent: '#7af0cb',
    heading: ['DATA', 'BASES.'], eyebrow: 'The persistence layer',
    tagline: 'Make information work harder.',
    description: 'Relational storage, real-time NoSQL sync, local browser persistence, and data analytics.',
    groups: [
      { label: 'Data & storage', items: ['PostgreSQL', 'Firestore', 'IndexedDB', 'SQL'] },
      { label: 'Analytics & CI/CD', items: ['Tableau', 'Excel', 'GitHub Actions'] }
    ],
    highlights: [
      { mark: 'PG', name: 'PostgreSQL', role: 'Relational data & watchlists', search: 'PostgreSQL' },
      { mark: 'Fs', name: 'Firestore', role: 'Real-time cloud sync', search: 'Firestore' },
      { mark: 'IDB', name: 'IndexedDB', role: 'Offline-first local persistence', search: 'IndexedDB' },
      { mark: 'Tb', name: 'Tableau', role: 'Interactive KPI & sales dashboards', search: 'Tableau' }
    ],
    application: 'StockSense AI, Workflow Pro & Deloitte KPI analysis', sceneLabel: 'STORAGE / SYNC / ANALYTICS',
    layerIndexes: [3, 4], detail: 'Inspect databases', next: 'Next: applied AI'
  },
  {
    id: 'ai', name: 'AI', number: '04', accent: '#8cf0b0',
    heading: ['APPLIED', 'AI.'], eyebrow: 'The intelligence layer',
    tagline: 'Turn agents into action.',
    description: 'Planner–executor voice assistants, LangChain multi-agent pipelines, and cloud or local LLM inference.',
    groups: [
      { label: 'Models & inference', items: ['Google Gemini API', 'Groq', 'Ollama', 'Whisper'] },
      { label: 'Orchestration', items: ['AI Agents', 'LangChain', 'Python'] }
    ],
    highlights: [
      { mark: 'AG', name: 'AI Agents', role: 'Planner–executor task queues', search: 'AI Agents' },
      { mark: 'LC', name: 'LangChain', role: 'Sentiment, technical & prediction agents', search: 'LangChain' },
      { mark: 'G', name: 'Gemini API', role: 'Live voice & multimodal tasks', search: 'Gemini' },
      { mark: 'OL', name: 'Ollama', role: 'Offline local LLM execution', search: 'Ollama' }
    ],
    application: 'FRIDAY Desktop Assistant & StockSense AI', sceneLabel: 'AGENTS / VOICE / INFERENCE',
    layerIndexes: [2], detail: 'Inspect AI', next: 'Next: explore the work'
  }
];

export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const smoothstep = (start, end, value) => {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
};

/** Hold each chapter for reading, then use the last 45% to travel to the next. */
export function positionForProgress(progress, count = STACK_CHAPTERS.length) {
  const raw = clamp(progress) * count;
  const chapter = Math.min(count - 1, Math.floor(raw));
  return Math.min(count - 1, chapter + smoothstep(0.55, 1, raw - chapter));
}

export function progressForChapter(index, count = STACK_CHAPTERS.length) {
  return index === 0 ? 0 : (clamp(index, 0, count - 1) + 0.15) / count;
}
