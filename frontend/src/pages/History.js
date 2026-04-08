import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { History as HistoryIcon, Clock, MessageSquare, FileText, AlignLeft, Image as ImageIcon, Loader2, Search } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const user = JSON.parse(localStorage.getItem('oneai_user'));

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/history/${user.id}`);
        setHistory(response.data);
      } catch (error) {
        console.error("Error fetching history:", error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchHistory();
  }, [user]);

  const getIcon = (type) => {
    switch (type) {
      case 'Chat': return <MessageSquare size={16} className="text-blue-400" />;
      case 'Resume': return <FileText size={16} className="text-purple-400" />;
      case 'Summarizer': return <AlignLeft size={16} className="text-green-400" />;
      case 'Image Gen': return <ImageIcon size={16} className="text-pink-400" />;
      default: return <Clock size={16} />;
    }
  };

  const filteredHistory = history.filter(item => 
    (item.prompt && item.prompt.toLowerCase().includes(searchTerm.toLowerCase())) || 
    (item.response && item.response.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (item.tool_type && item.tool_type.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <HistoryIcon className="text-primary" size={32} />
          Your AI History
        </h2>
        <p className="text-gray-400 mt-1">Review all your past interactions and generations across the platform.</p>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center p-20 text-gray-500">
           <Loader2 className="animate-spin text-primary mb-4" size={48} />
           <p>Loading your past history...</p>
        </div>
      ) : history.length === 0 ? (
        <div className="bg-card border border-gray-800 rounded-3xl p-16 text-center">
           <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <HistoryIcon size={40} className="text-gray-700" />
           </div>
           <h3 className="text-xl font-bold text-white mb-2">No History Yet</h3>
           <p className="text-gray-400 max-w-sm mx-auto">Start using the AI tools from the dashboard to build your collection of generations.</p>
        </div>
      ) : (
        <>
          <div className="mb-8 relative max-w-2xl bg-card rounded-2xl border border-gray-800 shadow-xl">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search by prompt, response, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-white pl-14 pr-5 py-4 rounded-2xl focus:ring-2 focus:ring-primary/50 transition-all font-medium placeholder-gray-600"
            />
          </div>

          <div className="grid grid-cols-1 gap-6">
            {filteredHistory.length === 0 ? (
              <div className="text-center py-12 text-gray-500 bg-gray-900/30 rounded-2xl border border-gray-800/50">
                 No results found for "{searchTerm}"
              </div>
            ) : (
              filteredHistory.map((item, idx) => (
                <div key={idx} className="bg-card border border-gray-800 p-6 rounded-2xl group hover:border-primary/50 transition-colors shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-900 rounded-lg">{getIcon(item.tool_type)}</div>
                  <span className="font-bold text-white uppercase tracking-wider text-xs">{item.tool_type}</span>
                </div>
                <div className="text-xs text-gray-500 font-mono">
                  {new Date(item.timestamp).toLocaleString()}
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase text-gray-600 font-bold mb-1 block">Prompt</label>
                  <p className="text-gray-300 text-sm italic border-l-2 border-gray-800 pl-3">"{item.prompt}"</p>
                </div>
                <div>
                  <label className="text-[10px] uppercase text-primary/80 font-bold mb-1 block">AI Response</label>
                  <div className="text-gray-200 text-sm bg-gray-900/50 p-4 rounded-xl whitespace-pre-wrap">
                    {item.response.startsWith('http') ? (
                      <img src={item.response} alt="Generated Art" className="w-48 h-48 rounded-lg object-cover" referrerPolicy="no-referrer" />
                    ) : item.response}
                  </div>
                </div>
              </div>
            </div>
          )))}
        </div>
        </>
      )}
    </div>
  );
};

export default History;
