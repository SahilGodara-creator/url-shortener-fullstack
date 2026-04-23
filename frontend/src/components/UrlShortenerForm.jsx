import { useState } from 'react';
import { shortenUrl } from '../services/api';
import toast from 'react-hot-toast';
import { Link, Sparkles, Loader2 } from 'lucide-react';

export default function UrlShortenerForm({ onUrlShortened }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!originalUrl) {
      toast.error('Please enter a URL');
      return;
    }

    try {
      setIsLoading(true);
      const data = {
        originalUrl,
        ...(customAlias && { customAlias }),
        ...(expiresAt && { expiresAt }),
      };

      const result = await shortenUrl(data);
      toast.success('URL shortened successfully!');
      
      setOriginalUrl('');
      setCustomAlias('');
      setExpiresAt('');
      
      if (onUrlShortened) {
        onUrlShortened(result);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 max-w-2xl mx-auto transform transition-all hover:shadow-2xl hover:shadow-indigo-100/50 duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-indigo-50 rounded-xl">
          <Sparkles className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Shorten a new link</h2>
          <p className="text-slate-500 text-sm mt-1">Create short, memorable links in seconds.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="originalUrl" className="text-sm font-medium text-slate-700 ml-1">Destination URL</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
              <Link className="h-5 w-5" />
            </div>
            <input
              type="url"
              id="originalUrl"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="https://super-long-url.com/very/deep/path"
              className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="customAlias" className="text-sm font-medium text-slate-700 ml-1">Custom Alias (Optional)</label>
            <input
              type="text"
              id="customAlias"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.target.value)}
              placeholder="e.g. my-campaign"
              className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>
          
          <div className="space-y-1">
            <label htmlFor="expiresAt" className="text-sm font-medium text-slate-700 ml-1">Expiration Date (Optional)</label>
            <input
              type="datetime-local"
              id="expiresAt"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              className="block w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-4 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-indigo-200 active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Shortening...</span>
            </>
          ) : (
            <span>Shorten URL</span>
          )}
        </button>
      </form>
    </div>
  );
}
