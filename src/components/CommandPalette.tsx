import React, { useState, useEffect } from 'react';
import {
  Search,
  Bot,
  LayoutDashboard,
  Database,
  UserCheck,
  Video,
  CheckSquare,
  X,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { AgentInfo, AgentId } from '../types';
import { SYSTEM_AGENTS } from '../data/agents';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAgent: (agentId: AgentId) => void;
  onSelectView: (view: string) => void;
  onQuickTaskCreate: (title: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectAgent,
  onSelectView,
  onQuickTaskCreate
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAgents = SYSTEM_AGENTS.filter(
    a => a.name.toLowerCase().includes(query.toLowerCase()) ||
         a.role.toLowerCase().includes(query.toLowerCase()) ||
         a.capabilities.some(c => c.toLowerCase().includes(query.toLowerCase()))
  );

  const views = [
    { id: 'chat', title: 'AI Chat Workspace', icon: <Bot className="w-4 h-4 text-indigo-500" /> },
    { id: 'dashboard', title: 'Executive Dashboard', icon: <LayoutDashboard className="w-4 h-4 text-emerald-500" /> },
    { id: 'knowledge', title: 'Knowledge Base', icon: <Database className="w-4 h-4 text-purple-500" /> },
    { id: 'resume', title: 'Resume Screener', icon: <UserCheck className="w-4 h-4 text-amber-500" /> },
    { id: 'meetings', title: 'Meeting Hub', icon: <Video className="w-4 h-4 text-rose-500" /> },
    { id: 'tasks', title: 'Tasks & Planner', icon: <CheckSquare className="w-4 h-4 text-teal-500" /> },
  ].filter(v => v.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command, agent name, view, or 'task: Buy domain'..."
            className="w-full bg-transparent text-slate-900 dark:text-white text-sm outline-none placeholder:text-slate-400 font-medium"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-3 custom-scrollbar">
          {/* Quick Task Creation shortcut if query starts with task: */}
          {query.toLowerCase().startsWith('task:') && query.length > 5 && (
            <div className="px-2 py-1">
              <button
                onClick={() => {
                  onQuickTaskCreate(query.replace(/^task:/i, '').trim());
                  onClose();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-medium hover:bg-indigo-100 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <CheckSquare className="w-4 h-4 text-indigo-600" />
                  <span>Create Task: "{query.replace(/^task:/i, '').trim()}"</span>
                </div>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Agents Section */}
          {filteredAgents.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                Intelligent Agents
              </p>
              <div className="space-y-1">
                {filteredAgents.map(ag => (
                  <button
                    key={ag.id}
                    onClick={() => {
                      onSelectAgent(ag.id);
                      onSelectView('chat');
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${ag.badgeColor} border`}>
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {ag.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {ag.role}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] text-indigo-600 opacity-0 group-hover:opacity-100 font-semibold transition-opacity">
                      Activate Agent →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Workspace Views Section */}
          {views.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">
                Workspace Views
              </p>
              <div className="space-y-1">
                {views.map(v => (
                  <button
                    key={v.id}
                    onClick={() => {
                      onSelectView(v.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                        {v.icon}
                      </div>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {v.title}
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Shortcut Helper */}
        <div className="p-2.5 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center space-x-3">
            <span><kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded">ESC</kbd> to close</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded">task:</kbd> for new task</span>
          </div>
          <span className="flex items-center space-x-1 font-medium text-indigo-600 dark:text-indigo-400">
            <Sparkles className="w-3 h-3" />
            <span>OfficeMind Command Engine</span>
          </span>
        </div>
      </div>
    </div>
  );
};
