import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  FileCode, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Terminal, 
  Copy, 
  Check, 
  ThumbsUp, 
  ThumbsDown, 
  Cpu, 
  Sparkles, 
  Layers,
  ChevronRight,
  Zap,
  Filter,
  FileCheck
} from 'lucide-react';
import { MOCK_CODE_SAMPLES } from '../data/mockCodeSamples';
import FeedbackModal from './FeedbackModal';

export default function CodeAuditWorkspace({ guardrails }) {
  const [selectedSampleId, setSelectedSampleId] = useState(MOCK_CODE_SAMPLES[0].id);
  const [currentCode, setCurrentCode] = useState(MOCK_CODE_SAMPLES[0].code);
  const [currentLanguage, setCurrentLanguage] = useState(MOCK_CODE_SAMPLES[0].language);
  const [currentFilename, setCurrentFilename] = useState(MOCK_CODE_SAMPLES[0].filename);

  const [isAuditing, setIsAuditing] = useState(false);
  const [auditProgress, setAuditProgress] = useState(0);
  const [auditStatusText, setAuditStatusText] = useState('');
  const [activeAnalysis, setActiveAnalysis] = useState(MOCK_CODE_SAMPLES[0]);

  const [filterSeverity, setFilterSeverity] = useState('ALL');
  const [copiedPatchId, setCopiedPatchId] = useState(null);

  // Feedback Modal State
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState('positive');
  const [feedbackItemTitle, setFeedbackItemTitle] = useState('');
  const [feedbackLogs, setFeedbackLogs] = useState([]);

  // Load code preset
  const handleLoadSample = (sample) => {
    setSelectedSampleId(sample.id);
    setCurrentCode(sample.code);
    setCurrentLanguage(sample.language);
    setCurrentFilename(sample.filename);
    setActiveAnalysis(sample);
  };

  // Run AI Audit Simulation
  const handleRunAudit = () => {
    setIsAuditing(true);
    setAuditProgress(10);
    setAuditStatusText('Enforcing active enterprise guardrails & PII redaction...');

    setTimeout(() => {
      setAuditProgress(40);
      setAuditStatusText('Running AST parser & OWASP Top 10 vulnerability scanner...');
    }, 600);

    setTimeout(() => {
      setAuditProgress(75);
      setAuditStatusText('Synthesizing remediation patches & calculating technical debt metrics...');
    }, 1200);

    setTimeout(() => {
      setAuditProgress(100);
      setIsAuditing(false);
      // Find matching or custom analysis
      const matched = MOCK_CODE_SAMPLES.find(s => s.id === selectedSampleId) || {
        ...MOCK_CODE_SAMPLES[0],
        code: currentCode,
        filename: currentFilename
      };
      setActiveAnalysis(matched);
    }, 1800);
  };

  // Copy Remediation Patch
  const handleCopyPatch = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedPatchId(id);
    setTimeout(() => setCopiedPatchId(null), 2000);
  };

  // Open feedback modal
  const handleOpenFeedback = (type, title) => {
    setFeedbackType(type);
    setFeedbackItemTitle(title);
    setFeedbackModalOpen(true);
  };

  // Filter vulnerabilities
  const filteredVulnerabilities = activeAnalysis.vulnerabilities.filter(v => {
    if (filterSeverity === 'ALL') return true;
    return v.severity === filterSeverity;
  });

  const lineCount = currentCode.split('\n').length;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Workspace Header Controls */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-cyber-card p-4 rounded-xl border border-cyber-border">
        
        {/* Preset Sample Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5 mr-1">
            <FileCode className="w-4 h-4 text-cyber-violet" />
            VULNERABLE PRESETS:
          </span>

          {MOCK_CODE_SAMPLES.map(sample => (
            <button
              key={sample.id}
              onClick={() => handleLoadSample(sample)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border cursor-pointer ${
                selectedSampleId === sample.id
                  ? 'bg-cyber-violet/20 text-white border-cyber-violet/60 font-semibold shadow-cyber'
                  : 'bg-cyber-surface text-slate-400 border-cyber-border hover:text-slate-200 hover:border-slate-600'
              }`}
            >
              {sample.filename}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center space-x-3 w-full lg:w-auto">
          <button
            onClick={() => {
              setCurrentCode('');
              setSelectedSampleId('');
            }}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-mono text-slate-400 hover:text-white bg-cyber-surface border border-cyber-border rounded-lg hover:border-slate-500 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Code</span>
          </button>

          <button
            onClick={handleRunAudit}
            disabled={isAuditing || !currentCode.trim()}
            className="flex-1 lg:flex-none flex items-center justify-center space-x-2 px-6 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyber-violet via-indigo-600 to-cyber-cyan hover:opacity-95 shadow-cyber transition-all disabled:opacity-50 cursor-pointer"
          >
            {isAuditing ? (
              <>
                <Cpu className="w-4 h-4 animate-spin text-cyber-cyan" />
                <span>Auditing AST & Security Rules...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current text-cyber-cyan" />
                <span>RUN AI SECURITY & TECH DEBT AUDIT</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Audit Loading Progress Overlay Bar */}
      {isAuditing && (
        <div className="bg-cyber-surface p-4 rounded-xl border border-cyber-cyan/40 space-y-2 animate-pulse">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyber-cyan flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin" />
              {auditStatusText}
            </span>
            <span className="text-slate-300 font-bold">{auditProgress}%</span>
          </div>
          <div className="w-full bg-cyber-card h-2 rounded-full overflow-hidden border border-cyber-border">
            <div 
              className="bg-gradient-to-r from-cyber-violet to-cyber-cyan h-full transition-all duration-300 ease-out"
              style={{ width: `${auditProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Split Screen Workspace Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* LEFT PANE: Source Code Editor */}
        <div className="flex flex-col bg-cyber-card rounded-xl border border-cyber-border overflow-hidden shadow-xl">
          
          {/* Editor Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-cyber-surface border-b border-cyber-border font-mono text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-cyber-rose/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-cyber-amber/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-cyber-emerald/80 inline-block" />
              <span className="ml-2 font-bold text-slate-200">{currentFilename || 'untitled_source.py'}</span>
            </div>

            <div className="flex items-center space-x-4">
              <span>{lineCount} LOC</span>
              <span className="px-2 py-0.5 rounded bg-cyber-card border border-cyber-border text-cyber-cyan">
                {currentLanguage.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Code Textarea with Line Numbers */}
          <div className="relative flex min-h-[500px] max-h-[650px] font-mono text-xs bg-cyber-bg overflow-auto">
            {/* Line numbers column */}
            <div className="py-4 px-3 text-right bg-cyber-surface/50 text-slate-600 select-none border-r border-cyber-border">
              {Array.from({ length: Math.max(lineCount, 20) }, (_, i) => (
                <div key={i + 1} className="leading-6">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Editable code area */}
            <textarea
              value={currentCode}
              onChange={(e) => setCurrentCode(e.target.value)}
              placeholder="// Paste or edit code here for AI analysis..."
              spellCheck={false}
              className="w-full p-4 bg-transparent text-slate-200 outline-none resize-none leading-6 font-mono border-none focus:ring-0"
            />
          </div>

          {/* Guardrail Context Tag Footer */}
          <div className="px-4 py-2 bg-cyber-surface border-t border-cyber-border text-[11px] font-mono text-slate-400 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-cyber-cyan" />
              Pre-parsing Engine: Active
            </span>
            <span className="text-slate-500">
              {guardrails.piiMasking ? '✓ PII Redacted' : '⚠ PII Raw'} | {guardrails.secretLeak ? '✓ Secret Scrub' : '⚠ Raw Secrets'}
            </span>
          </div>
        </div>

        {/* RIGHT PANE: AI Vulnerability & Security Analysis Results */}
        <div className="flex flex-col bg-cyber-card rounded-xl border border-cyber-border overflow-hidden shadow-xl">
          
          {/* Analysis Header */}
          <div className="px-4 py-3 bg-cyber-surface border-b border-cyber-border flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-cyber-cyan" />
              <span className="font-bold text-xs text-white font-mono">AI AUDIT DISCOVERIES</span>
            </div>

            {/* Severity Filter Pills */}
            <div className="flex items-center space-x-1 font-mono text-[11px]">
              <button
                onClick={() => setFilterSeverity('ALL')}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  filterSeverity === 'ALL' ? 'bg-cyber-violet text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                ALL ({activeAnalysis.vulnerabilities.length})
              </button>
              <button
                onClick={() => setFilterSeverity('CRITICAL')}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  filterSeverity === 'CRITICAL' ? 'bg-cyber-rose text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                CRITICAL
              </button>
              <button
                onClick={() => setFilterSeverity('HIGH')}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  filterSeverity === 'HIGH' ? 'bg-cyber-amber text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                HIGH
              </button>
              <button
                onClick={() => setFilterSeverity('TECH_DEBT')}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  filterSeverity === 'TECH_DEBT' ? 'bg-cyber-cyan text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                TECH DEBT
              </button>
            </div>
          </div>

          {/* Technical Debt Scorecard */}
          {activeAnalysis.techDebtMetrics && (
            <div className="grid grid-cols-3 gap-2 p-3 bg-cyber-surface/60 border-b border-cyber-border text-center text-xs font-mono">
              <div className="p-2 bg-cyber-card rounded border border-cyber-border">
                <span className="text-slate-400 block text-[10px]">SECURITY HEALTH</span>
                <span className="font-bold text-cyber-cyan text-sm">{activeAnalysis.techDebtMetrics.securityScore}/100</span>
              </div>
              <div className="p-2 bg-cyber-card rounded border border-cyber-border">
                <span className="text-slate-400 block text-[10px]">MAINTAINABILITY</span>
                <span className="font-bold text-cyber-violet text-sm">{activeAnalysis.techDebtMetrics.maintainabilityIndex}</span>
              </div>
              <div className="p-2 bg-cyber-card rounded border border-cyber-border">
                <span className="text-slate-400 block text-[10px]">EST. REFACTOR</span>
                <span className="font-bold text-cyber-emerald text-sm">{activeAnalysis.techDebtMetrics.estimatedRefactorTime}</span>
              </div>
            </div>
          )}

          {/* Vulnerabilities Scrollable List */}
          <div className="p-4 space-y-4 overflow-y-auto max-h-[550px]">
            {filteredVulnerabilities.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <FileCheck className="w-12 h-12 text-cyber-emerald mx-auto opacity-70" />
                <p className="text-slate-300 font-mono text-xs">No vulnerabilities matched the selected filter.</p>
              </div>
            ) : (
              filteredVulnerabilities.map(vuln => (
                <div 
                  key={vuln.id}
                  className="p-4 rounded-xl bg-cyber-surface border border-cyber-border hover:border-slate-600 transition-all space-y-3"
                >
                  {/* Vulnerability Title & Badges */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          vuln.severity === 'CRITICAL'
                            ? 'bg-cyber-rose/20 text-cyber-rose border border-cyber-rose/40 shadow-rose-glow'
                            : vuln.severity === 'HIGH'
                            ? 'bg-cyber-amber/20 text-cyber-amber border border-cyber-amber/40'
                            : 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40'
                        }`}>
                          {vuln.severity}
                        </span>

                        <span className="text-xs font-mono font-bold text-white">{vuln.title}</span>
                      </div>

                      <div className="flex items-center space-x-3 text-[11px] font-mono text-slate-400">
                        <span className="text-cyber-violet font-semibold">{vuln.cwe}</span>
                        <span>•</span>
                        <span className="text-slate-300">{vuln.owasp}</span>
                        <span>•</span>
                        <span>Line {vuln.line}</span>
                      </div>
                    </div>

                    {/* Thumbs Up / Down Feedback buttons */}
                    <div className="flex items-center space-x-1 bg-cyber-card p-1 rounded-lg border border-cyber-border">
                      <button
                        onClick={() => handleOpenFeedback('positive', vuln.title)}
                        className="p-1 rounded text-slate-400 hover:text-cyber-emerald hover:bg-cyber-emerald/10 transition-colors cursor-pointer"
                        title="Accurate review"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleOpenFeedback('refine', vuln.title)}
                        className="p-1 rounded text-slate-400 hover:text-cyber-amber hover:bg-cyber-amber/10 transition-colors cursor-pointer"
                        title="Refine prompt or report false positive"
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {vuln.description}
                  </p>

                  {/* Recommendation Box */}
                  <div className="p-2.5 rounded-lg bg-cyber-card/80 border border-cyber-border text-xs space-y-1">
                    <span className="font-mono font-semibold text-cyber-cyan block text-[11px]">REMEDIATION STRATEGY:</span>
                    <p className="text-slate-300 text-[11px]">{vuln.recommendation}</p>
                  </div>

                  {/* Inline Code Diff Box */}
                  <div className="rounded-lg overflow-hidden border border-cyber-border font-mono text-[11px] bg-cyber-bg">
                    
                    {/* Vulnerable Original Line */}
                    <div className="p-2 bg-cyber-rose/10 text-cyber-rose border-b border-cyber-border flex items-start space-x-2">
                      <span className="font-bold">-</span>
                      <pre className="overflow-x-auto whitespace-pre-wrap">{vuln.originalCode}</pre>
                    </div>

                    {/* Remediated Fixed Line */}
                    <div className="p-2 bg-cyber-emerald/10 text-cyber-emerald flex items-start justify-between gap-2">
                      <div className="flex items-start space-x-2 overflow-x-auto">
                        <span className="font-bold">+</span>
                        <pre className="whitespace-pre-wrap">{vuln.fixedCode}</pre>
                      </div>

                      <button
                        onClick={() => handleCopyPatch(vuln.id, vuln.fixedCode)}
                        className="flex items-center space-x-1 px-2 py-1 rounded bg-cyber-card hover:bg-cyber-surface text-slate-200 border border-cyber-border text-[10px] shrink-0 transition-colors cursor-pointer"
                      >
                        {copiedPatchId === vuln.id ? (
                          <>
                            <Check className="w-3 h-3 text-cyber-emerald" />
                            <span className="text-cyber-emerald">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-slate-400" />
                            <span>Copy Patch</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </div>
              ))
            )}
          </div>

          {/* Footer RLHF Banner */}
          <div className="px-4 py-2 bg-cyber-surface border-t border-cyber-border flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-cyber-violet">
              <Sparkles className="w-3.5 h-3.5" />
              RLHF Model Feedback Active
            </span>
            <span className="text-slate-500">Zero False Positive Pipeline</span>
          </div>

        </div>

      </div>

      {/* Feedback Trigger Modal */}
      <FeedbackModal
        isOpen={feedbackModalOpen}
        onClose={() => setFeedbackModalOpen(false)}
        feedbackType={feedbackType}
        itemTitle={feedbackItemTitle}
        onSubmitFeedback={(feedback) => setFeedbackLogs([feedback, ...feedbackLogs])}
      />
    </div>
  );
}
