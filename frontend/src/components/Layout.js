import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = ({ user, onLogout }) => {
  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar user={user} onLogout={onLogout} />
      <main className="flex-1 overflow-y-auto w-full relative">
        <div className="absolute top-0 left-0 w-full h-64 bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        <div className="p-8 max-w-7xl mx-auto h-full flex flex-col">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
