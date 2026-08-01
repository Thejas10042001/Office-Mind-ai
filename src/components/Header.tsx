import React from 'react';
import {
  Brain,
  Search,
  Command,
  Sun,
  Moon,
  Sparkles,
  Mic,
  MicOff,
  User,
  SlidersHorizontal,
  ChevronDown,
  Layers,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { AgentInfo, AppTheme, UserProfile } from '../types';

interface HeaderProps {
  activeAgent: AgentInfo;
  activeView: string;
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  onOpenCommandPalette: () => void;
  onOpenSettings: () => void;
  isRecording: boolean;
  onToggleRecording: () => void;
  user: UserProfile;
}

export const Header: React.FC<HeaderProps> = ({
  activeAgent,
  activeView,
  theme,
  setTheme,
  onOpenCommandPalette,
  onOpenSettings,
  isRecording,
  onToggleRecording,
  user
}) => {
  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 flex items-center justify-between sticky top-0 z-30 transition-colors">
      {/* Brand & Active Agent Indicator */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Brain className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold text-slate-900 dark:text-white text-lg tracking-tight">
                OfficeMind <span className="text-indigo-600 dark:text-indigo-400">AI</span>
              </h1>
              <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                Enterprise
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Multi-Agent Office Assistant
            </p>
          </div>
        </div>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1 hidden md:block" />

        {/* Active View / Agent Badge */}
        <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
            Active: <strong className="text-indigo-600 dark:text-indigo-400">{activeAgent.name}</strong>
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded ${activeAgent.badgeColor} border font-medium`}>
            {activeAgent.role}
          </span>
        </div>
      </div>

      {/* Global Command Bar & Actions */}
      <div className="flex items-center space-x-2.5">
        {/* Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-slate-500 dark:text-slate-400 text-xs transition-all border border-slate-200 dark:border-slate-700/60 group"
          title="Command Palette (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 transition-colors" />
          <span className="hidden sm:inline">Search agents, tools, tasks...</span>
          <kbd className="hidden md:inline-flex items-center space-x-0.5 px-1.5 py-0.5 text-[10px] font-medium bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-700 shadow-2xs">
            <Command className="w-2.5 h-2.5" />
            <span>K</span>
          </kbd>
        </button>

        {/* Speech to Text Toggle */}
        <button
          onClick={onToggleRecording}
          className={`p-2 rounded-lg border transition-all ${
            isRecording
              ? 'bg-rose-500 text-white border-rose-600 animate-pulse shadow-md shadow-rose-500/30'
              : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
          }`}
          title={isRecording ? 'Listening... Click to stop' : 'Voice Input (Speech-to-Text)'}
        >
          {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>

        {/* Theme Selector */}
        <div className="relative group">
          <button
            onClick={() => {
              const themes: AppTheme[] = ['light', 'dark', 'corporate', 'glass'];
              const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
              setTheme(themes[nextIndex]);
            }}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
            title={`Current theme: ${theme.toUpperCase()}. Click to switch.`}
          >
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-indigo-400" />
            ) : theme === 'corporate' ? (
              <Building2 className="w-4 h-4 text-blue-600" />
            ) : (
              <Sun className="w-4 h-4 text-amber-500" />
            )}
          </button>
        </div>

        {/* Settings button */}
        <button
          onClick={onOpenSettings}
          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors"
          title="System Settings"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>

        {/* User Profile Avatar */}
        <div className="flex items-center space-x-2 pl-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-slate-800 to-indigo-900 text-white font-medium text-xs flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-2xs">
            {user.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
      </div>
    </header>
  );
};
