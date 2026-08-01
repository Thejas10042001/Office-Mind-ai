import React from 'react';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  ExternalLink,
  Layers,
  ListOrdered,
  FileCheck,
  Share2,
  FileDown,
  CheckSquare,
  Mail,
  GitFork,
  HelpCircle
} from 'lucide-react';
import { ExplainableMetadata, SmartSuggestion, AgentId } from '../types';
import { SYSTEM_AGENTS } from '../data/agents';

interface RightPanelProps {
  explainable?: ExplainableMetadata;
  suggestions?: SmartSuggestion[];
  onExecuteSuggestion: (suggestion: SmartSuggestion) => void;
  selectedFileCount?: number;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  explainable,
  suggestions = [],
  onExecuteSuggestion,
  selectedFileCount = 0
}) => {
  return (
    <aside className="w-72 bg-slate-50/90 dark:bg-slate-900/90 border-l border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-4rem)] overflow-y-auto p-3.5 space-y-4 shrink-0 text-xs custom-scrollbar">
      {/* Panel Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h2 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
            AI Insights & Context
          </h2>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-semibold border border-indigo-200 dark:border-indigo-800">
          Explainable AI
        </span>
      </div>

      {/* Confidence Score & Performance Metrics */}
      <div className="p-3 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-slate-700 dark:text-slate-300 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>AI Confidence Score</span>
          </div>
          <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">
            {explainable ? `${explainable.confidenceScore}%` : '96%'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-500"
            style={{ width: `${explainable?.confidenceScore || 96}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="p-1.5 rounded bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/40">
            <p className="text-[10px] text-slate-400">Model Used</p>
            <p className="font-semibold text-slate-700 dark:text-slate-200 truncate">
              {explainable?.modelUsed || 'gemini-3.6-flash'}
            </p>
          </div>
          <div className="p-1.5 rounded bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700/40">
            <p className="text-[10px] text-slate-400">Latency</p>
            <p className="font-semibold text-slate-700 dark:text-slate-200">
              {explainable?.timeTakenMs ? `${explainable.timeTakenMs} ms` : '820 ms'}
            </p>
          </div>
        </div>
      </div>

      {/* Collaborating Agents */}
      {explainable?.collaboratingAgents && explainable.collaboratingAgents.length > 0 && (
        <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/80 space-y-2">
          <div className="flex items-center space-x-1.5 font-semibold text-indigo-900 dark:text-indigo-200 text-xs">
            <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Multi-Agent Collaborators</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {explainable.collaboratingAgents.map((agId) => {
              const agObj = SYSTEM_AGENTS.find(a => a.id === agId);
              return (
                <span
                  key={agId}
                  className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 font-medium text-[11px] border border-indigo-200 dark:border-indigo-700 shadow-2xs"
                >
                  {agObj?.name || agId}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Reasoning Steps Trace */}
      {explainable?.reasoning && explainable.reasoning.length > 0 && (
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-2xs space-y-2">
          <div className="flex items-center space-x-1.5 font-semibold text-slate-800 dark:text-slate-200">
            <ListOrdered className="w-3.5 h-3.5 text-indigo-500" />
            <span>LLM Reasoning Trace</span>
          </div>
          <ol className="space-y-1.5 pl-1">
            {explainable.reasoning.map((step, idx) => (
              <li key={idx} className="flex items-start space-x-2 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Grounded Sources / Citations */}
      {explainable?.sourcesUsed && explainable.sourcesUsed.length > 0 && (
        <div className="p-3 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-2xs space-y-2">
          <div className="flex items-center space-x-1.5 font-semibold text-slate-800 dark:text-slate-200">
            <FileCheck className="w-3.5 h-3.5 text-blue-500" />
            <span>Sources & Citations ({explainable.sourcesUsed.length})</span>
          </div>
          <div className="space-y-1.5">
            {explainable.sourcesUsed.map((src, idx) => (
              <div
                key={idx}
                className="p-2 rounded bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700/60 text-[11px]"
              >
                <div className="flex items-center justify-between font-medium text-slate-800 dark:text-slate-200">
                  <span className="truncate pr-1">{src.title}</span>
                  {src.url && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 hover:underline shrink-0"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                {src.snippet && (
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                    {src.snippet}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Smart Suggested Actions */}
      <div className="p-3 rounded-xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-2xs space-y-2">
        <div className="flex items-center space-x-1.5 font-semibold text-slate-800 dark:text-slate-200">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span>Smart Suggested Actions</span>
        </div>
        <div className="space-y-1.5">
          {suggestions.length > 0 ? (
            suggestions.map((s) => (
              <button
                key={s.id}
                onClick={() => onExecuteSuggestion(s)}
                className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-indigo-50 dark:bg-slate-900/60 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200/80 dark:border-slate-700/60 transition-all text-left font-medium text-[11px]"
              >
                <div className="flex items-center space-x-2">
                  {s.actionType === 'export_pdf' && <FileDown className="w-3.5 h-3.5 text-emerald-500" />}
                  {s.actionType === 'create_task' && <CheckSquare className="w-3.5 h-3.5 text-indigo-500" />}
                  {s.actionType === 'send_email' && <Mail className="w-3.5 h-3.5 text-rose-500" />}
                  {s.actionType === 'generate_mindmap' && <GitFork className="w-3.5 h-3.5 text-purple-500" />}
                  <span>{s.label}</span>
                </div>
              </button>
            ))
          ) : (
            <p className="text-[11px] text-slate-400 italic">
              Suggested follow-up actions will appear here as you chat.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
};
