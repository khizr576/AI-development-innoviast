import React, { useState } from 'react';
import Navbar from './components/Navbar';
import GuardrailsBar from './components/GuardrailsBar';
import CodeAuditWorkspace from './components/CodeAuditWorkspace';
import FileUploadZone from './components/FileUploadZone';
import ExecutiveAnalytics from './components/ExecutiveAnalytics';
import PromptLogViewer from './components/PromptLogViewer';
import ExportModal from './components/ExportModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('workspace');
  const [exportModalOpen, setExportModalOpen] = useState(false);

  // Active Enterprise Guardrails Configuration
  const [guardrails, setGuardrails] = useState({
    piiMasking: true,
    secretLeak: true,
    owaspFilter: true,
    promptShield: true
  });

  const toggleGuardrail = (key) => {
    setGuardrails(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const activeGuardrailCount = Object.values(guardrails).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-cyber-bg bg-cyber-grid text-slate-100 flex flex-col selection:bg-cyber-violet selection:text-white">
      
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenExport={() => setExportModalOpen(true)}
        activeGuardrailCount={activeGuardrailCount}
      />

      {/* Enterprise Guardrails Status Bar */}
      <GuardrailsBar 
        guardrails={guardrails} 
        toggleGuardrail={toggleGuardrail} 
      />

      {/* Main Content Workspace Views */}
      <main className="flex-1 pb-16">
        {activeTab === 'workspace' && (
          <CodeAuditWorkspace guardrails={guardrails} />
        )}

        {activeTab === 'upload' && (
          <FileUploadZone onBatchScanComplete={() => setActiveTab('workspace')} />
        )}

        {activeTab === 'analytics' && (
          <ExecutiveAnalytics />
        )}

        {activeTab === 'prompts' && (
          <PromptLogViewer />
        )}
      </main>

      {/* Export Modal */}
      <ExportModal 
        isOpen={exportModalOpen} 
        onClose={() => setExportModalOpen(false)} 
      />

      {/* Modern Cyber Footer */}
      <footer className="w-full border-t border-cyber-border bg-cyber-surface/80 py-4 px-6 font-mono text-xs text-slate-500 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse"></span>
            <span>CodeGuard AI Core v3.2.0 • Hardened Security Engine</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-slate-400">OWASP 2021 Compliant</span>
            <span>•</span>
            <span className="text-slate-400">Zero False Positive Pipeline</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
