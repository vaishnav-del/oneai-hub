import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ChatAI from './pages/ChatAI';
import ResumeGenerator from './pages/ResumeGenerator';
import TextSummarizer from './pages/TextSummarizer';
import ImageGenerator from './pages/ImageGenerator';
import History from './pages/History';
import Login from './pages/Login';

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('oneai_user')) || null);

  const handleLogin = (userData) => {
    localStorage.setItem('oneai_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('oneai_user');
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout user={user} onLogout={handleLogout} />}>
          <Route index element={<Dashboard user={user} />} />
          <Route path="chat" element={<ChatAI user={user} />} />
          <Route path="resume" element={<ResumeGenerator user={user} />} />
          <Route path="summarize" element={<TextSummarizer user={user} />} />
          <Route path="image" element={<ImageGenerator user={user} />} />
          <Route path="history" element={<History user={user} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;