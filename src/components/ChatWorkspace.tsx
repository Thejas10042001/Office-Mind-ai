import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Paperclip,
  Bot,
  User,
  Sparkles,
  Volume2,
  VolumeX,
  Copy,
  Check,
  FileDown,
  Layers,
  ChevronDown,
  ChevronUp,
  Brain,
  ShieldCheck,
  RefreshCw,
  Loader2,
  Zap,
  CheckSquare,
  Mail,
  GitFork,
  FileText
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { AgentInfo, ChatMessage, ExplainableMetadata, SmartSuggestion, UploadedFile, AgentId } from '../types';
import { SYSTEM_AGENTS } from '../data/agents';
import { MermaidRenderer } from './MermaidRenderer';

interface ChatWorkspaceProps {
  activeAgent: AgentInfo;
  messages: ChatMessage[];
  onSendMessage: (content: string, attachment?: UploadedFile) => void;
  isProcessing: boolean;
  onExecuteSuggestion: (suggestion: SmartSuggestion) => void;
  onOpenUploadModal: () => void;
  attachedFile: UploadedFile | null;
  onRemoveAttachment: () => void;
  onSelectAgent: (agentId: AgentId) => void;
  ttsVoice: string;
}

export const ChatWorkspace: React.FC<ChatWorkspaceProps> = ({
  activeAgent,
  messages,
  onSendMessage,
  isProcessing,
  onExecuteSuggestion,
  onOpenUploadModal,
  attachedFile,
  onRemoveAttachment,
  onSelectAgent,
  ttsVoice
}) => {
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [expandedExplainableId, setExpandedExplainableId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isProcessing]);

  const handleSend = () => {
    if (!input.trim() && !attachedFile) return;
    onSendMessage(input, attachedFile || undefined);
    setInput('');
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePlayTTS = async (text: string, msgId: string) => {
    if (playingAudioId === msgId) {
      window.speechSynthesis.cancel();
      setPlayingAudioId(null);
      return;
    }

    try {
      setPlayingAudioId(msgId);
      // First try backend gemini-3.1-flash-tts-preview
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice: ttsVoice })
      });
      const data = await res.json();

      if (data.audioBase64) {
        const audio = new Audio(`data:audio/pcm;base64,${data.audioBase64}`);
        audio.onended = () => setPlayingAudioId(null);
        audio.play().catch(() => {
          // Web Speech Fallback
          fallbackWebSpeech(text, msgId);
        });
      } else {
        fallbackWebSpeech(text, msgId);
      }
    } catch (e) {
      fallbackWebSpeech(text, msgId);
    }
  };

  const fallbackWebSpeech = (text: string, msgId: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.slice(0, 300));
      utterance.onend = () => setPlayingAudioId(null);
      utterance.onerror = () => setPlayingAudioId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setPlayingAudioId(null);
    }
  };

  const CHART_COLORS = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4rem)] bg-white dark:bg-slate-950 overflow-hidden relative">
      {/* Active Agent Banner */}
      <div className="px-5 py-2.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-xl ${activeAgent.badgeColor} border shadow-2xs`}>
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-slate-900 dark:text-white text-sm">
                {activeAgent.name}
              </h2>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold border border-emerald-200 dark:border-emerald-800">
                Online
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activeAgent.description}
            </p>
          </div>
        </div>

        {/* Quick Agent Switcher */}
        <div className="hidden lg:flex items-center space-x-1.5 text-xs text-slate-500">
          <span className="font-medium">Switch Agent:</span>
          {SYSTEM_AGENTS.slice(0, 4).map(ag => (
            <button
              key={ag.id}
              onClick={() => onSelectAgent(ag.id)}
              className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                activeAgent.id === ag.id
                  ? 'bg-indigo-600 text-white font-bold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {ag.name.replace(' Agent', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Brain className="w-8 h-8 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                How can OfficeMind AI assist your team today?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Choose an agent or ask any office query. I automatically route requests across document extraction, research, meeting minutes, resumes, data analytics, and task planning.
              </p>
            </div>

            {/* Quick Starter Prompts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full pt-2">
              {[
                { text: 'Analyze sales data & generate forecast chart', agent: 'analytics' },
                { text: 'Compare uploaded resume against Job Description', agent: 'resume' },
                { text: 'Summarize meeting transcript into action items', agent: 'meeting' },
                { text: 'Research market trends for AI Copilots with citations', agent: 'research' }
              ].map((starter, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectAgent(starter.agent as AgentId);
                    onSendMessage(starter.text);
                  }}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-800 text-left transition-all text-xs font-medium text-slate-700 dark:text-slate-300 group"
                >
                  <p className="group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    "{starter.text}"
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isAgent = msg.sender === 'agent';
            const agObj = msg.agentId ? SYSTEM_AGENTS.find(a => a.id === msg.agentId) : activeAgent;

            return (
              <div
                key={msg.id}
                className={`flex space-x-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in duration-300`}
              >
                {isAgent && (
                  <div className={`w-8 h-8 rounded-xl ${agObj?.badgeColor || 'bg-indigo-600 text-white'} border flex items-center justify-center shrink-0 shadow-2xs mt-1`}>
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-2xl space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  {/* Sender Name Badge */}
                  <div className={`flex items-center space-x-2 text-[11px] ${msg.sender === 'user' ? 'justify-end text-indigo-600 dark:text-indigo-400 font-semibold' : 'text-slate-500'}`}>
                    <span>{msg.sender === 'user' ? 'You' : agObj?.name || 'OfficeMind AI'}</span>
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  {/* Attachments Card */}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {msg.attachments.map((file) => (
                        <div key={file.id} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs flex items-center space-x-2">
                          <FileText className="w-4 h-4 text-indigo-500" />
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{file.name}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                      msg.sender === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-none font-medium'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-tl-none whitespace-pre-wrap'
                    }`}
                  >
                    {msg.content}

                    {/* Inline Mermaid Chart */}
                    {msg.mermaidCode && (
                      <MermaidRenderer chart={msg.mermaidCode} />
                    )}

                    {/* Inline Recharts Visualization */}
                    {msg.chartData && (
                      <div className="my-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                          📊 {msg.chartData.title}
                        </h4>
                        <div className="h-56">
                          <ResponsiveContainer width="100%" height="100%">
                            {msg.chartData.type === 'line' ? (
                              <LineChart data={msg.chartData.data}>
                                <XAxis dataKey={msg.chartData.xAxisKey} stroke="#94a3b8" fontSize={10} />
                                <YAxis stroke="#94a3b8" fontSize={10} />
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                                {msg.chartData.dataKeys.map((k, i) => (
                                  <Line key={k} type="monotone" dataKey={k} stroke={CHART_COLORS[i % CHART_COLORS.length]} strokeWidth={2} />
                                ))}
                              </LineChart>
                            ) : (
                              <BarChart data={msg.chartData.data}>
                                <XAxis dataKey={msg.chartData.xAxisKey} stroke="#94a3b8" fontSize={10} />
                                <YAxis stroke="#94a3b8" fontSize={10} />
                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                                {msg.chartData.dataKeys.map((k, i) => (
                                  <Bar key={k} dataKey={k} fill={CHART_COLORS[i % CHART_COLORS.length]} radius={[4, 4, 0, 0]} />
                                ))}
                              </BarChart>
                            )}
                          </ResponsiveContainer>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Message Action Bar (Copy, TTS, Explainable Toggle) */}
                  {isAgent && (
                    <div className="flex items-center space-x-2 pt-1 text-[11px] text-slate-400">
                      <button
                        onClick={() => handleCopyText(msg.content, msg.id)}
                        className="flex items-center space-x-1 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                      >
                        {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>

                      <button
                        onClick={() => handlePlayTTS(msg.content, msg.id)}
                        className="flex items-center space-x-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        {playingAudioId === msg.id ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{playingAudioId === msg.id ? 'Stop Voice' : 'Listen Voice'}</span>
                      </button>

                      {msg.explainable && (
                        <button
                          onClick={() => setExpandedExplainableId(expandedExplainableId === msg.id ? null : msg.id)}
                          className="flex items-center space-x-1 text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Confidence: {msg.explainable.confidenceScore}%</span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Collapsible Explainable AI Accordion */}
                  {isAgent && expandedExplainableId === msg.id && msg.explainable && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-2 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                        <span>Explainable Reasoning Trace</span>
                        <span className="text-[10px] text-indigo-600">{msg.explainable.modelUsed}</span>
                      </div>
                      <ul className="list-disc pl-4 text-slate-600 dark:text-slate-400 space-y-1">
                        {msg.explainable.reasoning.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-800 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs mt-1">
                    U
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Processing Loading Indicator */}
        {isProcessing && (
          <div className="flex space-x-3 items-start animate-in fade-in duration-300">
            <div className={`w-8 h-8 rounded-xl ${activeAgent.badgeColor} border flex items-center justify-center shrink-0 shadow-2xs`}>
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center space-x-3 text-xs text-slate-600 dark:text-slate-300">
              <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>
                <strong>{activeAgent.name}</strong> is reasoning with Gemini 3.6 Flash & executing tools...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form & Suggestions Bar */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md shrink-0 space-y-2">
        {/* Attached File Preview */}
        {attachedFile && (
          <div className="flex items-center justify-between p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs">
            <div className="flex items-center space-x-2">
              <Paperclip className="w-3.5 h-3.5 text-indigo-600" />
              <span className="font-bold text-indigo-900 dark:text-indigo-200">{attachedFile.name}</span>
              <span className="text-[10px] text-slate-400">({attachedFile.type})</span>
            </div>
            <button onClick={onRemoveAttachment} className="text-slate-400 hover:text-rose-500">
              ✕
            </button>
          </div>
        )}

        {/* Input Textarea & Send Button */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenUploadModal}
            className="p-2.5 rounded-xl bg-slate-200/80 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
            title="Attach Document / Spreadsheet / Image"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`Ask ${activeAgent.name} anything (e.g., summarize report, analyze sales, draft email)...`}
            className="flex-1 p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-indigo-500 font-medium"
          />

          <button
            onClick={handleSend}
            disabled={(!input.trim() && !attachedFile) || isProcessing}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-medium shadow-md shadow-indigo-600/30 transition-all flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
