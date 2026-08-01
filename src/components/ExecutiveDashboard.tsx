import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  CheckSquare,
  FileText,
  Search,
  Users,
  Clock,
  TrendingUp,
  Activity,
  Bot,
  Zap,
  ArrowUpRight
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { SystemStats, AgentId } from '../types';
import { SYSTEM_AGENTS } from '../data/agents';

interface ExecutiveDashboardProps {
  onSelectAgent: (agentId: AgentId) => void;
  onSelectView: (view: string) => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  onSelectAgent,
  onSelectView
}) => {
  const [stats, setStats] = useState<SystemStats | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data.stats))
      .catch(err => console.warn('Fetch stats error:', err));
  }, []);

  const agentChartData = SYSTEM_AGENTS.map(ag => ({
    name: ag.name.replace(' Agent', ''),
    usage: stats?.agentUsageCount[ag.id] || Math.floor(Math.random() * 80) + 20
  }));

  const activityData = [
    { day: 'Mon', tasks: 12, docs: 24, queries: 45 },
    { day: 'Tue', tasks: 19, docs: 32, queries: 58 },
    { day: 'Wed', tasks: 15, docs: 28, queries: 62 },
    { day: 'Thu', tasks: 22, docs: 39, queries: 74 },
    { day: 'Fri', tasks: 28, docs: 45, queries: 89 },
    { day: 'Sat', tasks: 8, docs: 12, queries: 30 },
    { day: 'Sun', tasks: 10, docs: 18, queries: 35 },
  ];

  const COLORS = ['#6366f1', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4', '#14b8a6', '#f97316', '#a855f7'];

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 p-6 overflow-y-auto space-y-6 custom-scrollbar">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white shadow-xl relative overflow-hidden">
        <div className="space-y-1 relative z-10">
          <div className="flex items-center space-x-2">
            <LayoutDashboard className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-bold tracking-tight">Executive AI Operations Dashboard</h2>
          </div>
          <p className="text-xs text-indigo-200 max-w-xl">
            Real-time analytics across OfficeMind multi-agent orchestration, enterprise document indexing, and team task completion metrics.
          </p>
        </div>
        <div className="flex items-center space-x-3 relative z-10">
          <button
            onClick={() => onSelectView('chat')}
            className="px-4 py-2 rounded-xl bg-white text-indigo-950 font-bold text-xs hover:bg-indigo-50 shadow-md transition-all flex items-center space-x-1.5"
          >
            <span>Launch Multi-Agent Chat</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Tasks Completed</span>
            <CheckSquare className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats?.totalTasksCompleted || 42}
          </p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span>+18% from last week</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Documents Indexed</span>
            <FileText className="w-4 h-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats?.totalDocsProcessed || 128}
          </p>
          <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold flex items-center space-x-1">
            <Activity className="w-3 h-3" />
            <span>Multi-format extraction active</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Research Sessions</span>
            <Search className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats?.totalResearchSessions || 89}
          </p>
          <p className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold flex items-center space-x-1">
            <Zap className="w-3 h-3" />
            <span>Google Search Grounded</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span>Avg Response Latency</span>
            <Clock className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats?.avgResponseTimeMs || 840} ms
          </p>
          <p className="text-[11px] text-purple-600 dark:text-purple-400 font-semibold">
            Optimized Gemini 3.6 Flash
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Agent Usage Distribution Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
              Agent Call Frequency
            </h3>
            <span className="text-xs text-slate-400">Total 10 Agents</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentChartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} angle={-30} textAnchor="end" />
                <YAxis stroke="#94a3b8" fontSize={10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="usage" radius={[6, 6, 0, 0]}>
                  {agentChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity Trends Line Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
              Weekly Activity Trends
            </h3>
            <span className="text-xs text-slate-400">Tasks vs Docs vs AI Queries</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="queries" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="docs" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="tasks" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Agents Overview Cards */}
      <div className="space-y-3">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Active Intelligent Agents Directory
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          {SYSTEM_AGENTS.map((ag) => (
            <button
              key={ag.id}
              onClick={() => {
                onSelectAgent(ag.id);
                onSelectView('chat');
              }}
              className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:shadow-lg transition-all text-left space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-xl ${ag.badgeColor} border`}>
                  <Bot className="w-4 h-4" />
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs group-hover:text-indigo-600 transition-colors">
                  {ag.name}
                </h4>
                <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{ag.role}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
