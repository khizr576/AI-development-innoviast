import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Zap, 
  ShieldAlert, 
  Cpu, 
  Clock, 
  Lock, 
  Terminal, 
  CheckCircle2, 
  AlertOctagon,
  EyeOff,
  Activity
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { MOCK_TELEMETRY } from '../data/mockTelemetry';

export default function ExecutiveAnalytics() {
  const { summary, dailyMetrics, vulnerabilityCategories, securityScoreTrend, guardrailEvents } = MOCK_TELEMETRY;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Top Executive Summary Header */}
      <div className="bg-cyber-card p-6 rounded-xl border border-cyber-border space-y-2">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Activity className="w-6 h-6 text-cyber-cyan animate-pulse" />
              <h2 className="text-xl font-bold text-white tracking-tight">Executive Security & AI Telemetry Panel</h2>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-1">
              Real-time governance dashboard tracking LLM inference overhead, guardrail enforcement metrics, and technical debt trends.
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-cyber-surface px-3 py-1.5 rounded-lg border border-cyber-border font-mono text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-cyber-emerald animate-pulse" />
            <span>Active Model System Prompt: <span className="text-cyber-cyan font-bold">{summary.activePromptVersion}</span></span>
          </div>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Security Health Score */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-cyber-cyan opacity-20">
            <ShieldAlert className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-slate-400 block">SECURITY HEALTH INDEX</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white font-mono">{summary.securityHealthScore}</span>
            <span className="text-xs font-mono text-cyber-emerald font-semibold">+12% vs last month</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono">Calculated across 1,428 repositories</p>
        </div>

        {/* Token Usage */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-cyber-violet opacity-20">
            <Cpu className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-slate-400 block">TOTAL TOKENS CONSUMED</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white font-mono">{summary.totalTokens}</span>
            <span className="text-xs font-mono text-slate-400">Tokens</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono">Optimized via prompt caching</p>
        </div>

        {/* Average Latency */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-cyber-emerald opacity-20">
            <Clock className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-slate-400 block">AVG INFERENCE LATENCY</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white font-mono">{summary.avgLatency}</span>
            <span className="text-xs font-mono text-cyber-emerald font-semibold">-45ms optimization</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono">Zero streaming bottleneck</p>
        </div>

        {/* Guardrail Blocked Threats */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-cyber-amber opacity-20">
            <AlertOctagon className="w-12 h-12" />
          </div>
          <span className="text-xs font-mono text-slate-400 block">GUARDRAIL INTERCEPTIONS</span>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold text-white font-mono">{summary.blockedThreats}</span>
            <span className="text-xs font-mono text-cyber-cyan font-bold">{summary.piiMaskedCount} PII Masked</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono">FP Rate: {summary.falsePositiveRate}</p>
        </div>

      </div>

      {/* Visual Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Security Score Trend Over Weeks */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-cyber-cyan" />
              <h3 className="text-sm font-bold text-white font-mono">SECURITY SCORE EVOLUTION (WEEKS 1-6)</h3>
            </div>
            <span className="text-[11px] font-mono text-cyber-emerald font-semibold">+26 Pts Target</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={securityScoreTrend}>
                <defs>
                  <linearGradient id="scoreGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f293d" />
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <YAxis domain={[50, 100]} stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d111a', borderColor: '#1f293d', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#scoreGlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Token Consumption & Latency Bar Chart */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-cyber-violet" />
              <h3 className="text-sm font-bold text-white font-mono">DAILY TOKEN CONSUMPTION (k Tokens)</h3>
            </div>
            <span className="text-[11px] font-mono text-slate-400">Peak: 1,100k</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f293d" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d111a', borderColor: '#1f293d', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="tokens" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* OWASP Category Breakdown & Guardrail Interceptions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* OWASP Top 10 Pie Chart */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-4 lg:col-span-1">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-cyber-rose" />
            <h3 className="text-sm font-bold text-white font-mono">OWASP TOP 10 DISTRIBUTION</h3>
          </div>

          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={vulnerabilityCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="count"
                >
                  {vulnerabilityCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d111a', borderColor: '#1f293d', color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 font-mono text-[11px]">
            {vulnerabilityCategories.map((cat, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-300 truncate max-w-[180px]">{cat.category}</span>
                </div>
                <span className="text-slate-400 font-bold">{cat.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Guardrail Interception Event Logs */}
        <div className="bg-cyber-card p-5 rounded-xl border border-cyber-border space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-cyber-amber" />
              <h3 className="text-sm font-bold text-white font-mono">GUARDRAIL INTERCEPTION TELEMETRY</h3>
            </div>
            <span className="text-[11px] font-mono text-cyber-cyan">Live Filter Engine</span>
          </div>

          <div className="divide-y divide-cyber-border font-mono text-xs">
            {guardrailEvents.map(evt => (
              <div key={evt.id} className="py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      evt.status === 'BLOCKED'
                        ? 'bg-cyber-rose/20 text-cyber-rose border border-cyber-rose/40'
                        : evt.status === 'MASKED'
                        ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40'
                        : 'bg-cyber-emerald/20 text-cyber-emerald border border-cyber-emerald/40'
                    }`}>
                      {evt.status}
                    </span>
                    <span className="text-slate-200 font-semibold">{evt.type}</span>
                    <span className="text-slate-500 text-[11px]">({evt.timestamp})</span>
                  </div>
                  <p className="text-slate-400 text-[11px]">{evt.trigger}</p>
                </div>

                <span className="text-slate-500 text-[10px] px-2 py-1 bg-cyber-surface rounded border border-cyber-border">
                  Severity: {evt.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
