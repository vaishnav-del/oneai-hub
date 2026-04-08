import React, { useState } from 'react';
import axios from 'axios';
import { FileText, Loader2, Download, CheckCircle2 } from 'lucide-react';

const ResumeGenerator = () => {
  const [formData, setFormData] = useState({ name: '', details: '' });
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('oneai_user'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResume(null);

    const payload = `Name: ${formData.name}\nDetails: ${formData.details}`;

    try {
      const response = await axios.post('http://localhost:8000/api/resume', { 
        text: payload,
        user_id: user?.id 
      });
      setResume(response.data.result);
    } catch (error) {
      setResume("Error: Could not process the resume.");
    } finally {
      setLoading(false);
    }
  };

  const exportResume = () => {
    if (!resume) return;
    const blob = new Blob([resume], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${formData.name || 'Resume'}_OneAI.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-in fade-in duration-500 max-w-4xl mx-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <FileText className="text-purple-500" size={32} />
          Resume Builder
        </h2>
        <p className="text-gray-400 mt-1">Transform your raw experience into a professional resume format.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card border border-gray-800 p-6 rounded-2xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full bg-gray-900 border border-gray-700 outline-none text-white px-4 py-3 rounded-lg focus:border-purple-500 transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Experience & Skills</label>
              <textarea
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                required
                rows={6}
                className="w-full bg-gray-900 border border-gray-700 outline-none text-white px-4 py-3 rounded-lg focus:border-purple-500 transition-colors resize-none"
                placeholder="List your education, jobs, skills, and proudest achievements..."
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <FileText size={20} />}
              {loading ? 'Generating Layout...' : 'Generate Professional Resume'}
            </button>
          </form>
        </div>

        <div className="bg-card border border-gray-800 p-6 rounded-2xl shadow-xl flex flex-col h-[500px]">
          <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-4">
            <h3 className="font-bold text-gray-200">Preview</h3>
            <button onClick={exportResume} disabled={!resume} className="text-sm font-medium text-purple-400 flex items-center gap-1 disabled:opacity-50 hover:text-purple-300 transition-colors">
              <Download size={16} /> Export
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto bg-gray-900/50 rounded-lg p-6 font-mono text-sm text-gray-300 whitespace-pre-wrap leading-relaxed shadow-inner">
            {resume ? (
              <div className="animate-in fade-in">
                <div className="flex justify-center mb-6"><CheckCircle2 className="text-green-500 mb-2" size={32} /></div>
                {resume}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-600 flex-col gap-3">
                <FileText size={48} className="opacity-20" />
                <p>Your beautiful resume will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeGenerator;
