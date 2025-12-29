import React from 'react';

import SearchBox from './SearchBox';


const Search = () => {
    
    return (
                <div className="mx-auto flex h-[72vh] w-full max-w-6xl flex-col items-center justify-center px-4 sm:px-6">
                    <div className="w-full max-w-2xl">
                        <div className="text-center">
                            <p className="mx-auto inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-sm dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300">
                                A clean search experience
                            </p>
                            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">
                                Search
                                <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-sky-300"> smarter </span>
                                
                            </h1>
                            <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                                Web, news, images, and videos — presented in a focused, distraction-free layout.
                            </p>
                        </div>

                        <div className="mt-8">
                            <SearchBox />
                        </div>
                    </div>
                </div>
    );
};

export default Search;
