import React, { useState } from 'react';
import {
  Upload,
  FileText,
  X,
  FileCheck,
  Loader2,
  Sparkles,
  File,
  Table,
  Image as ImageIcon
} from 'lucide-react';
import { UploadedFile } from '../types';

interface DocumentViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFileUpload: (file: UploadedFile) => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  isOpen,
  onClose,
  onFileUpload
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [uploadedPreview, setUploadedPreview] = useState<UploadedFile | null>(null);

  if (!isOpen) return null;

  const handleFileProcess = async (fileObj: File) => {
    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Str = reader.result as string;

        // Call backend processing endpoint
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: fileObj.name,
            fileType: fileObj.type || fileObj.name,
            fileBase64: base64Str,
            rawText: fileObj.type.includes('text') ? base64Str : ''
          })
        });

        const data = await res.json();
        if (data.file) {
          setUploadedPreview(data.file);
          onFileUpload(data.file);
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(fileObj);
    } catch (err) {
      console.error('File process error:', err);
      setIsUploading(false);
    }
  };

  const handlePasteTextUpload = async () => {
    if (!pastedText.trim()) return;
    setIsUploading(true);
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fileName: `Pasted_Note_${Date.now().toString().slice(-4)}.txt`,
        fileType: 'text/plain',
        rawText: pastedText
      })
    });
    const data = await res.json();
    if (data.file) {
      setUploadedPreview(data.file);
      onFileUpload(data.file);
    }
    setIsUploading(false);
    setPastedText('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 border border-indigo-200 dark:border-indigo-800">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Document Intelligence File Upload
              </h3>
              <p className="text-xs text-slate-500">
                Supports PDF, Word, CSV, Excel, Images & Raw Text for instant AI indexing.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-4">
          {/* Drag and Drop Zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={e => {
              e.preventDefault();
              setDragActive(false);
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFileProcess(e.dataTransfer.files[0]);
              }
            }}
            className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
              dragActive
                ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 scale-[1.01]'
                : 'border-slate-300 dark:border-slate-700 hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-800/40'
            }`}
          >
            {isUploading ? (
              <div className="flex flex-col items-center justify-center space-y-2 py-4">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Multimodal Extractor Processing Document...
                </p>
                <p className="text-xs text-slate-400">
                  Parsing text, tables, image metadata with Gemini 3.6 Flash.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    Drag and drop your file here, or{' '}
                    <label className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">
                      browse
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.docx,.doc,.txt,.csv,.xlsx,.xls,.png,.jpg,.jpeg"
                        onChange={e => {
                          if (e.target.files && e.target.files[0]) {
                            handleFileProcess(e.target.files[0]);
                          }
                        }}
                      />
                    </label>
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    PDF, DOCX, CSV, Excel, TXT, PNG, JPG up to 25MB
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Raw Text Paste */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span>Or Paste Direct Document / Text Snippet:</span>
            </label>
            <textarea
              rows={3}
              value={pastedText}
              onChange={e => setPastedText(e.target.value)}
              placeholder="Paste contract terms, meeting transcripts, resume plain text..."
              className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-indigo-500"
            />
            {pastedText.trim() && (
              <button
                onClick={handlePasteTextUpload}
                disabled={isUploading}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-sm transition-all flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Process Text Snippet</span>
              </button>
            )}
          </div>

          {/* Success Preview */}
          {uploadedPreview && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <FileCheck className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                    Document Extracted: {uploadedPreview.name}
                  </p>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400 line-clamp-1">
                    {uploadedPreview.summary}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-medium text-xs hover:bg-emerald-700"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
