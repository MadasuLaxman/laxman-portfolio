import type { ExperienceRole } from "./types";

// Reverse chronological order. Add new roles at the top.
export const experience: ExperienceRole[] = [
  {
    company: "Geeth LLC",
    role: "AI/ML Engineer",
    location: "Waukesha, WI, United States",
    workMode: "Remote",
    start: "Dec 2024",
    end: "Present",
    startISO: "2024-12",
    summary:
      "Design and build LLM platforms across three products: retrieval and generation pipelines, provider-agnostic model orchestration, reliability infrastructure, OCR-based document extraction, and the FastAPI services and Streamlit interfaces around them.",
    achievements: [
      "Lifted structure validity from 33% to 100% and component correctness from 98.8% to 100% with a multi-stage RAG pipeline (planner, grounded generator, validator, self-repair, quality scorer), measured on a 12-page evaluation set.",
      "Eliminated hallucinated component types with hybrid retrieval (dense embeddings + BM25, fused via Reciprocal Rank Fusion) over a 154-component knowledge base.",
      "Built provider-agnostic LLM layers with adapters for 6 providers: cross-provider fallback with per-stage token and cost accounting in Maya, and configuration-only model swaps in GeethAI.",
      "Built reliability features from scratch for GeethAI, a tested prototype (circuit breaker, time limits, MongoDB-backed locks, duplicate-request checks), within a suite of 925 automated tests.",
      "Enforced the tenant filter in a database wrapper on key run paths, with isolation tests against a real MongoDB.",
      "Traced missed tool calls in multi-turn agent conversations to tool results that weren't saved between turns, and carried them into later turns.",
      "Built a hybrid OCR pipeline that extracts totals, vendors and line items from financial documents without LLM calls, with a local-first LLM fallback for non-standard layouts.",
    ],
    projectSlugs: ["maya", "geethai-platform", "ai-smart-scanner"],
  },
];
