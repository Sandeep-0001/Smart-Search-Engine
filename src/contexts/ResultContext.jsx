import React, { createContext, useCallback, useMemo, useState } from 'react';

const googleApiKey = import.meta.env.VITE_GOOGLE_API_KEY;
const googleCx = import.meta.env.VITE_GOOGLE_CX;

export const ResultContext = createContext();   

export const ResultContextProvider = ({ children }) => {
    const [result, setResult] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const normalizeGoogleCustomSearch = useCallback((data, searchType) => {
        const items = Array.isArray(data?.items) ? data.items : [];

        return items
            .map((item) => {
                const url = item?.link;
                const title = item?.title;
                const description = item?.snippet;
                const source = item?.displayLink;

                const imageUrl =
                    // Image search results
                    item?.image?.thumbnailLink ||
                    item?.image?.contextLink ||
                    // Sometimes present on web results via pagemap
                    item?.pagemap?.cse_image?.[0]?.src ||
                    item?.pagemap?.cse_thumbnail?.[0]?.src ||
                    null;

                return {
                    url,
                    title,
                    description,
                    imageUrl,
                    source,
                    duration: null,
                    published: null,
                    _type: searchType,
                };
            })
            .filter((item) => item.url && item.title);
    }, []);

    const getResult = useCallback(async (query, searchType = 'web') => {
        setIsLoading(true);

        try {
            if (!query?.trim()) {
                setResult([]);
                return;
            }

            // Google Custom Search JSON API (web/images/news-ish)
            if (!googleApiKey || !googleCx) {
                console.error('Missing VITE_GOOGLE_API_KEY or VITE_GOOGLE_CX for Google Custom Search');
                setResult([]);
                return;
            }

            const isImageSearch = searchType === 'images';
            const isNews = searchType === 'news';
            const isVideos = searchType === 'videos';

            const queryWithType = isNews
                ? `${query} news`
                : isVideos
                    ? `${query} site:youtube.com inurl:watch`
                    : query;

            const params = new URLSearchParams({
                key: googleApiKey,
                cx: googleCx,
                q: queryWithType,
                num: '10',
                safe: 'active',
            });

            if (isImageSearch) {
                params.set('searchType', 'image');
            }

            const response = await fetch(`https://www.googleapis.com/customsearch/v1?${params.toString()}`);
            const data = await response.json();

            if (!response.ok) {
                const message = data?.error?.message || data?.message || 'Unknown Google API error';
                console.error('Google API Error: ', message);
                setResult([]);
                return;
            }

            setResult(normalizeGoogleCustomSearch(data, searchType));
        } catch (error) {
            console.error('Error fetching the data: ', error);
            setResult([]);
        } finally {
            setIsLoading(false);
        }
    }, [googleApiKey, googleCx, normalizeGoogleCustomSearch]);

    const value = useMemo(() => ({ result, isLoading, searchTerm, setSearchTerm, getResult }), [result, isLoading, searchTerm, getResult]);

    return (
        <ResultContext.Provider value={value}>
            {children}
        </ResultContext.Provider>
    );
};

export const useResultContext = () => React.useContext(ResultContext);
