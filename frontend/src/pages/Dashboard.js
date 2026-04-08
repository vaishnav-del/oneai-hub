import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, FileText, AlignLeft, Image as ImageIcon, ArrowRight, Zap, History } from 'lucide-react';

const tools = [
  {
    title: 'Chat Assistant',
    description: 'An intelligent conversational AI to help answer questions and brainstorm.',
    icon: MessageSquare,
    path: '/chat',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20'
  },
  {
    title: 'Resume Builder',
    description: 'Provide your details and generate a professional, structured resume instantly.',
    icon: FileText,
    path: '/resume',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    border: 'border-purple-400/20'
  },
  {
    title: 'Text Summarizer',
    description: 'Paste lengthy articles and get concise, exact summaries in seconds.',
    icon: AlignLeft,
    path: '/summarize',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20'
  },
  {
    title: 'Image Generator',
    description: 'Describe an image in text and watch the AI bring your vision to life.',
    icon: ImageIcon,
    path: '/image',
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
    border: 'border-pink-400/20'
  }
];

const Dashboard = ({ user }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold text-white mb-3 flex items-baseline gap-3">
          Welcome back, {user?.username || 'User'} 
          <span className="text-primary font-light text-2xl">| OneAI Hub</span>
        </h1>
        <p className="text-gray-400 max-w-2xl text-lg">Your personalized intelligence suite is ready. Select a tool or visit your <Link to="/history" className="text-primary hover:underline font-bold">Activity History</Link>.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 shrink-0">
        <div className="col-span-full mb-2">
          <div className="flex items-center gap-2 text-sm text-gray-400 font-semibold uppercase tracking-wider">
            <Zap size={16} className="text-yellow-400" /> Available Workflows
          </div>
        </div>
        
        {tools.map((tool, idx) => (
          <Link 
            key={idx} 
            to={tool.path}
            className={`group rounded-2xl bg-card border border-gray-800 p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 relative overflow-hidden`}
          >
            <div className={`w-12 h-12 rounded-xl ${tool.bg} ${tool.color} flex items-center justify-center mb-6`}>
              <tool.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{tool.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{tool.description}</p>
            
            <div className="flex items-center text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
              Access Tool 
              <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </div>
            
            <div className={`absolute top-0 right-0 w-32 h-32 ${tool.bg} rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>
          </Link>
        ))}

        <Link 
            to="/history"
            className="group rounded-2xl bg-gray-900/50 border border-dashed border-gray-700 p-6 hover:border-primary transition-all flex flex-col justify-center items-center text-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-gray-800 text-gray-400 flex items-center justify-center group-hover:text-primary transition-colors">
            <History size={24} />
          </div>
          <div>
            <h3 className="font-bold text-white">Full History</h3>
            <p className="text-xs text-gray-500 mt-1">Review all your inputs</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;