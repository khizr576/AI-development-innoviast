# 🤖 AI Usage Disclosure & Engineering Log

> **CodeGuard AI - Assignment 6: AI Product Hardening & Executive Showcase**  
> *Detailed log documenting AI-assisted software engineering workflows, prompt strategies, and code synthesis methodologies.*

---

## 1. Executive Summary of AI Tooling

During the development of **CodeGuard AI**, generative AI tools and LLM foundational models were used systematically across four primary phases:
1. **Architecture & Design System Specification:** Formulating the cyber-terminal dark mode aesthetic and component modularity.
2. **Component Synthesis & React Logic Implementation:** Generating typed React functional components, custom hooks, and state management.
3. **Data Hardening & Test Set Generation:** Structuring realistic multi-language code snippets containing OWASP Top 10 vulnerabilities (SQLi, Command Injection, Insecure Cryptography, Concurrency Race Conditions) along with remediated code patches.
4. **Documentation & Governance Artifact Generation:** Structuring executive reports (`README.md`, `prompt_log.md`, `risk_notes.md`).

---

## 2. Comprehensive AI Interaction Log

| Engineering Phase | Primary AI Tool / Model | Prompt / Task Objective | AI Output & Contribution | Developer Validation & Hardening Action |
| :--- | :--- | :--- | :--- | :--- |
| **Design System** | Gemini 3.6 Flash / Antigravity | "Define Tailwind CSS color tokens for a high-end cyber-terminal theme with deep obsidian backgrounds, neon cyan `#06b6d4`, electric violet `#8b5cf6`, and glassmorphism blurs." | Provided `tailwind.config.js` color scheme, radial glow background utilities, and custom scrollbar CSS rules. | Adjusted background blurs for low-power hardware performance; verified color contrast ratios for accessibility. |
| **Component Architecture** | Gemini 3.6 Flash | "Build a split-screen React code audit workspace where code editor is on the left and structured AI vulnerability cards with unified code diffs are on the right." | Synthesized `CodeAuditWorkspace.jsx` with line-numbered textarea, severity filters, and patch copy helpers. | Integrated interactive state, progress loading overlay, and error fallback handlers. |
| **Telemetry & Visuals** | Gemini 3.6 Flash | "Create an Executive Analytics view using Recharts for daily token usage, latency distribution, security score trends, and OWASP category pie charts." | Generated responsive Recharts implementations for `AreaChart`, `BarChart`, and `PieChart` with custom cyber dark tooltips. | Fixed Recharts parent container dimensions and responsive window resize listener bounds. |
| **Guardrails & Security** | Gemini 3.6 Flash | "Design a trust status bar component displaying real-time enterprise guardrail toggles for PII Masking, Secret Leakage, OWASP Filtering, and Injection Shields." | Synthesized `GuardrailsBar.jsx` with interactive badges and an expandable policy explanation drawer. | Tied guardrail toggle state into global application props and audit simulation logic. |
| **Feedback Loop (RLHF)** | Gemini 3.6 Flash | "Create a developer feedback modal triggered by thumbs-up / thumbs-down buttons to collect prompt refinement comments." | Built `FeedbackModal.jsx` featuring smooth modal transitions, comments logging, and confirmation toasts. | Added simulated asynchronous submission timeout and feedback array persistence. |
| **Documentation Synthesis** | Gemini 3.6 Flash | "Draft a Mermaid.js data flow architecture diagram showing source code pre-processing through PII scrubbers to LLM analysis and Recharts telemetry." | Generated clean GFM-compliant Mermaid diagram included in `README.md`. | Verified render compatibility on GitHub Markdown preview engines. |

---

## 3. Foundational Models Evaluated

During product design, three model tiers were evaluated for the core code review engine:

1. **Gemini 3.6 Flash (Primary Production Choice):**
   - *Strengths:* Exceptional token processing speed (~340ms average latency), strong zero-shot JSON schema adherence, and low cost per 1M tokens.
   - *Use Case:* Real-time interactive code reviews, inline diff patch generation, and executive telemetry updates.

2. **Claude 3.5 Sonnet / Claude 3 Opus (Evaluated for Complex Audits):**
   - *Strengths:* High reasoning depth for multi-file AST dependency graphs and complex concurrency race detection.
   - *Trade-off:* Slightly higher latency (~850ms) and higher token cost.

3. **GPT-4o (Evaluated for Guardrail Benchmarking):**
   - *Strengths:* Reliable output formatting for structured security compliance JSON.

---

## 4. Human-in-the-Loop (HITL) Verification & Quality Assurance

To ensure zero placeholder code and complete operational reliability:
- **Code Inspection:** All generated components were manually audited for React hook rules (`useState`, `useEffect`), component scope encapsulation, and key prop assignments.
- **Dependency Audit:** Package versions (`react`, `lucide-react`, `recharts`, `tailwindcss`, `vite`) were locked to stable, non-conflicting versions.
- **Visual Verification:** Rendered layouts were tested across multiple viewports to verify responsive flex and grid behavior.

---

## 5. Ethical AI & Accountability Statement

All AI-generated code snippets in this repository have been inspected and validated by human engineers. Simulated vulnerable code examples (e.g. dynamic SQL queries and hardcoded API keys) are strictly sandboxed within mock datasets for educational and demonstration purposes. No real enterprise credentials or private telemetry were transmitted to third-party endpoints during synthesis.
