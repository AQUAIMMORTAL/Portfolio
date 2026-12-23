/**
 * techStackLayers.js
 * Visual and architectural configuration for the 3D WebGL exploded view.
 */
export const TECH_STACK_LAYERS = [
  {
    id: "layer-client",
    index: 0,
    number: "01",
    title: "Client & UI Experience Layer",
    subtitle: "Reactive Web, Offline PWAs & Desktop Interfaces",
    badge: "Frontend",
    colorHex: 0x10b981,
    accentColor: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    technologies: ["React", "JavaScript", "HTML", "CSS", "PyQt6", "IndexedDB"],
    metrics: {
      offlineSync: "IndexedDB + Firebase",
      desktopUi: "PyQt6",
      webUi: "React + PWA"
    },
    description: "Responsive web interfaces, offline-first Progressive Web Apps with IndexedDB, and desktop voice assistant UIs built with PyQt6.",
    projects: [
      {
        name: "StockSense AI Frontend",
        role: "Full-Stack Developer",
        details: "Built watchlists, price alerts, stock screener, and market news views in React."
      },
      {
        name: "Workflow Pro PWA",
        role: "Frontend & PWA Engineer",
        details: "Built an offline-first task management PWA with IndexedDB and a weekly analytics dashboard."
      },
      {
        name: "FRIDAY Desktop UI",
        role: "Desktop Application Developer",
        details: "Created a PyQt6 desktop interface with wake-word voice interaction, image generation, and PDF handling."
      }
    ],
    codeSnippet: `// Offline-first PWA task sync (Workflow Pro)
async function saveTaskOfflineFirst(task) {
  await idb.put('tasks', task);
  if (navigator.onLine) {
    await firestore.collection('tasks').doc(task.id).set(task);
  }
}`
  },
  {
    id: "layer-api",
    index: 1,
    number: "02",
    title: "API Gateway & Cloud Backend",
    subtitle: "FastAPI Services, Cloud Functions & Market Feeds",
    badge: "Backend",
    colorHex: 0x34d399,
    accentColor: "#34d399",
    glowColor: "rgba(52, 211, 153, 0.4)",
    technologies: ["FastAPI", "Python", "Node.js", "Firebase Cloud Functions", "REST APIs"],
    metrics: {
      marketFeeds: "Groww & Yahoo Finance",
      caching: "In-Memory Cache",
      pushAlerts: "VAPID Cloud Functions"
    },
    description: "Asynchronous Python FastAPI backends, Firebase Cloud Functions for VAPID push notifications, and external market API integrations.",
    projects: [
      {
        name: "StockSense AI Backend",
        role: "Backend Engineer",
        details: "Integrated Indian and US market data via Groww and Yahoo Finance APIs with in-memory caching."
      },
      {
        name: "Workflow Pro Cloud Functions",
        role: "Cloud & Backend Developer",
        details: "Implemented VAPID push notifications and real-time Firebase synchronization."
      }
    ],
    codeSnippet: `# FastAPI Market Data Endpoint (StockSense AI)
from fastapi import FastAPI

app = FastAPI(title="StockSense AI API")

@app.get("/api/stocks/{symbol}")
async def get_stock_quote(symbol: str):
    return await market_service.get_cached_quote(symbol)`
  },
  {
    id: "layer-ai",
    index: 2,
    number: "03",
    title: "AI Agents & LLM Orchestrator",
    subtitle: "Planner–Executor & Multi-Agent Pipelines",
    badge: "AI / LLM & Agents",
    colorHex: 0x00ff88,
    accentColor: "#00ff88",
    glowColor: "rgba(0, 255, 136, 0.4)",
    technologies: ["LangChain", "AI Agents", "Google Gemini API", "Groq", "Ollama", "Whisper"],
    metrics: {
      agentPattern: "Planner–Executor",
      cloudVoice: "Gemini Live API",
      localLlm: "Ollama / LM Studio"
    },
    description: "Structured AI agent workflows spanning planner–executor task queues in FRIDAY and sentiment, technical, and prediction agents in StockSense AI.",
    projects: [
      {
        name: "FRIDAY — Desktop AI Assistant",
        role: "AI Systems Developer",
        details: "Designed a planner–executor agent architecture with error handling, task queue, Gemini Live API, and an offline Ollama/Whisper variant."
      },
      {
        name: "StockSense AI Multi-Agent Pipeline",
        role: "AI / LangChain Developer",
        details: "Structured sentiment, technical, and prediction agents using LangChain and Groq."
      }
    ],
    codeSnippet: `# Planner-Executor & Multi-Agent Orchestration
from langchain_core.prompts import ChatPromptTemplate

agent_prompt = ChatPromptTemplate.from_template(
    "Analyze market sentiment and technicals for {symbol} using retrieved context."
)`
  },
  {
    id: "layer-vector",
    index: 3,
    number: "04",
    title: "Data Analytics & Visualization",
    subtitle: "KPI Pre-Processing & Interactive Dashboards",
    badge: "Data & Analytics",
    colorHex: 0x059669,
    accentColor: "#059669",
    glowColor: "rgba(5, 150, 105, 0.4)",
    technologies: ["Python", "Excel", "Tableau", "SQL"],
    metrics: {
      recordsAnalyzed: "5,000+ Records",
      simulation: "Deloitte Australia",
      dashboard: "Interactive Tableau"
    },
    description: "Cleaning and pre-processing datasets with Python and Excel to surface client KPIs and visualize sales trends in interactive Tableau dashboards.",
    projects: [
      {
        name: "Deloitte Australia Data Analytics Simulation",
        role: "Data Analytics Virtual Intern (Forage)",
        details: "Analyzed 5,000+ records to identify KPIs for a client review and built an interactive Tableau sales dashboard."
      }
    ],
    codeSnippet: `-- Client KPI Aggregation
SELECT region, SUM(revenue) AS total_sales, COUNT(*) AS orders
FROM sales_records
GROUP BY region
ORDER BY total_sales DESC;`
  },
  {
    id: "layer-db",
    index: 4,
    number: "05",
    title: "Relational & Offline-First Storage",
    subtitle: "PostgreSQL, Firestore & IndexedDB",
    badge: "Data Layer",
    colorHex: 0x6ee7b7,
    accentColor: "#6ee7b7",
    glowColor: "rgba(110, 231, 183, 0.4)",
    technologies: ["PostgreSQL", "Firestore", "IndexedDB", "SQL"],
    metrics: {
      relational: "PostgreSQL",
      realtime: "Cloud Firestore",
      offline: "IndexedDB"
    },
    description: "Relational persistence with PostgreSQL alongside real-time Firestore and offline IndexedDB storage for uninterrupted client-side workflows.",
    projects: [
      {
        name: "StockSense AI Persistence",
        role: "Database Developer",
        details: "Managed watchlists, alerts, and screener data in PostgreSQL."
      },
      {
        name: "Workflow Pro Sync Storage",
        role: "Full-Stack Developer",
        details: "Combined IndexedDB offline caching with Firebase Firestore real-time synchronization."
      }
    ],
    codeSnippet: `-- PostgreSQL Watchlist Schema
CREATE TABLE IF NOT EXISTS watchlists (
    id SERIAL PRIMARY KEY,
    symbol VARCHAR(20) NOT NULL,
    target_price NUMERIC(12, 2),
    created_at TIMESTAMP DEFAULT NOW()
);`
  },
  {
    id: "layer-devops",
    index: 5,
    number: "06",
    title: "CI/CD, Security & Core CS",
    subtitle: "GitHub Actions, NIST / ISO 27001 & Algorithms",
    badge: "Engineering & CS",
    colorHex: 0x34d399,
    accentColor: "#34d399",
    glowColor: "rgba(52, 211, 153, 0.4)",
    technologies: ["Git", "GitHub", "GitHub Actions", "Data Structures & Algorithms", "Operating Systems", "DBMS"],
    metrics: {
      dsaSolved: "300+ Problems",
      dsaRating: "1500+ Rated",
      security: "NIST & ISO 27001"
    },
    description: "Automated GitHub Actions CI/CD workflows, enterprise threat controls aligned with NIST and ISO 27001, and strong CS fundamentals.",
    projects: [
      {
        name: "TCS Cybersecurity Analyst Simulation",
        role: "Cybersecurity Virtual Intern (Forage)",
        details: "Identified system vulnerabilities in an enterprise threat simulation and authored a security advisory aligned with NIST and ISO 27001."
      }
    ],
    codeSnippet: `# GitHub Actions CI/CD Workflow (Workflow Pro)
name: Deploy PWA
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4`
  }
];
