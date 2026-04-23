import { useState } from 'react';
import { Copy, Check, ExternalLink, BarChart3, Clock, Link2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';

export default function UrlList({ urls }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (shortUrl, id) => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedId(id);
      toast.success('Copied to clipboard');
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  if (!urls || urls.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white rounded-2xl shadow-sm border border-slate-100 max-w-4xl mx-auto mt-8">
        <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Link2 className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">No links yet</h3>
        <p className="text-slate-500 mt-2">Create your first short link above to see it here.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-12 space-y-4">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Clock className="w-5 h-5 text-indigo-500" />
        Recent Links
      </h3>
      
      <div className="grid gap-4">
        {urls.map((url) => (
          <div 
            key={url._id} 
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-indigo-100 transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <a 
                  href={url.shortUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-lg font-bold text-indigo-600 hover:text-indigo-700 truncate"
                >
                  {url.shortUrl}
                </a>
                {url.customAlias && (
                  <span className="px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded-md">
                    Custom
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <a 
                  href={url.originalUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="truncate hover:text-slate-700"
                  title={url.originalUrl}
                >
                  {url.originalUrl}
                </a>
              </div>
              
              <div className="flex items-center gap-4 mt-3 text-xs text-slate-400 font-medium">
                <div className="flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5" />
                  {url.clicks} clicks
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {formatDistanceToNow(new Date(url.createdAt), { addSuffix: true })}
                </div>
                {url.expiresAt && (
                  <div className="flex items-center gap-1.5 text-amber-500">
                    Expires: {new Date(url.expiresAt).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:pl-4 sm:border-l border-slate-100 shrink-0">
              <button
                onClick={() => handleCopy(url.shortUrl, url._id)}
                className="p-2.5 rounded-xl bg-slate-50 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors tooltip"
                title="Copy link"
              >
                {copiedId === url._id ? (
                  <Check className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
              <a
                href={url.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                title="Visit link"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
