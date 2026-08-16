import React, { useState } from 'react';
import { 
  ShieldCheck, 
  EyeOff, 
  Key, 
  Lock, 
  Terminal, 
  CheckCircle2, 
  AlertOctagon,
  Settings,
  Zap,
  Info
} from 'lucide-react';

export default function GuardrailsBar({ guardrails, toggleGuardrail }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="w-full bg-cyber-surface/90 border-b border-cyber-border py-2.5 px-4 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Left Indicator Label */}
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
          <div className="flex items-center space-x-1.5 bg-cyber-card px-2.5 py-1 rounded border border-cyber-border">
            <Zap className="w-3.5 h-3.5 text-cyber-cyan" />
            <span className="font-semibold text-white">ENTERPRISE GUARDRAILS</span>
          </div>
          <span className="text-slate-500 hidden sm:inline">|</span>
          <span className="text-slate-400 hidden sm:inline">Active Policy: Enterprise Strict (v3.2)</span>
        </div>

        {/* Guardrail Badges with Interactive Toggles */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          
          {/* PII Masking */}
          <button
            onClick={() => toggleGuardrail('piiMasking')}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all border cursor-pointer ${
              guardrails.piiMasking
                ? 'bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/40 shadow-cyan-glow'
                : 'bg-cyber-card text-slate-500 border-cyber-border hover:border-slate-600'
            }`}
            title="Masks SSNs, emails, IP addresses & names before passing code to LLM"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>PII Masking:</span>
            <span className="font-bold">{guardrails.piiMasking ? 'ACTIVE' : 'OFF'}</span>
          </button>

          {/* Secret Leak Protection */}
          <button
            onClick={() => toggleGuardrail('secretLeak')}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all border cursor-pointer ${
              guardrails.secretLeak
                ? 'bg-cyber-violet/10 text-cyber-violet border-cyber-violet/40 shadow-cyber'
                : 'bg-cyber-card text-slate-500 border-cyber-border hover:border-slate-600'
            }`}
            title="Redacts AWS Keys, JWT Secrets, Database URI passwords before processing"
          >
            <Key className="w-3.5 h-3.5" />
            <span>Secret Leak Shield:</span>
            <span className="font-bold">{guardrails.secretLeak ? 'ON' : 'OFF'}</span>
          </button>

          {/* OWASP Top 10 Filter */}
          <button
            onClick={() => toggleGuardrail('owaspFilter')}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all border cursor-pointer ${
              guardrails.owaspFilter
                ? 'bg-cyber-emerald/10 text-cyber-emerald border-cyber-emerald/40'
                : 'bg-cyber-card text-slate-500 border-cyber-border hover:border-slate-600'
            }`}
            title="Enforces strict OWASP Top 10 vulnerability taxonomy classification"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>OWASP Filter:</span>
            <span className="font-bold">{guardrails.owaspFilter ? 'ENFORCED' : 'OFF'}</span>
          </button>

          {/* Prompt Injection Barrier */}
          <button
            onClick={() => toggleGuardrail('promptShield')}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all border cursor-pointer ${
              guardrails.promptShield
                ? 'bg-cyber-amber/10 text-cyber-amber border-cyber-amber/40'
                : 'bg-cyber-card text-slate-500 border-cyber-border hover:border-slate-600'
            }`}
            title="Sanitizes code comments against prompt injection attacks (e.g. system prompt overrides)"
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>Injection Barrier:</span>
            <span className="font-bold">{guardrails.promptShield ? 'MAXIMUM' : 'OFF'}</span>
          </button>

        </div>

        {/* Info button */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-slate-400 hover:text-slate-200 text-xs font-mono flex items-center space-x-1 underline cursor-pointer"
        >
          <Info className="w-3.5 h-3.5" />
          <span>Config Info</span>
        </button>
      </div>

      {/* Expandable Info Drawer */}
      {showDetails && (
        <div className="max-w-7xl mx-auto mt-3 p-3 bg-cyber-card rounded-lg border border-cyber-border text-xs text-slate-300 grid grid-cols-1 md:grid-cols-4 gap-3 animate-fadeIn">
          <div>
            <span className="font-semibold text-cyber-cyan block mb-1">PII Redactor Engine</span>
            <p className="text-slate-400">Regex + NER pattern matching scrubs developer names, internal hostnames, and IP addresses in real-time.</p>
          </div>
          <div>
            <span className="font-semibold text-cyber-violet block mb-1">Secret Vault Protection</span>
            <p className="text-slate-400">Entropy analysis detects high-randomness strings (AWS AKIA, GitHub PATs, private keys) and replaces them with `[REDACTED_SECRET]`.</p>
          </div>
          <div>
            <span className="font-semibold text-cyber-emerald block mb-1">OWASP Top 10 Mapping</span>
            <p className="text-slate-400">System prompt forces structured CWE/OWASP 2021 categorization for compliance reporting.</p>
          </div>
          <div>
            <span className="font-semibold text-cyber-amber block mb-1">Prompt Injection Shield</span>
            <p className="text-slate-400">Pre-parser strips adversarial prompt directives embedded in source code comments before feeding context to LLM.</p>
          </div>
        </div>
      )}
    </div>
  );
}
