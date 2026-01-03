import React, { useEffect, useState } from 'react';
import { advisoryService } from '../services/api';
import { aiService } from '../services/ai';
import { Advisory } from '../types';
import { Filter, Search, Sparkles, Loader2, X } from 'lucide-react';

const Advisories: React.FC = () => {
  const [advisories, setAdvisories] = useState<Advisory[]>([]);
  const [filtered, setFiltered] = useState<Advisory[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState('');
  const [cropFilter, setCropFilter] = useState('All');
  const [seasonFilter, setSeasonFilter] = useState('All');

  // AI Advice State
  const [aiAdvice, setAiAdvice] = useState<{ query: string; content: string } | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const data = await advisoryService.getAll();
      const approved = data.filter(a => a.status === 'approved');
      setAdvisories(approved);
      setFiltered(approved);
      setLoading(false);
    };
    fetch();
  }, []);

  useEffect(() => {
    let result = advisories;
    if (search) {
      result = result.filter(a => a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase()));
    }
    if (cropFilter !== 'All') {
      result = result.filter(a => a.crop === cropFilter);
    }
    if (seasonFilter !== 'All') {
      result = result.filter(a => a.season === seasonFilter);
    }
    setFiltered(result);
  }, [search, cropFilter, seasonFilter, advisories]);

  const handleAiAdvice = async () => {
    if (!search.trim()) return;
    
    setIsGeneratingAi(true);
    setAiAdvice(null);
    try {
      const content = await aiService.generateInstantAdvice(search);
      setAiAdvice({ query: search, content });
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const crops = ['All', ...Array.from(new Set(advisories.map(a => a.crop)))];
  const seasons = ['All', 'Summer', 'Winter', 'Monsoon', 'Spring'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Farming Advisories</h1>
        <p className="text-gray-500 dark:text-gray-400">Expert guidance for your crops</p>
      </div>

      <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row gap-4 transition-colors">
        <div className="flex-1 relative flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search or describe your problem..." 
              className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAiAdvice()}
            />
          </div>
          <button
            onClick={handleAiAdvice}
            disabled={!search.trim() || isGeneratingAi}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            title="Generate custom advice using AI based on your search"
          >
            {isGeneratingAi ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
            <span className="hidden sm:inline">Ask AI</span>
          </button>
        </div>
        <div className="flex gap-2">
          <select 
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
          >
            {crops.map(c => <option key={c} value={c}>{c === 'All' ? 'All Crops' : c}</option>)}
          </select>
          <select 
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
            value={seasonFilter}
            onChange={(e) => setSeasonFilter(e.target.value)}
          >
            {seasons.map(s => <option key={s} value={s}>{s === 'All' ? 'All Seasons' : s}</option>)}
          </select>
        </div>
      </div>

      {/* AI Advice Result */}
      {aiAdvice && (
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border border-purple-100 dark:border-purple-800 rounded-xl p-6 relative animate-fade-in">
          <button 
            onClick={() => setAiAdvice(null)} 
            className="absolute top-4 right-4 text-purple-400 hover:text-purple-600 dark:hover:text-purple-200"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/50 rounded-lg text-purple-600 dark:text-purple-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">AI Generated Advice</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 italic">Based on: "{aiAdvice.query}"</p>
              <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{aiAdvice.content}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="col-span-3 text-center text-gray-500 dark:text-gray-400">Loading advisories...</p>
        ) : filtered.length === 0 && !aiAdvice ? (
          <div className="col-span-3 text-center py-10">
             <p className="text-gray-500 dark:text-gray-400 mb-4">No advisories found matching your criteria.</p>
             <button onClick={handleAiAdvice} className="text-purple-600 dark:text-purple-400 font-medium hover:underline flex items-center justify-center gap-1 mx-auto">
               <Sparkles className="w-4 h-4" /> Generate advice for "{search}"
             </button>
          </div>
        ) : (
          filtered.map(item => (
            <div key={item.id} className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-md transition-all duration-300">
              <div className={`h-2 ${
                item.severity === 'high' ? 'bg-red-500' : 
                item.severity === 'medium' ? 'bg-orange-500' : 'bg-emerald-500'
              }`}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-semibold px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded">
                    {item.season}
                  </span>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{item.content}</p>
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <span className="font-medium text-emerald-600 dark:text-emerald-400">{item.crop}</span>
                  <span>By {item.authorName}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Advisories;