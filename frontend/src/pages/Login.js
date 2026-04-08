import React, { useState } from 'react';
import axios from 'axios';
import { LogIn, UserPlus, Loader2, Sparkles } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = isSignup ? 'signup' : 'login';
    try {
      const response = await axios.post(`http://localhost:8000/api/${endpoint}`, formData);
      onLogin(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="w-full max-w-md bg-card border border-gray-800 p-8 rounded-3xl shadow-2xl relative z-10 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-tr from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20">
            <Sparkles className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">OneAI Hub</h1>
          <p className="text-gray-400">Unlock the power of unified intelligence</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-xl text-sm mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
            <input
              type="text"
              required
              className="w-full bg-gray-900 border border-gray-700 outline-none text-white px-4 py-3 rounded-xl focus:border-primary transition-colors font-medium"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="Enter your username"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full bg-gray-900 border border-gray-700 outline-none text-white px-4 py-3 rounded-xl focus:border-primary transition-colors font-medium"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : (isSignup ? <UserPlus size={20} /> : <LogIn size={20} />)}
            {isSignup ? 'Create Free Account' : 'Sign In To Dashboard'}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-8 text-sm">
          {isSignup ? "Already have an account?" : "Don't have an account yet?"}{' '}
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-primary font-bold hover:underline"
          >
            {isSignup ? 'Sign In' : 'Sign Up Free'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
