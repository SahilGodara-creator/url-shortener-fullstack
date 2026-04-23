import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Link2 } from 'lucide-react';
import UrlShortenerForm from './components/UrlShortenerForm';
import UrlList from './components/UrlList';
import { getUrlHistory } from './services/api';

function App() {
  const [urls, setUrls] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUrls = async () => {
    try {
      setIsLoading(true);
      const data = await getUrlHistory();
      setUrls(data);
    } catch (error) {
      console.error('Failed to fetch URLs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleUrlShortened = (newUrl) => {
    // If we just got back the exact same object from DB, we might want to just re-fetch to order correctly
    // or manually push if it's genuinely new. Easiest is to re-fetch the list to ensure correct state and order.
    fetchUrls();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Toaster position="top-center" />
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Link2 className="w-5 h-5 text-white transform -rotate-45" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">Shorty</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Make every <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">click count.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600">
            A simple, fast, and secure URL shortener. Create memorable links, track performance, and grow your audience.
          </p>
        </div>

        {/* Main Content */}
        <div className="relative z-0">
          <UrlShortenerForm onUrlShortened={handleUrlShortened} />
          
          {isLoading ? (
            <div className="flex justify-center mt-16">
              <div className="animate-pulse flex flex-col items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
                <div className="h-4 w-32 bg-slate-200 rounded"></div>
              </div>
            </div>
          ) : (
            <UrlList urls={urls} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Shorty URL Shortener. Built with React & Node.js.
          </p>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-slate-900">Terms</a>
            <a href="#" className="hover:text-slate-900">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
