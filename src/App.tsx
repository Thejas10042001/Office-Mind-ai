import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { RightPanel } from './components/RightPanel';
import { ChatWorkspace } from './components/ChatWorkspace';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { KnowledgeBaseView } from './components/KnowledgeBaseView';
import { ResumeScreenerView } from './components/ResumeScreenerView';
import { MeetingHubView } from './components/MeetingHubView';
import { TaskCalendarView } from './components/TaskCalendarView';
import { CommandPalette } from './components/CommandPalette';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { SettingsModal } from './components/SettingsModal';
import { AgentId, AgentInfo, AppTheme, ChatMessage, ExplainableMetadata, SmartSuggestion, UploadedFile, UserProfile } from './types';
import { SYSTEM_AGENTS } from './data/agents';

export default function App() {
  const [activeAgentId, setActiveAgentId] = useState<AgentId>('router');
  const [activeView, setActiveView] = useState<string>('chat');
  const [theme, setTheme] = useState<AppTheme>('light');
  const [ttsVoice, setTtsVoice] = useState<string>('Kore');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);

  const [recentFiles, setRecentFiles] = useState<UploadedFile[]>([]);
  const [attachedFile, setAttachedFile] = useState<UploadedFile | null>(null);

  const [lastExplainable, setLastExplainable] = useState<ExplainableMetadata | undefined>(undefined);
  const [lastSuggestions, setLastSuggestions] = useState<SmartSuggestion[]>([]);

  const [user, setUser] = useState<UserProfile>({
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@officemind.ai',
    role: 'Vice President of Product & Operations',
    company: 'OfficeMind Enterprise'
  });

  // Apply theme class to document root
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'corporate', 'glass');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else if (theme === 'corporate') {
      root.classList.add('corporate');
    }
  }, [theme]);

  // Speech Recognition (STT) setup
  const toggleRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech Recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
    } else {
      try {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setIsRecording(true);
        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            handleSendMessage(transcript, attachedFile || undefined);
          }
          setIsRecording(false);
        };
        recognition.onerror = () => setIsRecording(false);
        recognition.onend = () => setIsRecording(false);

        recognition.start();
      } catch (err) {
        console.warn('Speech recognition start error:', err);
        setIsRecording(false);
      }
    }
  };

  const activeAgentObj = SYSTEM_AGENTS.find(a => a.id === activeAgentId) || SYSTEM_AGENTS[0];

  const handleSendMessage = async (text: string, file?: UploadedFile) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachments: file ? [file] : undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setIsProcessing(true);
    setAttachedFile(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          selectedAgentId: activeAgentId,
          fileContext: file || null,
          chatHistory: messages.slice(-4)
        })
      });

      const data = await res.json();

      const agentMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'agent',
        agentId: data.agentId || activeAgentId,
        content: data.content,
        timestamp: data.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        explainable: data.explainable,
        suggestions: data.suggestions,
        chartData: data.chartData,
        mermaidCode: data.mermaidCode
      };

      setMessages(prev => [...prev, agentMsg]);
      if (data.agentId && data.agentId !== activeAgentId) {
        setActiveAgentId(data.agentId);
      }
      if (data.explainable) setLastExplainable(data.explainable);
      if (data.suggestions) setLastSuggestions(data.suggestions);

    } catch (err) {
      console.error('Chat API Error:', err);
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'agent',
        agentId: activeAgentId,
        content: 'I encountered a connection error. Please verify your GEMINI_API_KEY environment variable in AI Studio Secrets panel.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleExecuteSuggestion = async (s: SmartSuggestion) => {
    if (s.actionType === 'export_pdf') {
      const markdownContent = messages.map(m => `**${m.sender.toUpperCase()}**: ${m.content}`).join('\n\n');
      const blob = new Blob([markdownContent], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `OfficeMind_Report_${Date.now()}.md`;
      a.click();
    } else if (s.actionType === 'create_task') {
      await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: s.payload?.title || 'Action item from AI Chat',
          priority: 'medium',
          assignedAgent: activeAgentId
        })
      });
      setActiveView('tasks');
    } else if (s.actionType === 'send_email') {
      setActiveAgentId('email');
      setActiveView('chat');
      handleSendMessage(`Draft an executive email based on our previous findings regarding: ${s.payload?.subject || 'Report Findings'}`);
    } else if (s.actionType === 'generate_mindmap') {
      handleSendMessage('Generate a Mermaid flowchart diagram outlining the process steps discussed.');
    }
  };

  const handleFileUpload = (file: UploadedFile) => {
    setRecentFiles(prev => [file, ...prev]);
    setAttachedFile(file);
    setIsUploadModalOpen(false);
  };

  const handleQuickTaskCreate = async (title: string) => {
    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title,
        priority: 'high',
        assignedAgent: 'task'
      })
    });
    setActiveView('tasks');
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        activeAgent={activeAgentObj}
        activeView={activeView}
        theme={theme}
        setTheme={setTheme}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        isRecording={isRecording}
        onToggleRecording={toggleRecording}
        user={user}
      />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Navigation Sidebar */}
        <Sidebar
          activeAgentId={activeAgentId}
          onSelectAgent={(agId) => {
            setActiveAgentId(agId);
            setActiveView('chat');
          }}
          activeView={activeView}
          onSelectView={setActiveView}
          recentFiles={recentFiles}
          onOpenUploadModal={() => setIsUploadModalOpen(true)}
        />

        {/* Center Main Workspace Area */}
        <main className="flex-1 flex overflow-hidden">
          {activeView === 'chat' && (
            <ChatWorkspace
              activeAgent={activeAgentObj}
              messages={messages}
              onSendMessage={handleSendMessage}
              isProcessing={isProcessing}
              onExecuteSuggestion={handleExecuteSuggestion}
              onOpenUploadModal={() => setIsUploadModalOpen(true)}
              attachedFile={attachedFile}
              onRemoveAttachment={() => setAttachedFile(null)}
              onSelectAgent={setActiveAgentId}
              ttsVoice={ttsVoice}
            />
          )}

          {activeView === 'dashboard' && (
            <ExecutiveDashboard
              onSelectAgent={(agId) => {
                setActiveAgentId(agId);
                setActiveView('chat');
              }}
              onSelectView={setActiveView}
            />
          )}

          {activeView === 'knowledge' && (
            <KnowledgeBaseView />
          )}

          {activeView === 'resume' && (
            <ResumeScreenerView />
          )}

          {activeView === 'meetings' && (
            <MeetingHubView />
          )}

          {activeView === 'tasks' && (
            <TaskCalendarView />
          )}
        </main>

        {/* Right Sidebar: AI Context & Insights Panel */}
        <RightPanel
          explainable={lastExplainable}
          suggestions={lastSuggestions}
          onExecuteSuggestion={handleExecuteSuggestion}
          selectedFileCount={recentFiles.length}
        />
      </div>

      {/* Keyboard Command Palette Overlay */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectAgent={(agId) => {
          setActiveAgentId(agId);
          setActiveView('chat');
        }}
        onSelectView={setActiveView}
        onQuickTaskCreate={handleQuickTaskCreate}
      />

      {/* File Upload Modal */}
      <DocumentViewerModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onFileUpload={handleFileUpload}
      />

      {/* System Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        theme={theme}
        setTheme={setTheme}
        user={user}
        setUser={setUser}
        ttsVoice={ttsVoice}
        setTtsVoice={setTtsVoice}
      />
    </div>
  );
}
