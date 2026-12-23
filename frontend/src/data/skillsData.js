export const PRODUCTION_CORE_STACK = [
  {
    "name": "Python",
    "icon": "🐍",
    "role": "AI Agents & FastAPI Backend",
    "domain": "AI & Backend"
  },
  {
    "name": "LangChain",
    "icon": "🦜",
    "role": "Multi-Agent & LLM Orchestration",
    "domain": "AI / LLM"
  },
  {
    "name": "FastAPI",
    "icon": "🚀",
    "role": "StockSense AI REST APIs",
    "domain": "Backend"
  },
  {
    "name": "React",
    "icon": "⚛️",
    "role": "Interactive Web Interfaces",
    "domain": "Frontend"
  },
  {
    "name": "PostgreSQL",
    "icon": "🐘",
    "role": "Relational Data & Queries",
    "domain": "Database"
  },
  {
    "name": "Firebase",
    "icon": "🔥",
    "role": "Auth, Firestore & Cloud Functions",
    "domain": "Cloud & Backend"
  },
  {
    "name": "Ollama & Gemini",
    "icon": "✨",
    "role": "Cloud & Local LLM Inference",
    "domain": "AI / LLM"
  },
  {
    "name": "GitHub Actions",
    "icon": "🤖",
    "role": "CI/CD Automation Pipelines",
    "domain": "DevOps & Tools"
  }
];

