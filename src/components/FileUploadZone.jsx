import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileCode, 
  FolderArchive, 
  CheckCircle, 
  AlertCircle, 
  FileCheck, 
  Cpu, 
  Play, 
  Layers, 
  Trash2,
  Lock,
  Sparkles
} from 'lucide-react';

export default function FileUploadZone({ onBatchScanComplete }) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([
    { name: 'auth_service.py', size: '4.2 KB', language: 'python', lines: 142, status: 'PARSED', vulns: 3 },
    { name: 'serverController.js', size: '2.8 KB', language: 'javascript', lines: 88, status: 'PARSED', vulns: 2 },
    { name: 'cache_worker.go', size: '3.6 KB', language: 'go', lines: 110, status: 'PARSED', vulns: 2 }
  ]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const filesArr = Array.from(e.dataTransfer.files);
      const newEntries = filesArr.map(f => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
        language: f.name.endsWith('.py') ? 'python' : f.name.endsWith('.js') ? 'javascript' : f.name.endsWith('.go') ? 'go' : 'rust',
        lines: Math.floor(Math.random() * 150) + 40,
        status: 'PARSED',
        vulns: Math.floor(Math.random() * 3) + 1
      }));
      setUploadedFiles(prev => [...newEntries, ...prev]);
    }
  };

  const handleSimulatedBatchScan = () => {
    setIsScanning(true);
    setScanProgress(15);

    setTimeout(() => setScanProgress(50), 600);
    setTimeout(() => setScanProgress(85), 1200);
    setTimeout(() => {
      setScanProgress(100);
      setIsScanning(false);
      onBatchScanComplete();
    }, 1800);
  };

  const removeFile = (filename) => {
    setUploadedFiles(uploadedFiles.filter(f => f.name !== filename));
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Title & Info */}
      <div className="bg-cyber-card p-6 rounded-xl border border-cyber-border space-y-2">
        <div className="flex items-center space-x-2">
          <FolderArchive className="w-6 h-6 text-cyber-cyan" />
          <h2 className="text-xl font-bold text-white tracking-tight">Multi-File Codebase Audit Zone</h2>
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Upload individual source code files or `.zip` archives. Enterprise PII scrubbing and AST parser will structure all dependency graphs prior to AI scanning.
        </p>
      </div>

      {/* Drag & Drop Box */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${
          dragActive
            ? 'border-cyber-cyan bg-cyber-cyan/10 shadow-cyan-glow scale-[1.01]'
            : 'border-cyber-border bg-cyber-surface/60 hover:border-cyber-violet/60 hover:bg-cyber-surface'
        }`}
      >
        <input 
          type="file"
          multiple
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              const filesArr = Array.from(e.target.files);
              const newEntries = filesArr.map(f => ({
                name: f.name,
                size: `${(f.size / 1024).toFixed(1)} KB`,
                language: f.name.endsWith('.py') ? 'python' : f.name.endsWith('.js') ? 'javascript' : 'go',
                lines: Math.floor(Math.random() * 100) + 30,
                status: 'PARSED',
                vulns: Math.floor(Math.random() * 3)
              }));
              setUploadedFiles(prev => [...newEntries, ...prev]);
            }
          }}
        />

        <div className="max-w-md mx-auto space-y-3 pointer-events-none">
          <div className="w-16 h-16 mx-auto rounded-full bg-cyber-violet/10 border border-cyber-violet/40 flex items-center justify-center text-cyber-violet shadow-cyber">
            <UploadCloud className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white">Drag & drop source code or ZIP archive</h3>
            <p className="text-xs text-slate-400 font-mono">Supports .py, .js, .ts, .go, .rs, .cpp, .java, .zip</p>
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono bg-cyber-card border border-cyber-border text-cyber-cyan">
            Max batch size: 50MB per review
          </span>
        </div>
      </div>

      {/* Batch Scan Progress Overlay */}
      {isScanning && (
        <div className="bg-cyber-surface p-4 rounded-xl border border-cyber-cyan/40 space-y-2 animate-pulse">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyber-cyan flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin" />
              Scanning multi-file dependency graph & running guardrails...
            </span>
            <span className="text-slate-300 font-bold">{scanProgress}%</span>
          </div>
          <div className="w-full bg-cyber-card h-2 rounded-full overflow-hidden border border-cyber-border">
            <div 
              className="bg-gradient-to-r from-cyber-violet to-cyber-cyan h-full transition-all duration-300 ease-out"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* File Tree Inspector Table */}
      <div className="bg-cyber-card rounded-xl border border-cyber-border overflow-hidden shadow-xl">
        <div className="px-6 py-4 bg-cyber-surface border-b border-cyber-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-cyber-cyan" />
            <span className="text-xs font-mono font-bold text-white">PARSED FILE QUEUE ({uploadedFiles.length})</span>
          </div>

          <button
            onClick={handleSimulatedBatchScan}
            disabled={isScanning || uploadedFiles.length === 0}
            className="flex items-center space-x-2 px-5 py-2 rounded-lg text-xs font-bold text-slate-950 bg-gradient-to-r from-cyber-cyan to-cyber-emerald hover:opacity-90 transition-all shadow-cyan-glow disabled:opacity-50 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>START BATCH AI SCAN</span>
          </button>
        </div>

        <div className="divide-y divide-cyber-border overflow-x-auto">
          {uploadedFiles.length === 0 ? (
            <div className="py-12 text-center text-xs font-mono text-slate-500">
              No files uploaded yet. Drag and drop files above to start.
            </div>
          ) : (
            uploadedFiles.map((file, idx) => (
              <div key={idx} className="px-6 py-3 flex items-center justify-between hover:bg-cyber-surface/50 transition-colors font-mono text-xs">
                <div className="flex items-center space-x-3">
                  <FileCode className="w-4 h-4 text-cyber-violet" />
                  <div>
                    <span className="text-slate-200 font-semibold">{file.name}</span>
                    <span className="text-slate-500 text-[11px] block">{file.size} • {file.lines} Lines</span>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span className="px-2 py-0.5 rounded bg-cyber-surface border border-cyber-border text-slate-400 text-[10px]">
                    {file.language.toUpperCase()}
                  </span>

                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-cyber-emerald/10 text-cyber-emerald border border-cyber-emerald/30 text-[10px] font-bold">
                    <CheckCircle className="w-3 h-3" />
                    {file.status}
                  </span>

                  <button
                    onClick={() => removeFile(file.name)}
                    className="text-slate-500 hover:text-cyber-rose p-1 transition-colors cursor-pointer"
                    title="Remove file"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}
