import React, { useState } from 'react';
import axios from 'axios';
import { AlignLeft, Loader2, Sparkles, Copy, Check } from 'lucide-react';

const TextSummarizer = () => {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const user = JSON.parse(localStorage.getItem('oneai_user'));

  const handleSummarize = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setSummary('');

    try {
      const response = await axios.post('http://localhost:8000/api/summarize', { 
        text: text,
        user_id: user?.id 
      });
      setSummary(response.data.result);
    } catch (error) {
      setSummary("Error: Could not generate summary.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if(summary){
       navigator.clipboard.writeText(summary);
       setCopied(true);
       setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="animate-in fade-in duration-500 max-w-5xl">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <AlignLeft className="text-green-500" size={32} />
          Text Summarizer
        </h2>
        <p className="text-gray-400 mt-1">Condense long articles and documents into digestible insights.</p>
      </header>

      <div className="bg-card border border-gray-800 rounded-3xl p-2 shadow-2xl flex flex-col xl:flex-row gap-2">
        <div className="flex-1 p-6 relative group">
          <div className="mb-3 flex justify-between items-center">
            <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Original Source</label>
            <span className="text-xs text-gray-500 bg-gray-900 border border-gray-800 px-3 py-1 rounded-full">{text.length > 0 ? text.split(' ').length : 0} Words</span>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your long text here..."
            className="w-full h-80 bg-transparent text-gray-200 placeholder-gray-600 outline-none resize-none text-lg leading-relaxed"
          ></textarea>
        </div>

        <div className="flex flex-col justify-center items-center px-4 py-6 xl:py-0">
          <button
            onClick={handleSummarize}
            disabled={loading || !text.trim()}
            className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)] disabled:opacity-50 disabled:shadow-none transition-all hover:scale-105 active:scale-95 z-10"
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} fill="currentColor" />}
          </button>
        </div>

        <div className="flex-1 bg-gray-900/50 rounded-2xl p-6 border border-gray-800 relative">
          <div className="mb-3 flex justify-between items-center">
             <label className="text-sm font-semibold text-green-500 uppercase tracking-widest">AI Summary</label>
             {summary && (
               <button onClick={copyToClipboard} className="text-gray-400 hover:text-white flex items-center gap-1 text-sm bg-gray-800 px-3 py-1 rounded-full transition-colors">
                 {copied ? <><Check size={14} className="text-green-500"/> Copied</> : <><Copy size={14} /> Copy</>}
               </button>
             )}
          </div>
          <div className="w-full h-80 overflow-y-auto text-white text-lg leading-relaxed z-10 relative whitespace-pre-wrap">
            {summary || (
               <div className="absolute inset-0 flex items-center justify-center text-gray-600 flex-col gap-4">
                  <AlignLeft size={48} className="opacity-20" />
                  <p className="text-sm w-3/4 text-center">Summary will appear here. The AI will extract the most crucial points.</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextSummarizer;