export const SKILLS_CATEGORIES = [
  {
    "id": "languages",
    "name": "Languages",
    "shortName": "Languages",
    "icon": "code",
    "emoji": "💻",
    "accent": "var(--primary-green)",
    "description": "Core programming and markup languages for AI systems, full-stack web apps, and competitive programming.",
    "skills": [
      {
        "name": "Python",
        "level": "Core",
        "percentage": 92,
        "bars": 4,
        "icon": "🐍",
        "tag": "AI Agents & FastAPI",
        "isCore": true
      },
      {
        "name": "JavaScript",
        "level": "Core",
        "percentage": 90,
        "bars": 4,
        "icon": "⚡",
        "tag": "React & Offline PWAs",
        "isCore": true
      },
      {
        "name": "C++",
        "level": "Proficient",
        "percentage": 88,
        "bars": 4,
        "icon": "⚙️",
        "tag": "DSA & Problem Solving",
        "isCore": true
      },
      {
        "name": "C",
        "level": "Proficient",
        "percentage": 82,
        "bars": 3,
        "icon": "🔧",
        "tag": "Systems & Core CS",
        "isCore": false
      },
      {
        "name": "Java",
        "level": "Proficient",
        "percentage": 80,
        "bars": 3,
        "icon": "☕",
        "tag": "OOP & Algorithms",
        "isCore": false
      },
      {
        "name": "SQL",
        "level": "Proficient",
        "percentage": 85,
        "bars": 3,
        "icon": "🗄️",
        "tag": "PostgreSQL & Queries",
        "isCore": true
      },
      {
        "name": "HTML",
        "level": "Proficient",
        "percentage": 90,
        "bars": 4,
        "icon": "🌐",
        "tag": "Semantic Web",
        "isCore": false
      },
      {
        "name": "CSS",
        "level": "Proficient",
        "percentage": 86,
        "bars": 3,
        "icon": "🎨",
        "tag": "Responsive Styling",
        "isCore": false
      }
    ]
  },
  {
    "id": "ai-llm",
    "name": "AI / LLM & Agents",
    "shortName": "AI / LLM & Agents",
    "icon": "cpu",
    "emoji": "🧠",
    "accent": "var(--green-neon)",
    "description": "Planner–executor agent architectures, multi-agent LangChain workflows, and cloud/local LLM inference.",
    "skills": [
      {
        "name": "AI Agents",
        "level": "Core",
        "percentage": 92,
        "bars": 4,
        "icon": "🤖",
        "tag": "Planner–Executor & Multi-Agent",
        "isCore": true
      },
      {
        "name": "LangChain",
        "level": "Core",
        "percentage": 90,
        "bars": 4,
        "icon": "🦜",
        "tag": "StockSense AI Agents",
        "isCore": true
      },
      {
        "name": "Google Gemini API",
        "level": "Core",
        "percentage": 90,
        "bars": 4,
        "icon": "✨",
        "tag": "Gemini Live API & FRIDAY",
        "isCore": true
      },
      {
        "name": "Groq",
        "level": "Proficient",
        "percentage": 85,
        "bars": 3,
        "icon": "⚡",
        "tag": "Low-Latency LLM Inference",
        "isCore": true
      },
      {
        "name": "Ollama",
        "level": "Proficient",
        "percentage": 86,
        "bars": 3,
        "icon": "🦙",
        "tag": "Offline Local LLMs & LM Studio",
        "isCore": true
      },
      {
        "name": "Whisper",
        "level": "Proficient",
        "percentage": 82,
        "bars": 3,
        "icon": "🎙️",
        "tag": "Speech-to-Text (FRIDAY)",
        "isCore": false
      }
    ]
  },
  {
    "id": "cloud-backend",
    "name": "Cloud & Backend",
    "shortName": "Cloud & Backend",
    "icon": "server",
    "emoji": "⚙️",
    "accent": "var(--primary-green)",
    "description": "Backend APIs, serverless cloud functions, authentication, and real-time web application services.",
    "skills": [
      {
        "name": "FastAPI",
        "level": "Core",
        "percentage": 90,
        "bars": 4,
        "icon": "🚀",
        "tag": "Async Python REST APIs",
        "isCore": true
      },
      {
        "name": "Firebase (Auth, Firestore, Cloud Functions)",
        "level": "Core",
        "percentage": 88,
        "bars": 4,
        "icon": "🔥",
        "tag": "Real-Time Sync & VAPID Push",
        "isCore": true
      },
      {
        "name": "Node.js",
        "level": "Proficient",
        "percentage": 84,
        "bars": 3,
        "icon": "🟢",
        "tag": "Backend & Tooling",
        "isCore": false
      },
      {
        "name": "REST APIs",
        "level": "Core",
        "percentage": 90,
        "bars": 4,
        "icon": "🔌",
        "tag": "Groww & Yahoo Finance Integrations",
        "isCore": true
      },
      {
        "name": "React",
        "level": "Core",
        "percentage": 88,
        "bars": 4,
        "icon": "⚛️",
        "tag": "StockSense AI Frontend",
        "isCore": true
      },
      {
        "name": "PyQt6",
        "level": "Proficient",
        "percentage": 82,
        "bars": 3,
        "icon": "🖥️",
        "tag": "FRIDAY Desktop UI",
        "isCore": false
      }
    ]
  },
  {
    "id": "databases-tools",
    "name": "Databases & Tools",
    "shortName": "Databases & Tools",
    "icon": "database",
    "emoji": "🗄️",
    "accent": "var(--green-neon)",
    "description": "Relational and NoSQL databases, offline browser storage, version control, CI/CD, and data analytics tools.",
    "skills": [
      {
        "name": "PostgreSQL",
        "level": "Core",
        "percentage": 88,
        "bars": 4,
        "icon": "🐘",
        "tag": "Relational Storage",
        "isCore": true
      },
      {
        "name": "Firestore",
        "level": "Core",
        "percentage": 86,
        "bars": 4,
        "icon": "🔥",
        "tag": "NoSQL Real-Time Sync",
        "isCore": true
      },
      {
        "name": "IndexedDB",
        "level": "Proficient",
        "percentage": 84,
        "bars": 3,
        "icon": "💾",
        "tag": "Offline-First PWA Storage",
        "isCore": false
      },
      {
        "name": "Git & GitHub",
        "level": "Core",
        "percentage": 90,
        "bars": 4,
        "icon": "🐙",
        "tag": "Version Control",
        "isCore": true
      },
      {
        "name": "GitHub Actions",
        "level": "Proficient",
        "percentage": 84,
        "bars": 3,
        "icon": "🤖",
        "tag": "CI/CD Workflows",
        "isCore": false
      },
      {
        "name": "Tableau",
        "level": "Proficient",
        "percentage": 82,
        "bars": 3,
        "icon": "📊",
        "tag": "Sales & KPI Dashboards",
        "isCore": false
      },
      {
        "name": "Excel",
        "level": "Proficient",
        "percentage": 85,
        "bars": 3,
        "icon": "📈",
        "tag": "Data Cleaning & KPI Analysis",
        "isCore": false
      },
      {
        "name": "VS Code",
        "level": "Core",
        "percentage": 92,
        "bars": 4,
        "icon": "💻",
        "tag": "Primary IDE",
        "isCore": false
      }
    ]
  },
  {
    "id": "core-cs",
    "name": "Core CS",
    "shortName": "Core CS",
    "icon": "layers",
    "emoji": "📐",
    "accent": "var(--primary-green)",
    "description": "Computer science fundamentals applied to algorithmic problem solving and system design.",
    "skills": [
      {
        "name": "Data Structures & Algorithms",
        "level": "Core",
        "percentage": 92,
        "bars": 4,
        "icon": "🧩",
        "tag": "300+ Solved · 1500+ Rated",
        "isCore": true
      },
      {
        "name": "Operating Systems",
        "level": "Proficient",
        "percentage": 84,
        "bars": 3,
        "icon": "🖥️",
        "tag": "Processes, Concurrency & Memory",
        "isCore": false
      },
      {
        "name": "Database Management Systems",
        "level": "Proficient",
        "percentage": 86,
        "bars": 3,
        "icon": "🗂️",
        "tag": "Indexing, Normalization & ACID",
        "isCore": false
      }
    ]
  }
];
