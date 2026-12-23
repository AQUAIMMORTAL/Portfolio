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
    "githubUrl": "https://github.com/Ankit-8081"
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
    "githubUrl": "https://github.com/Ankit-8081"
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
    "liveUrl": "https://github.com/Ankit-8081",
    "githubUrl": "https://github.com/Ankit-8081"
  }
];
