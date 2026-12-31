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
      "Design and build LLM services across three products: financial document extraction, a no-code AI platform and page generation. The work covers retrieval, validation, evaluation and reliability, and the FastAPI services around them.",
    achievements: [
      "AI Smart Scanner: built a document service for receipts, bank statements and tax forms that checks the arithmetic and uses an LLM only as a fallback.",
      "GeethAI: built a tested prototype for no-code AI apps, with three execution modes: chat, tool-calling agents and deterministic flows.",
      "GeethAI: designed an AI step that has to quote its source. Code verifies each quote and downgrades claims it can't find.",
      "GeethAI: implemented human confirmation for risky agent actions with atomic, expiring claims in MongoDB, so that simultaneous confirmations run a tool only once.",
      "GeethAI: fixed cross-tenant and concurrency faults with regression tests against a real MongoDB, within a suite of 925 automated tests.",
      "Maya: built hybrid retrieval (dense embeddings + BM25, fused with Reciprocal Rank Fusion) for page generation. Found a silent parsing fault in it, and raised recall from 0.50 to 0.82 offline with a new design.",
      "Maya: delivered streaming page generation that stops when the client disconnects, and chat editing with undo, redo and revert.",
    ],
    projectSlugs: ["ai-smart-scanner", "geethai-platform", "maya"],
  },
];
