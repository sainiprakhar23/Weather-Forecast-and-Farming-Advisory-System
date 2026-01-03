import React, { useEffect, useState } from 'react';
import { advisoryService } from '../services/api';
import { aiService } from '../services/ai';
import { Advisory } from '../types';
import { useAuth } from '../context/AuthContext';
import { Plus, Check, X, Trash2, Wand2, Loader2 } from 'lucide-react';

const ManageAdvisories: React.FC = () => {
  const { user } = useAuth();
  const [advisories, setAdvisories] = useState<Advisory[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    crop: '',
    season: 'Summer' as Advisory['season'],
    content: '',
    severity: 'low' as Advisory['severity'],
    type: 'general' as Advisory['type']
  });

  useEffect(() => {
    loadAdvisories();
  }, []);

  const loadAdvisories = async () => {
    const data = await advisoryService.getAll();
    setAdvisories(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await advisoryService.create(formData, user);
    setShowForm(false);
    setFormData({ title: '', crop: '', season: 'Summer', content: '', severity: 'low', type: 'general' });
    setCustomPrompt('');
    loadAdvisories();
  };

  const handleStatusUpdate = async (id: string, status: 'approved' | 'rejected') => {
    await advisoryService.updateStatus(id, status);
    loadAdvisories();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this advisory?')) {
      await advisoryService.delete(id);
      loadAdvisories();
    }
  };

  const generateWithAI = async () => {
    if (!formData.title || !formData.crop) {
      alert("Please enter a Title and Crop first to generate content.");
      return;
    }
    setIsGenerating(true);
    try {
      const content = await aiService.generateAdvisoryContent(
        formData.title,
        formData.crop,
        formData.season,
        formData.type,
        customPrompt // Pass the custom statement
      );
      setFormData(prev => ({ ...prev, content }));
    } catch (error) {
      alert("Failed to generate content.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Advisories</h1>
          <p className="text-gray-500 dark:text-gray-400">Create and moderate agricultural advice</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl"
        >
          <Plus className="w-5 h-5" />
          New Advisory
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl max-w-lg w-full p-6 shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Create New Advisory</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                <input required type="text" placeholder="e.g., Late Blight Warning" className="w-full border dark:border-gray-700 rounded-lg p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-emerald-500" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Crop</label>
                  <input required type="text" placeholder="e.g., Potato" className="w-full border dark:border-gray-700 rounded-lg p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" value={formData.crop} onChange={e => setFormData({...formData, crop: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Season</label>
                  <select className="w-full border dark:border-gray-700 rounded-lg p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" value={formData.season} onChange={e => setFormData({...formData, season: e.target.value as any})}>
                    <option>Summer</option><option>Winter</option><option>Monsoon</option><option>Spring</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                  <select className="w-full border dark:border-gray-700 rounded-lg p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})}>
                    <option value="general">General</option><option value="irrigation">Irrigation</option><option value="pest">Pest</option><option value="fertilizer">Fertilizer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Severity</label>
                  <select className="w-full border dark:border-gray-700 rounded-lg p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" value={formData.severity} onChange={e => setFormData({...formData, severity: e.target.value as any})}>
                    <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                  </select>
                </div>
              </div>

              {/* AI Generation Section */}
              <div className="bg-purple-50 dark:bg-purple-900/10 p-4 rounded-lg border border-purple-100 dark:border-purple-900/30">
                <div className="flex justify-between items-center mb-2">
                   <label className="block text-xs font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wide">AI Assistant</label>
                   <button 
                        type="button" 
                        onClick={generateWithAI}
                        disabled={isGenerating}
                        className="text-xs bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5"
                    >
                        {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
                        Generate Content
                    </button>
                </div>
                <input 
                  type="text" 
                  placeholder="Optional: Add specific focus (e.g., 'organic methods only', 'symptoms are yellow leaves')" 
                  className="w-full border dark:border-gray-700 rounded-lg p-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white mb-1"
                  value={customPrompt}
                  onChange={e => setCustomPrompt(e.target.value)}
                />
                <p className="text-[10px] text-gray-500 dark:text-gray-400">Fills the content field based on Title, Crop, and your focus above.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Content</label>
                <textarea required rows={4} placeholder="Description of the advice..." className="w-full border dark:border-gray-700 rounded-lg p-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})}></textarea>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shadow-md">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">
              <tr>
                <th className="p-4 font-semibold">Title</th>
                <th className="p-4 font-semibold">Crop</th>
                <th className="p-4 font-semibold">Author</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {advisories.map(item => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="p-4">
                    <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">{item.content}</p>
                  </td>
                  <td className="p-4 text-gray-600 dark:text-gray-400">{item.crop}</td>
                  <td className="p-4 text-gray-600 dark:text-gray-400">{item.authorName}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      item.status === 'approved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      item.status === 'rejected' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      {user?.role === 'admin' && item.status === 'pending' && (
                        <>
                          <button onClick={() => handleStatusUpdate(item.id, 'approved')} className="p-1 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded transition-colors" title="Approve">
                            <Check className="w-5 h-5" />
                          </button>
                          <button onClick={() => handleStatusUpdate(item.id, 'rejected')} className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-colors" title="Reject">
                            <X className="w-5 h-5" />
                          </button>
                        </>
                      )}
                      {(user?.role === 'admin' || user?.id === item.authorId) && (
                        <button onClick={() => handleDelete(item.id)} className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded transition-colors" title="Delete">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageAdvisories;