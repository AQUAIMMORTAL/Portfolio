// Project catalog grounded in Ankit Raj's resume.
export const PROJECTS_DATA = [
  {
    "id": "friday-assistant",
    "title": "FRIDAY",
    "tagline": "Desktop AI Assistant with planner–executor agents and offline LLM support.",
    "category": "Desktop AI & Voice Agents",
    "badge": "AI Agent System",
    "accentColor": "#70dfa1",
    "overview": "A Python and PyQt6 desktop voice assistant featuring wake-word detection, persistent memory, image generation, and PDF handling, powered by Gemini Live API as well as an offline local LLM variant.",
    "challenge": "Deliver a responsive desktop AI assistant that can execute multi-step tasks reliably while supporting both cloud live voice APIs and fully offline local execution.",
    "solution": "Designed a planner–executor agent architecture with structured error handling and a task queue, alongside an offline variant using local LLMs (Ollama/LM Studio), Whisper speech-to-text, and text-to-speech.",
    "technologies": [
      "Python",
      "PyQt6",
      "Gemini Live API",
      "Ollama",
      "Whisper",
      "LM Studio"
    ],
    "highlights": [
      "Built a voice assistant with wake-word detection, memory, image generation, and PDF handling.",
      "Designed a planner–executor agent architecture with error handling and a task queue.",
      "Created an offline variant using local LLMs (Ollama/LM Studio), speech-to-text, and text-to-speech."
    ],
    "metrics": {
      "architecture": "Planner–Executor",
      "modes": "Cloud & Offline",
      "interface": "PyQt6 + Voice"
    },
    "liveUrl": null,
    "githubUrl": "https://github.com/Ankit-8081/Friday"
  },
  {
    "id": "stocksense-ai",
    "title": "StockSense AI",
    "tagline": "Stock Monitoring & Prediction Platform with multi-agent LangChain analysis.",
    "category": "Full-Stack & Multi-Agent AI",
    "badge": "Full-Stack AI Platform",
    "accentColor": "#70dfa1",
    "overview": "A full-stack stock monitoring and prediction platform built with React, FastAPI, PostgreSQL, LangChain, and Groq, featuring watchlists, alerts, a stock screener, and market news.",
    "challenge": "Combine real-time Indian and US market data with structured multi-agent financial analysis in a unified, low-latency web application.",
    "solution": "Scaffolded a full-stack React and FastAPI platform backed by PostgreSQL, structured specialized sentiment, technical, and prediction agents with LangChain and Groq, and integrated Groww and Yahoo Finance APIs with in-memory caching.",
    "technologies": [
      "React",
      "FastAPI",
      "PostgreSQL",
      "LangChain",
      "Groq",
      "Python",
      "REST APIs"
    ],
    "highlights": [
      "Designed and scaffolded a full-stack platform with watchlists, alerts, a screener, and news.",
      "Structured sentiment, technical, and prediction agents with LangChain.",
      "Integrated Indian and US market data through Groww and Yahoo Finance APIs, with in-memory caching."
    ],
    "metrics": {
      "markets": "Indian & US",
      "agents": "3 LangChain Agents",
      "caching": "In-Memory"
    },
    "liveUrl": null,
    "githubUrl": "https://github.com/Ankit-8081/StockSense-AI"
  },
  {
    "id": "workflow-pro",
    "title": "Workflow Pro",
    "tagline": "Offline-first Task Management PWA with real-time Firebase sync and push alerts.",
    "category": "Offline-First PWA & Cloud",
    "badge": "Progressive Web App",
    "accentColor": "#7af0cb",
    "overview": "An offline-first task management Progressive Web App built with JavaScript, IndexedDB, Firebase, and Cloud Functions, featuring real-time synchronization, VAPID push notifications, and a weekly analytics dashboard.",
    "challenge": "Ensure seamless task management even when offline, while keeping data synchronized across devices and delivering timely push reminders.",
    "solution": "Implemented local-first storage with IndexedDB paired with Firebase real-time sync, added VAPID push notifications via Cloud Functions, built a weekly analytics dashboard, and automated deployments with GitHub Actions CI/CD.",
    "technologies": [
      "JavaScript",
      "Firebase",
      "Cloud Functions",
      "IndexedDB",
      "Firestore",
      "GitHub Actions"
    ],
    "highlights": [
      "Built an offline-first PWA with IndexedDB and Firebase real-time sync.",
      "Added VAPID push notifications via Cloud Functions, a weekly analytics dashboard, and GitHub Actions CI/CD."
    ],
    "metrics": {
      "storage": "IndexedDB + Firestore",
      "notifications": "VAPID Push",
      "cicd": "GitHub Actions"
    },
    "liveUrl": "https://ankit-8081.github.io/Workflow-Pro/",
    "githubUrl": "https://github.com/Ankit-8081/Workflow-Pro"
  },
  {
    "id": "elevate-ai",
    "title": "Elevate AI",
    "tagline": "AI-powered career command center with resume intelligence, interview simulation, and job aggregation.",
    "category": "Full-Stack & Multi-Agent AI",
    "badge": "AI Career Platform",
    "accentColor": "#9d8df1",
    "overview": "An end-to-end AI career platform built with React, Vite, FastAPI, LangChain, LangGraph, and Neon PostgreSQL—combining resume skill-gap analysis, roadmap generation, video interview simulation, AI resume building, and multi-platform job discovery.",
    "challenge": "Unify fragmented career tools—resume parsing, skill-gap diagnostics, mock interviews, and job search—into one cohesive, context-aware system.",
    "solution": "Architected a modular React and FastAPI client-server platform backed by Neon PostgreSQL and JWT/bcrypt authentication, orchestrating Groq, Gemini, Tavily, Apify, and SerpAPI via LangChain and LangGraph.",
    "technologies": [
      "React",
      "Vite",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "PostgreSQL",
      "Groq",
      "Gemini"
    ],
    "highlights": [
      "Built a Resume Intelligence Engine and Career Dashboard with market readiness scoring and skill-gap analysis.",
      "Implemented a video-based AI Interview Simulator, conversational AI Resume Builder, and Roadmap Generator.",
      "Integrated multi-platform job aggregation (Apify, SerpAPI) and a social layer with leaderboards and messaging."
    ],
    "metrics": {
      "ai": "LangChain + LangGraph",
      "database": "Neon PostgreSQL",
      "deployment": "Vercel + Render"
    },
    "liveUrl": "https://elevate-ai-one.vercel.app",
    "githubUrl": "https://github.com/Ankit-8081/Elevate-AI"
  },
  {
    "id": "finance-tracker",
    "title": "FinanceTracker",
    "tagline": "Encrypted browser-based personal finance PWA with bank statement import and Gemini AI assistant.",
    "category": "Offline-First PWA & FinTech",
    "badge": "Encrypted Finance PWA",
    "accentColor": "#f0b86e",
    "overview": "A personal finance Progressive Web App running in the browser with Firebase Auth, client-side AES-GCM encryption, Indian bank statement import (PDF/Excel/CSV), deep-dive analytics charts, budget planning, and a Gemini 2.0 Flash AI assistant.",
    "challenge": "Deliver rich financial analytics, multi-bank statement parsing, and AI-assisted budgeting while ensuring sensitive transaction data stays encrypted on the client.",
    "solution": "Implemented AES-GCM client-side encryption before Firebase sync, smart deduplicating parsers for SBI, HDFC, ICICI, Axis, and other Indian banks, interactive spending/net-worth charts, and a Gemini 2.0 Flash chat and action assistant.",
    "technologies": [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Firebase",
      "PWA",
      "Gemini AI",
      "AES-GCM"
    ],
    "highlights": [
      "Added client-side AES-GCM encryption with Firebase Auth and offline-capable PWA support across 180+ currencies.",
      "Built statement importers with smart deduplication for SBI (PDF/Excel), HDFC, ICICI, Axis, Kotak, and more.",
      "Created an Analytics suite (Monthly Trends, Day-of-Week Heatmap, Net Worth) and a Gemini 2.0 Flash AI Finance Assistant."
    ],
    "metrics": {
      "security": "AES-GCM + Firebase",
      "currencies": "180+ Supported",
      "assistant": "Gemini 2.0 Flash"
    },
    "liveUrl": "https://ankit-8081.github.io/Finance-Tracker/",
    "githubUrl": "https://github.com/Ankit-8081/Finance-Tracker"
  },
  {
    "id": "health-consultation-platform",
    "title": "Health Consultation Platform",
    "tagline": "Role-based healthcare consultation system with slot booking, medical records, and secure messaging.",
    "category": "Enterprise Java & Security",
    "badge": "Role-Based Healthcare",
    "accentColor": "#6ed4c8",
    "overview": "A layered Java 17, Jakarta Servlet/JSP, and MySQL 8 healthcare consultation platform connecting patients, verified doctors, and administrators—covering appointment booking with row locking, prescriptions, health records, and secure messaging.",
    "challenge": "Prevent double-booking and enforce strict role-based privacy across patients, doctors, and admins while maintaining an auditable clinical workflow.",
    "solution": "Engineered a layered Filter → Servlet → Service → DAO architecture on Tomcat 10.1 and MySQL 8 with BCrypt hashing, CSRF protection, login lock-out, PreparedStatements, transactional slot booking, and 190+ unit tests.",
    "technologies": [
      "Java",
      "Jakarta Servlet",
      "JSP",
      "MySQL",
      "Tomcat",
      "JDBC",
      "JUnit 5"
    ],
    "highlights": [
      "Implemented role-separated workflows for patients, doctors (with admin verification), and platform administrators.",
      "Enforced security with BCrypt, CSRF filter, 5-attempt login lock-out, role URL filtering, and an audit log.",
      "Added transactional appointment booking with row locking, background reminder threads, and 190+ unit tests."
    ],
    "metrics": {
      "stack": "Java 17 + Tomcat 10.1",
      "database": "MySQL 8 (JDBC)",
      "testing": "190+ Unit Tests"
    },
    "liveUrl": null,
    "githubUrl": "https://github.com/Ankit-8081/Health-Consultation-Platform"
  }
];
