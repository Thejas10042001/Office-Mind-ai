import React, { useState } from 'react';
import { SlidersHorizontal, X, Sun, Moon, Building2, User, Key, Check, Bot } from 'lucide-react';
import { AppTheme, UserProfile } from '../types';
import { SYSTEM_AGENTS } from '../data/agents';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: AppTheme;
  setTheme: (t: AppTheme) => void;
  user: UserProfile;
  setUser: (u: UserProfile) => void;
  ttsVoice: string;
  setTtsVoice: (v: string) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  theme,
  setTheme,
  user,
  setUser,
  ttsVoice,
  setTtsVoice
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'agents' | 'profile'>('general');
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <SlidersHorizontal className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              OfficeMind AI Settings & Preferences
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-4 bg-slate-50 dark:bg-slate-900/50 text-xs font-medium">
          <button
            onClick={() => setActiveTab('general')}
            className={`py-2.5 px-3 border-b-2 transition-all ${
              activeTab === 'general'
                ? 'border-indigo-600 text-indigo-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            General & Theme
          </button>
          <button
            onClick={() => setActiveTab('agents')}
            className={`py-2.5 px-3 border-b-2 transition-all ${
              activeTab === 'agents'
                ? 'border-indigo-600 text-indigo-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            Multi-Agent Config
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-2.5 px-3 border-b-2 transition-all ${
              activeTab === 'profile'
                ? 'border-indigo-600 text-indigo-600 font-semibold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            User Profile
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4 text-xs custom-scrollbar">
          {activeTab === 'general' && (
            <div className="space-y-4">
              <div>
                <label className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                  Appearance Theme
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'light', name: 'Light Modern', icon: <Sun className="w-4 h-4 text-amber-500" /> },
                    { id: 'dark', name: 'Dark Slate', icon: <Moon className="w-4 h-4 text-indigo-400" /> },
                    { id: 'corporate', name: 'Corporate Blue', icon: <Building2 className="w-4 h-4 text-blue-600" /> },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id as AppTheme)}
                      className={`p-3 rounded-xl border flex flex-col items-center space-y-2 transition-all ${
                        theme === t.id
                          ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {t.icon}
                      <span>{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                  Text-To-Speech Default Voice (gemini-3.1-flash-tts-preview)
                </label>
                <select
                  value={ttsVoice}
                  onChange={e => setTtsVoice(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
                >
                  <option value="Kore">Kore (Balanced & Warm)</option>
                  <option value="Zephyr">Zephyr (Professional Executive)</option>
                  <option value="Puck">Puck (Energetic & Clear)</option>
                  <option value="Charon">Charon (Deep & Authoritative)</option>
                </select>
              </div>

              <div className="pt-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <p className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Server-Side Gemini API Key
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                  Managed automatically via AI Studio Secrets panel (`GEMINI_API_KEY`). All agent requests execute securely server-side.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'agents' && (
            <div className="space-y-3">
              <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                Configured 10 active agents with specialized system instructions and Google Search grounding capabilities.
              </p>
              <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
                {SYSTEM_AGENTS.map((ag) => (
                  <div
                    key={ag.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className={`p-1.5 rounded-md ${ag.badgeColor} border`}>
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{ag.name}</p>
                        <p className="text-[10px] text-slate-400">{ag.role}</p>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={e => setUser({ ...user, name: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Corporate Email</label>
                <input
                  type="email"
                  value={user.email}
                  onChange={e => setUser({ ...user, email: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Job Role</label>
                  <input
                    type="text"
                    value={user.role}
                    onChange={e => setUser({ ...user, role: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Company</label>
                  <input
                    type="text"
                    value={user.company}
                    onChange={e => setUser({ ...user, company: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex items-center justify-between">
          {savedSuccess && (
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center space-x-1">
              <Check className="w-4 h-4" />
              <span>Settings saved!</span>
            </span>
          )}
          <div className="ml-auto flex items-center space-x-2">
            <button
              onClick={() => {
                setSavedSuccess(true);
                setTimeout(() => {
                  setSavedSuccess(false);
                  onClose();
                }, 600);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-sm transition-all"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
