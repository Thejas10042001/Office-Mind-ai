import React from 'react';
import {
  MessageSquare,
  LayoutDashboard,
  Database,
  UserCheck,
  Video,
  CheckSquare,
  Compass,
  Search,
  FileText,
  BarChart3,
  Mail,
  Calendar,
  Upload,
  ChevronRight,
  Sparkles,
  Bot,
  Layers,
  File
} from 'lucide-react';
import { AgentInfo, AgentId, UploadedFile } from '../types';
import { SYSTEM_AGENTS } from '../data/agents';

interface SidebarProps {
  activeAgentId: AgentId;
  onSelectAgent: (agentId: AgentId) => void;
  activeView: string;
  onSelectView: (view: string) => void;
  recentFiles: UploadedFile[];
  onOpenUploadModal: () => void;
  collapsed?: boolean;
  setCollapsed?: (val: boolean) => void;
}

const getAgentIcon = (iconName: string) => {
  switch (iconName) {
    case 'Compass': return <Compass className="w-4 h-4" />;
    case 'Search': return <Search className="w-4 h-4" />;
    case 'FileText': return <FileText className="w-4 h-4" />;
    case 'Video': return <Video className="w-4 h-4" />;
    case 'UserCheck': return <UserCheck className="w-4 h-4" />;
    case 'BarChart3': return <BarChart3 className="w-4 h-4" />;
    case 'Mail': return <Mail className="w-4 h-4" />;
    case 'Database': return <Database className="w-4 h-4" />;
    case 'Calendar': return <Calendar className="w-4 h-4" />;
    case 'CheckSquare': return <CheckSquare className="w-4 h-4" />;
    default: return <Bot className="w-4 h-4" />;
  }
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeAgentId,
  onSelectAgent,
  activeView,
  onSelectView,
  recentFiles,
  onOpenUploadModal,
}) => {
  const primaryNav = [
    { id: 'chat', label: 'AI Chat Workspace', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'dashboard', label: 'Executive Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'knowledge', label: 'Knowledge Base', icon: <Database className="w-4 h-4" /> },
    { id: 'resume', label: 'Resume Screener', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'meetings', label: 'Meeting Hub', icon: <Video className="w-4 h-4" /> },
    { id: 'tasks', label: 'Tasks & Planner', icon: <CheckSquare className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-4rem)] select-none shrink-0 overflow-hidden">
      {/* Primary Workspace Views */}
      <div className="p-3 border-b border-slate-200 dark:border-slate-800">
        <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2 mb-2">
          Workspace Navigation
        </p>
        <nav className="space-y-0.5">
          {primaryNav.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Agents Directory */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
        <div className="flex items-center justify-between px-2 mb-2">
          <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Intelligent Agents ({SYSTEM_AGENTS.length})
          </p>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        </div>

        <div className="space-y-1">
          {SYSTEM_AGENTS.map((agent) => {
            const isSelected = activeAgentId === agent.id && activeView === 'chat';
            return (
              <button
                key={agent.id}
                onClick={() => {
                  onSelectAgent(agent.id);
                  if (activeView !== 'chat') {
                    onSelectView('chat');
                  }
                }}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-all group ${
                  isSelected
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-2.5 truncate">
                  <div className={`p-1.5 rounded-md ${agent.badgeColor} border`}>
                    {getAgentIcon(agent.icon)}
                  </div>
                  <div className="truncate text-left">
                    <p className="truncate text-xs">{agent.name}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate font-normal">
                      {agent.role}
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <ChevronRight className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Drag & Drop Quick Upload Button & Recent Files */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50">
        <button
          onClick={onOpenUploadModal}
          className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-medium text-xs shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Document</span>
        </button>

        {recentFiles.length > 0 && (
          <div className="mt-3">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-1 mb-1.5">
              Recent Session Files
            </p>
            <div className="space-y-1 max-h-24 overflow-y-auto custom-scrollbar">
              {recentFiles.slice(0, 3).map((file) => (
                <div
                  key={file.id}
                  className="flex items-center space-x-2 px-2 py-1 rounded bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] border border-slate-200 dark:border-slate-700/50"
                >
                  <File className="w-3 h-3 text-indigo-500 shrink-0" />
                  <span className="truncate flex-1">{file.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
