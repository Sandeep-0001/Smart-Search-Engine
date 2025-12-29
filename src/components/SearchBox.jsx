import React,{useState} from "react";
import { useResultContext } from '../contexts/ResultContext'; // Import the custom hook
import { useNavigate } from 'react-router-dom';

const SearchBox = () => {
    const [input, setInput] = useState('');
    const { searchTerm, setSearchTerm, getResult } = useResultContext();
    const navigate = useNavigate();

    const handleSearch = () => {

        setSearchTerm(input);
        getResult(input);
        navigate('/search');
    };
  return (
    <div className="w-full">
      <div className="flex w-full items-stretch">
        <div className="app-surface flex w-full items-center rounded-r-none pr-2">
          <div className="flex items-center pl-3">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-sm">
              <span className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-blue-600/35 to-sky-500/25 blur-sm" aria-hidden="true" />
              <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M20.5 20.5l-4.6-4.6" />
                <path d="M9 9.25c1.2-1.2 3.1-1.2 4.3 0" opacity="0.6" />
              </svg>
            </span>
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search anything…"
            className="h-12 w-full flex-1 bg-transparent px-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none dark:text-gray-100"
          />
          <div className="hidden sm:flex items-center gap-2 pr-2 text-xs text-gray-500 dark:text-gray-400">
            <kbd className="rounded-md border border-gray-200 bg-white px-1.5 py-0.5 text-[11px] dark:border-gray-800 dark:bg-gray-950">Enter</kbd>
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="app-btn h-12 rounded-2xl rounded-l-none bg-gradient-to-r from-blue-600 to-sky-500 px-5 text-white shadow-md shadow-blue-500/20 ring-1 ring-black/5 hover:-translate-y-0.5 hover:from-blue-700 hover:to-sky-600 hover:shadow-lg hover:shadow-blue-500/25 active:translate-y-0 active:shadow-md disabled:opacity-60 disabled:saturate-50 dark:from-blue-500 dark:to-sky-400 dark:shadow-blue-400/10 dark:ring-white/10 dark:hover:from-blue-600 dark:hover:to-sky-500"
          disabled={!input.trim()}
          aria-label="Search"
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-white/15 shadow-sm ring-1 ring-white/15">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M20.5 20.5l-4.6-4.6" />
              <path d="M12.5 8.5l1.2 1.2" opacity="0.7" />
            </svg>
          </span>
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>

      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Tip: use specific keywords for better results.</p>
    </div>
  );
};

export default SearchBox;
