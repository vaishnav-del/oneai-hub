import React, { useState } from 'react';
import axios from 'axios';
import { Image as ImageIcon, Loader2, Sparkles, Download } from 'lucide-react';

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem('oneai_user'));

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setImageUrl('');

    try {
      const response = await axios.post('http://localhost:8000/api/image', { 
        text: prompt,
        user_id: user?.id 
      });
      setImageUrl(response.data.result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = () => {
    if (!imageUrl) return;
    
    // Instead of fetch (which is blocked by CORS), we provide a direct link
    // opening in a new tab which is much more reliable
    const win = window.open(imageUrl, '_blank');
    if (win) {
      win.focus();
    } else {
      alert("Please allow popups to download this image!");
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8 max-w-3xl border-b border-gray-800 pb-8">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400 mb-3 flex items-center gap-3">
          <ImageIcon className="text-pink-500" size={36} />
          Image Generation AI
        </h2>
        <p className="text-gray-400 text-lg">Describe an image and hit generate to visualize your thoughts.</p>
      </header>

      <div className="max-w-4xl mx-auto space-y-8 mt-12">
        <form onSubmit={handleGenerate} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-orange-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-card flex items-center p-2 rounded-2xl border border-gray-800 shadow-2xl">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A futuristic city skyline at glowing sunset, cyberpunk style..."
              className="flex-1 bg-transparent border-none outline-none text-white px-5 py-4 text-lg placeholder-gray-500"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-400 hover:from-pink-600 hover:to-orange-500 text-white rounded-xl font-bold flex items-center gap-2 disabled:opacity-50 transition-all ml-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
              {loading ? 'Generating...' : 'Generate Art'}
            </button>
          </div>
        </form>

        <div className="w-full flex items-center justify-center shrink-0">
          <div className="w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-3xl aspect-[16/10] overflow-hidden flex items-center justify-center relative shadow-2xl">
            {imageUrl ? (
              <div className="animate-in zoom-in-95 duration-700 w-full h-full relative group">
                <img 
                  key={imageUrl}
                  src={imageUrl} 
                  alt="AI Generated" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200";
                  }}
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <button onClick={downloadImage} className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold transition-all">
                     <Download size={20}/> Download High-Res
                   </button>
                </div>
              </div>
            ) : loading ? (
              <div className="flex flex-col items-center gap-4 animate-pulse">
                <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-pink-400 font-medium">Painting your masterpiece...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 text-gray-600">
                <ImageIcon size={64} className="opacity-20" />
                <p className="font-medium">No image generated yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
