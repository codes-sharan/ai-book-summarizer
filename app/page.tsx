'use client';

import { useEffect, useState } from 'react';
import SummaryCard from '@/components/SummaryCard';

type HistoryItem = {
  title: string;
  summary: string;
  date: string;
};

export default function Home() {
  const [bookTitle, setBookTitle] = useState('');
  const [text, setText] = useState('');
  const [tone, setTone] = useState('neutral');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('summaries');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('summaries', JSON.stringify(history));
  }, [history]);

  const summarize = async () => {
    if (!bookTitle && !text) return;

    setLoading(true);
    setSummary('');
    const res = await fetch('/api/summarize', {
      method: 'POST',
      body: JSON.stringify({ title: bookTitle, text, tone }),
    });
    const data = await res.json();
    setSummary(data.summary);

    const newEntry: HistoryItem = {
      title: bookTitle || 'Pasted Text',
      summary: data.summary,
      date: new Date().toLocaleString(),
    };
    setHistory([newEntry, ...history]);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-full shadow-sm mb-4">
            <div className="bg-indigo-100 p-3 rounded-full">
              <span className="text-2xl">📚</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              AI Book Summarizer
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Generate beautiful summaries of books or text content in your preferred tone
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Book Title
                  </label>
                  <input
                    type="text"
                    placeholder="Enter book title..."
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Book Content
                  </label>
                  <textarea
                    placeholder="Paste text content here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={6}
                    className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 focus:outline-none transition"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Summary Tone
                    </label>
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:outline-none appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiA3ODc5OEIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cG9seWxpbmUgcG9pbnRzPSI2IDkgMTIgMTUgMTggOSI+PC9wb2x5bGluZT48L3N2Zz4=')] bg-no-repeat bg-right-4 bg-origin-content"
                    >
                      <option value="neutral">Neutral</option>
                      <option value="casual">Casual</option>
                      <option value="academic">Academic</option>
                      <option value="funny">Humorous</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={summarize}
                      disabled={loading}
                      className={`w-full py-4 px-6 rounded-xl font-medium text-white transition-all
                        ${loading 
                          ? 'bg-indigo-400 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                        }`}
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          Summarizing...
                        </span>
                      ) : (
                        <span>Generate Summary</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Latest Summary */}
            {summary && (
              <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl shadow-lg overflow-hidden">
                <div className="border-b border-indigo-100 px-6 py-4">
                  <h2 className="text-xl font-semibold text-indigo-800 flex items-center gap-2">
                    <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">✨</span>
                    Latest Summary
                  </h2>
                </div>
                <SummaryCard 
                  title={bookTitle || 'Pasted Text'} 
                  summary={summary} 
                  date="Just now" 
                />
              </div>
            )}
          </div>

          {/* History Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 sticky top-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <span className="bg-purple-100 text-purple-600 p-2 rounded-lg">🕘</span>
                  Recent Summaries
                </h2>
                {history.length > 0 && (
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-1 rounded-full">
                    {history.length}
                  </span>
                )}
              </div>

              {history.length > 0 ? (
                <div className="space-y-5 max-h-[calc(100vh-250px)] overflow-y-auto pr-2">
                  {history.map((item, i) => (
                    <SummaryCard key={i} {...item} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <div className="mx-auto bg-gray-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <span className="text-2xl">📁</span>
                  </div>
                  <p className="text-gray-500">No summaries yet</p>
                  <p className="text-gray-400 text-sm mt-2">
                    Your generated summaries will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}