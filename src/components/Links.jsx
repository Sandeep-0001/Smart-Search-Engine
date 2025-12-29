import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { url: '/search', text: 'All', icon: 'search' },
  { url: '/news', text: 'News', icon: 'news' },
  { url: '/images', text: 'Images', icon: 'images' },
  { url: '/videos', text: 'Videos', icon: 'videos' },
];

const Icon = ({ name }) => {
  switch (name) {
    case 'search':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
      );
    case 'news':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14v15a2 2 0 0 0 2 2" />
          <path d="M18 19h2a2 2 0 0 0 2-2V8" />
          <path d="M6 8h8" />
          <path d="M6 12h8" />
          <path d="M6 16h5" />
        </svg>
      );
    case 'images':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M8 11a2 2 0 1 0 0.01 0" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      );
    case 'videos':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="7" width="14" height="10" rx="2" />
          <path d="M17 10l4-2v8l-4-2z" />
        </svg>
      );
    default:
      return null;
  }
};

export const Links = () => (
  <div className="w-full">
    <div className="app-container pt-4">
      <div className="flex justify-center sm:justify-start">
        <div className="app-tabs w-full max-w-md overflow-x-auto">
          {links.map(({ url, text, icon }) => (
            <NavLink
              key={url}
              to={url}
              className={({ isActive }) =>
                [
                  'app-tab flex-1 justify-center whitespace-nowrap',
                  isActive ? 'app-tab-active' : '',
                ].join(' ')
              }
            >
              <Icon name={icon} />
              {text}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  </div>
);