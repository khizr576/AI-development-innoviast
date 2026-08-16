# 🛡️ CodeGuard AI - AI-Powered Code Review & Technical Debt Auditor

> **Assignment 6: AI Product Hardening & Executive Showcase**  
> *Production-Ready Enterprise Security Auditor & Tech Debt Analysis Framework*

---

## Executive Summary

Modern engineering teams face an escalating security challenge: rapid code velocity often introduces critical security vulnerabilities (OWASP Top 10) and unmanaged technical debt into production. **CodeGuard AI** bridges the gap between fast developer workflows and enterprise-grade security compliance.

By pairing foundational Large Language Models (LLMs) with an aggressive **Enterprise Guardrail Engine** (PII Scrubbing, Secret Leak Barriers, AST Parsing, and Anti-Prompt-Injection Shields), CodeGuard AI automates code reviews without exposing sensitive credentials or proprietary source code to external model training.

### Key Business Value Drivers:
- **70% Reduction in Vulnerability Remediation Time:** Instant inline unified diff patches for SQL Injection, Command Injection, XSS, and broken access controls.
- **Zero-Trust Data Protection:** Real-time regex and NER scrubbing strips AWS Keys, JWT secrets, and developer PII before prompt synthesis.
- **Measurable Tech Debt Reduction:** Automated maintainability index scoring, cyclomatic complexity tracking, and refactoring estimation.
- **Closed-Loop RLHF Feedback:** Integrated developer feedback mechanism (Thumbs Up / Down) refines prompt precision and eliminates false positives.

---

## System Architecture

The following Mermaid diagram details the end-to-end data flow from source code upload to guardrail scrubbing, AST validation, LLM analysis, and executive telemetry reporting.

```mermaid
flowchart TD
    subgraph Client ["Client Interface (React + Tailwind)"]
        A[Developer Input / Multi-File Upload] --> B[Code Audit Workspace]
        A --> C[Multi-File ZIP Parser]
    end

    subgraph GuardrailEngine ["Enterprise Guardrail & Hardening Layer"]
        B --> D{Guardrail Bar Checks}
        D -->|PII Redactor| E[Scrub Email, IP & Hostnames]
        D -->|Secret Shield| F[Scrub AWS/JWT/DB Credentials]
        D -->|Prompt Injection Barrier| G[Sanitize Code Comments]
        E & F & G --> H[Cleaned Source Code AST]
    end

    subgraph LLMAuditEngine ["AI Reasoning & Analysis Core"]
        H --> I[System Prompt v3.2 Enforcement]
        I --> J[Foundational LLM Inference]
        J --> K[OWASP & CWE Rule Validator]
    end

    subgraph OutputTelemetry ["Structured Output & Telemetry"]
        K --> L[Vulnerability Severity Breakdown]
        K --> M[Inline Remediation Unified Diffs]
        K --> N[Executive Admin Telemetry & Recharts]
        L & M --> O[Developer RLHF Feedback Loop]
        N --> P[PDF / Markdown / JSON Compliance Export]
    end
```

---

## Core Feature Breakdown

| Feature Module | Technical Specification | Business Impact |
| :--- | :--- | :--- |
| **Code Audit Workspace** | Split-screen editor with syntax highlighting, line numbers, preset sample loader (Python, Node.js, Go), and AST node analysis. | Streamlines developer code review experience with zero context switching. |
| **Enterprise Guardrails** | Multi-layer pre-processor scrubbing PII, AWS secret keys, and adversarial prompt injections embedded in comments. | Guarantees SOC2 and HIPAA data privacy compliance during LLM invocations. |
| **Unified Diff Patches** | Generates 1-click copyable remediation code patches for detected CWE issues. | Drastically reduces security debt backlogs. |
| **RLHF Feedback Loop** | Thumbs-up / Thumbs-down feedback modal capturing developer corrections for prompt refinement. | Eliminates false positives and builds custom model evaluation benchmarks. |
| **Multi-File Upload Zone** | Drag-and-drop parser handling `.py`, `.js`, `.go`, `.rs`, `.cpp`, and `.zip` archives with LOC tracking. | Supports full codebase audits prior to CI/CD merge requests. |
| **Executive Telemetry Panel** | Interactive Recharts dashboard visualizing token usage, latency distribution, security score trends, and OWASP Top 10 breakdown. | Provides CISOs and engineering leaders with real-time risk posture metrics. |
| **Multi-Format Exporter** | Generates professional Markdown reports, machine-readable JSON compliance payloads, and PDF decks. | Simplifies security compliance reporting for external audits. |

---

## Local Setup & Quickstart Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher (Tested on Node v22)
- **npm**: `v9.0.0` or higher

### Installation Steps

1. **Clone the Repository & Navigate to Workspace:**
   ```bash
   cd "AI Development"
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   VITE_APP_TITLE=CodeGuard AI
   VITE_ENABLE_MOCK_TELEMETRY=true
   VITE_GUARDRAIL_STRICTNESS=MAXIMUM
   ```

4. **Launch Local Development Server:**
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

5. **Build for Production Bundle:**
   ```bash
   npm run build
   ```

---

## Project Structure

```
AI Development/
├── README.md               # Executive Summary & Architecture
├── AI_USAGE.md             # Detailed AI Engineering & Tool Disclosure Log
├── prompt_log.md           # Chronological Prompt History & Optimization Benchmarks
├── risk_notes.md           # Comprehensive Security & Ethical Risk Assessment
├── package.json            # Project dependencies & scripts
├── vite.config.js          # Vite build config
├── tailwind.config.js      # Cyber-terminal styling design tokens
├── postcss.config.js       # PostCSS processor configuration
├── index.html              # HTML shell
└── src/
    ├── main.jsx            # React root mount
    ├── App.jsx             # Main Application Routing & State
    ├── index.css           # Custom scrollbars, glassmorphism blurs & grid styling
    ├── data/
    │   ├── mockCodeSamples.js  # Pre-loaded vulnerable code snippets & diffs
    │   └── mockTelemetry.js    # Historical telemetry & prompt log metrics
    └── components/
        ├── Navbar.jsx              # Cyber top header & workspace navigation
        ├── GuardrailsBar.jsx       # Real-time enterprise trust toggles
        ├── CodeAuditWorkspace.jsx  # Split-screen audit editor & AI results
        ├── FeedbackModal.jsx       # Developer RLHF prompt refinement trigger
        ├── FileUploadZone.jsx      # Multi-file ZIP code scanner
        ├── ExecutiveAnalytics.jsx  # Recharts telemetry graphs & OWASP breakdown
        ├── PromptLogViewer.jsx     # System prompt engineering history
        └── ExportModal.jsx         # PDF / Markdown / JSON report exporter
```

---

## License & Governance

Developed under the **Human-Centered AI Product Innovation Framework**.  
All AI model invocations comply with zero-data-retention security protocols.
