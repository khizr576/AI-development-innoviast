import React from 'react';
import { 
  ShieldCheck, 
  Code2, 
  BarChart3, 
  UploadCloud, 
  Terminal, 
  Download, 
  Lock, 
  Sparkles,
  Layers,
  ChevronDown
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenExport, activeGuardrailCount }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-cyber-border bg-cyber-bg/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Status */}
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyber-violet to-cyber-cyan p-0.5 shadow-cyber">
              <div className="w-full h-full bg-cyber-bg rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-cyber-cyan" />
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight text-white">CodeGuard<span className="text-cyber-cyan">.AI</span></span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-cyber-violet/20 text-cyber-violet border border-cyber-violet/40">
                  HARDENED v3.2
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-emerald animate-pulse"></span>
                <span>{activeGuardrailCount}/4 Guardrails Active</span>
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-cyber-surface p-1 rounded-xl border border-cyber-border">
            <button
              onClick={() => setActiveTab('workspace')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'workspace'
                  ? 'bg-gradient-to-r from-cyber-violet/30 to-cyber-cyan/30 text-white border border-cyber-cyan/40 shadow-cyan-glow font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-cyber-card/50'
              }`}
            >
              <Code2 className="w-4 h-4 text-cyber-cyan" />
              <span>Code Audit Workspace</span>
            </button>

            <button
              onClick={() => setActiveTab('upload')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'upload'
                  ? 'bg-gradient-to-r from-cyber-violet/30 to-cyber-cyan/30 text-white border border-cyber-cyan/40 shadow-cyan-glow font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-cyber-card/50'
              }`}
            >
              <UploadCloud className="w-4 h-4 text-cyber-violet" />
              <span>Multi-File Upload</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'analytics'
                  ? 'bg-gradient-to-r from-cyber-violet/30 to-cyber-cyan/30 text-white border border-cyber-cyan/40 shadow-cyan-glow font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-cyber-card/50'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-cyber-emerald" />
              <span>Executive Telemetry</span>
            </button>

            <button
              onClick={() => setActiveTab('prompts')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'prompts'
                  ? 'bg-gradient-to-r from-cyber-violet/30 to-cyber-cyan/30 text-white border border-cyber-cyan/40 shadow-cyan-glow font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-cyber-card/50'
              }`}
            >
              <Terminal className="w-4 h-4 text-cyber-amber" />
              <span>Prompt History</span>
            </button>
          </nav>

          {/* Quick Actions & Export */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenExport}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-cyber-violet/20 hover:bg-cyber-violet/30 text-cyber-violet border border-cyber-violet/40 transition-all shadow-cyber cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Audit</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
