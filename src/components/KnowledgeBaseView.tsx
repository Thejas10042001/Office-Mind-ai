import React, { useState, useEffect } from 'react';
import { Database, Search, Plus, Tag, Calendar, FileText, Check, Sparkles, BookOpen } from 'lucide-react';
import { KnowledgeDoc } from '../types';

export const KnowledgeBaseView: React.FC = () => {
  const [docs, setDocs] = useState<KnowledgeDoc[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddingDoc, setIsAddingDoc] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('HR & Policies');
  const [newContent, setNewContent] = useState('');

  const fetchDocs = (q: string = '') => {
    fetch(`/api/knowledge?q=${encodeURIComponent(q)}`)
      .then(res => res.json())
      .then(data => setDocs(data.documents || []))
      .catch(err => console.warn('Fetch knowledge docs error:', err));
  };

  useEffect(() => {
    fetchDocs(searchQuery);
  }, [searchQuery]);

  const handleCreateDoc = async () => {
    if (!newTitle || !newContent) return;
    const res = await fetch('/api/knowledge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTitle,
        category: newCategory,
        content: newContent,
        tags: [newCategory, 'Company']
      })
    });
    const data = await res.json();
    if (data.success) {
      setIsAddingDoc(false);
      setNewTitle('');
      setNewContent('');
      fetchDocs();
    }
  };

  const categories = ['All', 'Finance & HR', 'HR Policies', 'Sales & Growth', 'IT & Operations'];

  const filteredDocs = selectedCategory === 'All'
    ? docs
    : docs.filter(d => d.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 p-6 overflow-y-auto space-y-6 custom-scrollbar">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Enterprise Knowledge Base Repository
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Indexed company documents, handbooks, SOPs, and travel/finance policies accessible by Knowledge Base Agent.
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsAddingDoc(true)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-md transition-all flex items-center space-x-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Knowledge Article</span>
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Semantic search policies, SOPs, terms..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center space-x-1 overflow-x-auto custom-scrollbar w-full sm:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3 flex flex-col justify-between hover:border-purple-500/50 transition-all group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                  {doc.category}
                </span>
                <span className="text-[10px] text-slate-400 flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{doc.updatedAt}</span>
                </span>
              </div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm group-hover:text-indigo-600 transition-colors">
                {doc.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-4">
                {doc.content}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {doc.tags.map((t, idx) => (
                  <span key={idx} className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Document Modal */}
      {isAddingDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xl w-full max-w-lg space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Add Knowledge Article to Repository
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Article Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Security & Password Renewal Policy"
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                >
                  <option value="Finance & HR">Finance & HR</option>
                  <option value="HR Policies">HR Policies</option>
                  <option value="Sales & Growth">Sales & Growth</option>
                  <option value="IT & Operations">IT & Operations</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Content Text</label>
                <textarea
                  rows={5}
                  value={newContent}
                  onChange={e => setNewContent(e.target.value)}
                  placeholder="Paste article details or policy terms..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                onClick={() => setIsAddingDoc(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateDoc}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-sm"
              >
                Save & Index Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
