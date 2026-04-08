import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, FileText, AlignLeft, Image as ImageIcon, History, LogOut } from 'lucide-react';

const Sidebar = ({ user, onLogout }) => {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Chat AI', path: '/chat', icon: MessageSquare },
    { name: 'Resume Builder', path: '/resume', icon: FileText },
    { name: 'Summarizer', path: '/summarize', icon: AlignLeft },
    { name: 'Image Gen', path: '/image', icon: ImageIcon },
    { name: 'History', path: '/history', icon: History },
  ];

  return (
    <div className="w-64 bg-card h-screen border-r border-gray-800 flex flex-col pt-4">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          OneAI Hub
        </h1>
        <p className="text-sm text-gray-400 mt-1 uppercase tracking-tighter font-semibold">Intelligence Suite</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-1.5 mt-4 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              }`
            }
          >
            <item.icon size={18} />
            <span className="font-semibold text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-gray-800 space-y-4">
        <div className="flex items-center gap-3 bg-gray-900/50 p-3 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg">
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div className="text-xs overflow-hidden">
            <p className="font-bold text-white truncate">{user?.username || 'Guest'}</p>
            <p className="text-gray-500 uppercase tracking-tighter font-bold">Standard User</p>
          </div>
        </div>
        
        <button 
           onClick={onLogout}
           className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/5 rounded-xl transition-colors font-bold text-sm"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;