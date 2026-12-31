import type { Project } from "./types";

// Featured projects, in display order. All of them are proprietary work at
// Geeth LLC, so `links` stays empty until a public URL actually exists.
// Numbers were checked against each project's code or stored test results, and
// `evidence` says what they don't show.
export const projects: Project[] = [
  {
    slug: "ai-smart-scanner",
    name: "AI Smart Scanner",
    kind: "Finance Application",
    company: "Geeth LLC",
    role: "AI/ML Engineer",
    summary:
      "A document-intelligence service that reads receipts, bank statements, W-2s and 1099s, and checks that the numbers add up before anyone relies on them. OCR and layout rules come first, and an LLM is only a fallback. It runs on a development server.",
    problem:
      "Software can read a receipt in seconds, but bookkeeping needs the right number, not a likely one. Documents arrive as scans, photos and PDFs in many layouts, and a wrong total that looks right ends up in a tax return.",
    audience: "Users who need to review, correct and store financial records extracted from their documents.",
    stack: [
      "Python",
      "FastAPI",
      "PaddleOCR",
      "OpenCV",
      "pdfplumber",
      "PyMuPDF",
      "LangChain",
      "Groq",
      "MongoDB",
      "Amazon S3",
      "Streamlit",
      "Docker",
      "GitHub Actions",
    ],
    highlights: [
      "Rules first: OCR and layout rules read the document, and an LLM corrects a receipt only when its numbers don't add up or a key field is missing.",
      "Bank-statement parser built around exact balance checks: opening balance plus transactions has to equal the closing balance.",
      "Printed values win over the model's, and a total that isn't on the receipt goes to a person for review.",
    ],
    metricsLabel: "Scope",
    metrics: [
      { value: "4", label: "Document types", context: "Receipts, bank statements, W-2, 1099 variants" },
      { value: "3", label: "Extraction engines", context: "PaddleOCR, PyMuPDF, pdfplumber" },
      { value: "5", label: "LLM provider adapters", context: "Used as a fallback to the rules" },
      { value: "1,900+", label: "Automated tests", context: "Whole suite, December 2026" },
    ],
    requirements: [
      "Handle receipts, bank statements, W-2s and Form 1099 variants.",
      "Extract totals, vendors and line items deterministically wherever possible.",
      "Call an LLM only when the rules and checks aren't enough.",
      "Never count the same file twice.",
      "Classify transactions with transparent rules.",
      "Send doubtful results to a person for review, with the reason.",
    ],
    diagram: {
      title: "Extraction pipeline",
      nodes: [
        { kind: "io", label: "Financial document", detail: "Receipt, bank statement, W-2 or 1099 variant." },
        { label: "Engine selection", detail: "Uses a PDF's text layer when there is one, and OCR for scans and photos." },
        { label: "OCR & PDF parsing", detail: "PaddleOCR, PyMuPDF or pdfplumber." },
        {
          label: "Field mapping",
          detail: "Coordinate-level mapping of totals, vendors and line items, followed by arithmetic checks.",
          input: {
            label: "LLM fallback",
            detail: "Corrects a receipt when its checks fail or a key field is missing; optional for other documents. Adapters for OpenAI, Gemini, Groq, Ollama and DeepSeek.",
          },
        },
        {
          label: "Transaction classifier",
          detail: "Rule-based logic plus weighted fuzzy scoring.",
        },
        { label: "Review", detail: "Doubtful results are marked for a person, with the reason shown." },
        { kind: "io", label: "MongoDB", detail: "Extracted records are stored through the API." },
      ],
      layers: [
        {
          label: "Checks",
          items: ["Arithmetic checks", "Duplicate check", "Review reasons"],
          detail: "Amounts have to agree with each other. If they don't, a model may correct the draft or a person reviews it.",
        },
        {
          label: "Services",
          items: ["FastAPI", "Streamlit", "LangChain", "Docker"],
          detail: "API, internal review tool, LLM integration and containers.",
        },
      ],
    },
    decisions: [
      {
        title: "Deterministic extraction first, LLM as fallback",
        body: "OCR with coordinate-level field mapping is reproducible and cheap. An LLM steps in for a receipt only when the rules aren't enough.",
        tradeoff: "Layout rules need maintaining per document type; the LLM fallback covers the long tail.",
      },
      {
        title: "Automatic engine selection",
        body: "Digital PDFs carry a text layer that PyMuPDF and pdfplumber can read directly; scans and photos need OCR with PaddleOCR. Choosing per document avoids running OCR where it isn't needed.",
        tradeoff: "Three engines to integrate and keep consistent in their output format.",
      },
      {
        title: "A hosted model for the fallback",
        body: "Local models were too slow on the CPU, so the fallback uses a hosted one. Adapters for 5 providers keep the pipeline from depending on a single vendor.",
        tradeoff: "Text sent to the fallback goes to an outside provider, which is one reason the rules run first.",
      },
      {
        title: "Rules and fuzzy scoring for categories",
        body: "A rule-based classifier is transparent and works without labeled training data. An earlier version also learned from user corrections, but many of the learned words were wrong, so that part was cut back.",
        tradeoff: "Unknown merchants need a new rule or a model's help.",
      },
    ],
    validation: [
      { title: "Arithmetic checks", body: "A receipt's amounts have to agree with its total, and a statement's opening balance plus its transactions has to equal the closing balance." },
      { title: "Human review step", body: "A receipt that still fails its total check is marked for review, with the reason shown." },
      { title: "1,900+ automated tests", body: "Cover the extraction rules, the checks, duplicate handling and the job queue." },
      { title: "Failure test", body: "A worker was killed partway through a batch of 12 jobs, and none were lost. The job queue is tested but not deployed yet." },
    ],
    evidence: [
      {
        metric: "4 document types, 3 extraction engines, 5 LLM adapters",
        measures: "The scope of what the service handles and integrates.",
        doesNotShow: "Extraction accuracy; no accuracy figure is published here. Of the 5 adapters, only Groq has recorded measurements.",
      },
      {
        metric: "1,900+ automated tests",
        measures: "That the parts behave as designed under test.",
        doesNotShow: "Usage or production load. The service runs on a development server.",
      },
    ],
    contributions: [
      "Built the FastAPI service that extracts receipts, bank statements, W-2 and 1099 forms with OCR and layout rules, and calls an LLM on receipts only when the numbers fail their checks.",
      "Rewrote bank-statement parsing around exact balance checks, with a parser that recognises the layout and reads columns by position.",
      "Designed the merge of rules and LLM output so that printed values win and a total not found on the receipt goes to review.",
      "Developed receipt-to-bank matching and rule-based categories with weighted fuzzy scoring, returning a reason with each match.",
      "Implemented a duplicate registry and a MongoDB job queue with leases, retries and crash recovery.",
    ],
    links: [],
    confidential: true,
  },
  {
    slug: "geethai-platform",
    name: "GeethAI",
    kind: "AI Application & Agent Platform",
    company: "Geeth LLC",
    role: "AI/ML Engineer",
    summary:
      "A tested prototype of a multi-tenant platform where non-engineers build and publish AI applications as chat assistants, tool-calling agents or deterministic flows. AI claims have to quote their source, and a person confirms risky actions.",
    problem:
      "Small teams want AI to help with repeated decisions, such as checking documents against a list. They can't hire engineers for it, and they can't accept an answer without a reason. On a shared platform, one tenant's agent must also never reach another tenant's data.",
    audience: "Non-engineers who want to build and publish their own AI applications.",
    stack: ["Python", "FastAPI", "MongoDB", "Streamlit", "LLMs", "AI agents", "Tool calling", "Multi-tenant architecture"],
    highlights: [
      "Three execution modes on one platform (chat, tool-calling agents and deterministic flows), with an AI builder that drafts workflows from a description.",
      "An AI step that has to quote the document. Code checks each quote and downgrades any claim whose quote it can't find.",
      "Human confirmation for risky agent actions: the exact action is stored, and one confirmation runs it once, even if two people click.",
    ],
    metricsLabel: "Verified figures",
    metrics: [
      { value: "3", label: "Execution modes", context: "Chat, agents, flows" },
      { value: "6", label: "LLM provider adapters", context: "Run live with Gemini, Groq and Ollama" },
      { value: "925", label: "Automated tests", context: "Whole suite, December 2026" },
      { value: "10", label: "Workflow step types", context: "Such as AI checks and human review" },
    ],
    requirements: [
      "Support conversational chat, tool-calling agents and deterministic flows on the same platform.",
      "Let each application change its model through configuration alone.",
      "Show the evidence for an AI claim, and ask a person before a risky action runs.",
      "Keep every tenant's data isolated, including from agents that call tools.",
      "Tolerate provider outages, duplicate requests and concurrent workers without corrupting state.",
    ],
    diagram: {
      title: "Platform architecture",
      nodes: [
        { kind: "io", label: "App builder", detail: "Non-engineers define an application without writing code." },
        { label: "App configuration", detail: "Execution mode, model and the tools the application may use." },
        {
          label: "Execution runtime",
          detail: "Runs the application in one of three modes: chat, tool-calling agent or deterministic flow.",
          input: {
            label: "Tool scoping",
            detail: "An agent can only call tools of its own workspace, narrowed by the application's tool list.",
          },
        },
        { label: "LLM abstraction", detail: "One interface with adapters for 6 providers; models swap through configuration." },
        { kind: "io", label: "Published AI app", detail: "The running application, available to its users." },
      ],
      layers: [
        {
          label: "Evidence & control",
          items: ["Quoted evidence", "Quote check in code", "Human review", "One-time confirmation"],
          detail: "The model has to quote the document, code looks for the quote, and a person makes the final decision.",
        },
        {
          label: "Reliability layer",
          items: ["Circuit breaker", "Retry / timeout policies", "Duplicate-request check", "Distributed locks"],
          detail: "Each part has automated tests. Some of them protect only certain run paths so far. Locks are backed by MongoDB.",
        },
        {
          label: "Tenant isolation",
          items: ["Database wrapper", "Tenant filter on key run paths", "MongoDB"],
          detail: "On key run paths, a wrapper adds the tenant filter to each query. Other code applies the filter itself.",
        },
        {
          label: "LLM providers",
          items: ["OpenAI", "Anthropic", "Gemini", "Groq", "DeepSeek", "Ollama"],
          detail: "Selected per application through configuration. Run live so far with Gemini, Groq and Ollama.",
        },
      ],
    },
    decisions: [
      {
        title: "The model quotes, code checks and counts",
        body: "A model's confidence says nothing about whether the text exists. Each positive answer needs a word-for-word quote, and ordinary code looks for it in the document. Code also does the counting, so the model can't award itself a score.",
        tradeoff: "A true claim with a slightly changed quote is lost.",
      },
      {
        title: "Ask a person first, and act only once",
        body: "Before a risky action, the exact tool and its inputs are stored and shown. One atomic database update claims the confirmation, so a double-click or a second tab can't run it twice.",
        tradeoff: "If the server stops right after the claim, the action isn't retried. A missed action is easier to put right than a double one.",
      },
      {
        title: "Tenant filter in a database wrapper on key run paths",
        body: "Where the wrapper is used, adding the filter centrally means a handler that forgets it can't leak another tenant's data.",
        tradeoff: "It protects only the code that goes through it, so isolation is also tested against a real MongoDB.",
      },
      {
        title: "Tools limited to the workspace and the application",
        body: "Agents act on behalf of a tenant, so they can reach only that workspace's tools. A workflow can use only the tools it lists.",
        tradeoff: "Narrowing an agent further takes an explicit tool list on its template.",
      },
      {
        title: "Distributed locks on MongoDB",
        body: "The platform already runs on MongoDB, so building locking on it stops two runs of the same workflow conversation from colliding, without adding a separate service.",
        tradeoff: "A general-purpose database isn't optimized for locking the way a dedicated lock store is.",
      },
      {
        title: "A circuit breaker and time limit around model calls",
        body: "A hung or failing provider shouldn't hold a request forever. Chat and agent calls stop after 120 seconds, and after repeated failures new calls are refused quickly.",
        tradeoff: "One breaker covers every provider in these modes, so one provider's outage can briefly block the others.",
      },
    ],
    validation: [
      { title: "925 automated tests", body: "Cover the whole platform, including the circuit breaker, locks and time limits, plus tenant isolation and simultaneous actions on a real MongoDB." },
      { title: "Tests that fail first", body: "In six recorded fixes from October 2026, 64 of 78 new tests failed on the old code and passed on the new one." },
    ],
    evidence: [
      {
        metric: "925 automated tests",
        measures: "That the platform's parts behave as designed under test.",
        doesNotShow: "Behavior under production load, or uptime. The platform is a prototype and is not in production.",
      },
      {
        metric: "3 of 7 expected tool calls missing",
        measures: "One simulated multi-turn conversation, before the fix.",
        doesNotShow: "A success rate, before or after the fix. One conversation is too small a sample, and the improvement hasn't been measured.",
      },
    ],
    story: {
      title: "Debugging an agent that forgot",
      problem: "Single requests worked, but follow-ups such as \"make milk 3\" failed. In one simulated conversation, 3 of 7 expected tool calls were missing.",
      cause: "Only the text of each turn was saved. Ids from tool results were lost, so later turns had nothing to act on.",
      fix: "Tool results are now saved with each turn and added to the next prompt. A later review found that the order of restored turns still needs a fix, and the improvement hasn't been measured yet.",
    },
    contributions: [
      "Developed the multi-tenant LLM application platform, a tested prototype with three execution modes: conversational chat, tool-calling agents and deterministic flows.",
      "Designed an AI workflow step whose answers must match a strict schema and quote the source. Code verifies each quote and downgrades claims it can't find.",
      "Implemented human confirmation for risky agent actions with atomic, expiring claims in MongoDB, so that simultaneous confirmations run a tool only once.",
      "Secured server calls to user-supplied URLs against SSRF and DNS rebinding by validating every address and connecting to the checked IP.",
      "Designed the provider-agnostic LLM abstraction with adapters for 6 providers, letting each application swap models purely through configuration.",
      "Built reliability features from scratch: a circuit breaker, time limits, MongoDB-backed locks and duplicate-request checks, covered by automated tests.",
      "Enforced the tenant filter in a database wrapper on key run paths, with isolation tests against a real MongoDB.",
      "Traced missed tool calls in multi-turn conversations to tool results that weren't saved between turns, and carried them into later turns.",
    ],
    links: [],
    confidential: true,
  },
  {
    slug: "maya",
    name: "Maya",
    kind: "AI Page Generation API",
    company: "Geeth LLC",
    role: "AI/ML Engineer",
    summary:
      "A tested prototype that turns a text prompt into a complete web page built from an in-house component library. The page can then be edited by chat.",
    problem:
      "Language models can write a web page in seconds, but as free HTML. A company with its own component library needs something stricter: a page made only of parts that exist, with options those parts accept.",
    audience: "People who describe a page instead of building it, and product teams that call the API.",
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "LangChain",
      "Gemini",
      "Groq",
      "ChromaDB",
      "BM25",
      "MongoDB",
      "Streamlit",
      "Docker",
      "GitHub Actions",
    ],
    highlights: [
      "Multi-stage pipeline that plans a page, retrieves matching components, writes each section, validates it and sends exact errors back for up to three repairs.",
      "Hybrid retrieval (ChromaDB + BM25, fused with Reciprocal Rank Fusion) over 128 components, with a labelled test set for recall and ranking.",
      "Streaming generation that stops when the client leaves, and chat editing with undo, redo and revert.",
    ],
    metricsLabel: "Offline test results",
    metrics: [
      { value: "128", label: "Components in the retrieval index", context: "All on the validator's allow-list" },
      { value: "0.50 → 0.82", label: "Retrieval recall, offline test", context: "124 sections; not switched on yet" },
      { value: "5 → 12 of 12", label: "Pages with a valid structure, prompt test", context: "After correcting the prompt rules" },
      { value: "464", label: "Automated tests", context: "Run in CI" },
    ],
    requirements: [
      "Every page is checked, and any remaining errors are returned with it.",
      "Only components from the library may appear, with options they accept.",
      "Progress streams to the client as it happens, and work stops if the client disconnects.",
      "A page can be edited by chat, with undo, redo and revert.",
      "Provider errors are handled by type: retry, switch provider, or stop with a clear message.",
      "Tokens are recorded for each stage, with an estimated cost.",
    ],
    diagram: {
      title: "Generation pipeline",
      nodes: [
        { kind: "io", label: "Prompt", detail: "For example \"a landing page for a dental clinic\"." },
        { label: "Planner", detail: "Chooses a design direction, then plans up to 8 sections." },
        {
          label: "Grounded generator",
          detail: "Writes one section at a time as JSON, knowing the earlier ones.",
          input: {
            label: "Hybrid retrieval",
            detail: "Dense embeddings + BM25, fused with Reciprocal Rank Fusion, over 128 components.",
          },
        },
        { label: "Validator", detail: "Ordinary code checks the structure, component types, options and icons against the library." },
        {
          label: "Self-repair",
          detail: "Sends the exact errors back to the model, then the section is validated again.",
          note: "Up to 3 repairs",
        },
        { label: "Quality scorer", detail: "After a final check of the whole page, a model rates it. Weak sections may be written again." },
        { kind: "io", label: "Page tree (JSON)", detail: "Marked as valid or not valid, with any remaining errors." },
      ],
      layers: [
        {
          label: "LLM provider layer",
          items: ["Gemini", "Groq", "Retries", "Circuit breaker", "Provider fallback"],
          detail: "One interface for every stage. Complete pages are recorded with Gemini and Groq. Adapters for other providers exist, with little or no live use.",
        },
        {
          label: "API & persistence",
          items: ["FastAPI", "MongoDB", "SSE streaming", "Version history"],
          detail: "Each change saves a version of the page, so any step can be undone.",
        },
      ],
    },
    decisions: [
      {
        title: "Hybrid retrieval instead of embeddings alone",
        body: "Component names are exact words, which BM25 matches well. A wish such as \"show recent orders\" shares no word with \"data table\", so that needs meaning. Reciprocal Rank Fusion joins the two rankings by position, because their scores aren't comparable.",
        tradeoff: "Two rankings to keep in step with the component library.",
      },
      {
        title: "Search suggests, the validator enforces",
        body: "Retrieval helps the model choose a component, but it doesn't stop the model from inventing one. An allow-list of 128 types does: anything else is an error the model has to fix.",
        tradeoff: "The list has to be rebuilt whenever the library changes.",
      },
      {
        title: "Section by section, with repair",
        body: "A whole page is one very long answer, and one mistake would mean writing all of it again. With sections, only the broken part is repaired.",
        tradeoff: "More model calls, and a page takes minutes. Token records for each stage keep that visible.",
      },
      {
        title: "Server-Sent Events for streaming",
        body: "Progress only flows from server to client, which SSE handles over plain HTTP. A keep-alive is sent during long silences, because many proxies cut quiet connections.",
        tradeoff: "A dropped stream can't be resumed. The client has to ask again.",
      },
    ],
    validation: [
      { title: "464 automated tests", body: "Run in CI without a network, using a stand-in for the model." },
      { title: "Retrieval test set", body: "Labelled queries measure recall and ranking quality. The page being tested is left out of the examples, so the score isn't flattered." },
      { title: "Prompt and validator test", body: "A 12-page test showed two bugs in the validator itself. With those fixed, corrected prompt rules raised valid pages from 5 to 12 of 12." },
      { title: "Side-by-side comparison", body: "After 363 files were reorganized, the old and new versions ran next to each other, and 46 of 46 comparisons matched." },
    ],
    evidence: [
      {
        metric: "Valid structure: 5 → 12 of 12 pages",
        measures: "Whether the project's prompts and checks agree with each other. An AI coding agent wrote the pages from those prompts, and the same validator judged both rounds.",
        doesNotShow: "How the live pipeline performs. Too few complete live runs are recorded to give a rate.",
      },
      {
        metric: "Retrieval recall: 0.50 → 0.82",
        measures: "The share of section-specific components found, over 124 sections. Offline, with keyword search only.",
        doesNotShow: "Whether pages get better. The new retrieval stays switched off until it is compared live.",
      },
      {
        metric: "464 automated tests",
        measures: "That the parts behave as designed, with a stand-in for the model.",
        doesNotShow: "How a page looks when rendered. Automatic checks on rendered pages are planned.",
      },
    ],
    story: {
      title: "The model was reading half a sentence",
      problem: "The model kept choosing options that don't exist, although retrieval returned sensible components and reported no errors.",
      cause: "A parser had never matched its input, and a fallback hid it: each component's description was cut off after 400 characters.",
      fix: "In the redesign, search only chooses the component, and its options come from an exact list by name. Offline, recall rose from 0.50 to 0.82. The next step is a live comparison before it is switched on.",
    },
    contributions: [
      "Built the FastAPI service that plans a page, retrieves matching components, generates each section with an LLM, validates it and repairs it from exact errors.",
      "Implemented hybrid RAG retrieval over 128 components with ChromaDB, BM25 and Reciprocal Rank Fusion, plus a labelled test set for recall and ranking quality.",
      "Found that a silent parsing fault gave the model cut-off component facts, and designed an exact lookup with section-based search that raised recall from 0.50 to 0.82 in offline tests.",
      "Raised structure validity from 5 of 12 pages to 12 of 12 in a prompt test by correcting contradictory prompt rules, after fixing two bugs in the validator.",
      "Delivered streaming generation with keep-alive, limited buffering and cancellation on disconnect, and chat editing with undo, redo and revert.",
    ],
    links: [],
    confidential: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
