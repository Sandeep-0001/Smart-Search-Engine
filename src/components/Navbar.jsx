import React from 'react'
import { Link } from 'react-router-dom'
import SearchBox from './SearchBox'
import { useLocation } from 'react-router-dom'
const Navbar = ({darkTheme,setDarkTheme}) => {
    const location = useLocation();
  return (
    <header className='sticky top-0 z-50 border-b border-gray-200/60 bg-white/70 backdrop-blur dark:border-gray-800/60 dark:bg-gray-950/50'>
      <div className='app-container py-3'>
        <div className='app-surface px-3 py-3 sm:px-4'>
          <div className='flex items-center justify-between gap-3'>
            <Link to="/" className='group flex items-center gap-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50'>
                <span className='relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950'>
                  <img
                    src="/image.png"
                    alt="Smart Search logo"
                    className="h-full w-full object-contain p-0.5"
                    loading="eager"
                  />
                </span>

              <div className='leading-tight'>
                <p className='text-sm font-semibold text-gray-900 dark:text-gray-100'>Smart Search-Ai</p>
                <p className='text-xs text-gray-500 dark:text-gray-400'>Minimal, fast, and modern</p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setDarkTheme(!darkTheme)}
              className='app-btn-ghost h-10 w-10 rounded-xl px-0'
              aria-label={darkTheme ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {darkTheme ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3v2" />
                  <path d="M12 19v2" />
                  <path d="M4.22 4.22l1.42 1.42" />
                  <path d="M18.36 18.36l1.42 1.42" />
                  <path d="M3 12h2" />
                  <path d="M19 12h2" />
                  <path d="M4.22 19.78l1.42-1.42" />
                  <path d="M18.36 5.64l1.42-1.42" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                </svg>
              )}
            </button>
          </div>

          {location.pathname === "/search" ? (
            <div className='mt-3 w-full'>
              <SearchBox />
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}

export default Navbar
