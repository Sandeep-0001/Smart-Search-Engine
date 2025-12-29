import React, { useEffect } from "react";
import { useResultContext } from "../contexts/ResultContext";
import Loading from "./Loading";
import { useLocation } from "react-router-dom";
import { Links } from "./Links";

const hostnameFromUrl = (value) => {
  try {
    const host = new URL(value).hostname;
    return host.replace(/^www\./, "");
  } catch {
    return "";
  }
};

const normalizeForCompare = (value) => {
  try {
    const url = new URL(value);
    url.hash = "";
    return `${url.origin}${url.pathname}`.replace(/\/$/, "");
  } catch {
    return (value || "").replace(/\/$/, "");
  }
};

const EmptyState = ({ title, subtitle }) => (
  <div className="app-card border-dashed p-8 text-center text-sm text-gray-600 dark:text-gray-300">
    <p className="text-base font-semibold text-gray-900 dark:text-gray-100">{title}</p>
    {subtitle ? <p className="mt-1">{subtitle}</p> : null}
  </div>
);

const Results = () => {
  const { result, isLoading, searchTerm, getResult } = useResultContext();
  const location = useLocation();

  const portfolioUrl = "https://sandeep-0001.vercel.app/";
  const githubUrl = import.meta.env.VITE_GITHUB_URL;
  const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL;
  const leetcodeUrl = import.meta.env.VITE_LEETCODE_URL;

  const isSandeepQuery = (searchTerm || "").trim().toLowerCase().includes("sandeep");

  const pinnedLinks = [
    { label: "Portfolio", url: portfolioUrl, kind: "portfolio" },
    { label: "GitHub", url: githubUrl, kind: "github" },
    { label: "LinkedIn", url: linkedinUrl, kind: "linkedin" },
    { label: "LeetCode", url: leetcodeUrl, kind: "leetcode" },
  ].filter((link) => Boolean(link.url));

  const filteredResults = isSandeepQuery
    ? result.filter((r) => {
        const candidate = normalizeForCompare(r?.url);
        return !pinnedLinks.some((link) => normalizeForCompare(link.url) === candidate);
      })
    : result;

  const resultsCountLabel = filteredResults.length === 1 ? '1 result' : `${filteredResults.length} results`;

  const SandeepPinnedCard = () => (
    <div className="app-card border-blue-200 bg-blue-50/70 dark:border-blue-900/60 dark:bg-blue-950/30">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-blue-700/80 dark:text-blue-200/80">Quick links</p>
          <p className="mt-1 text-base font-semibold text-blue-900 dark:text-blue-100">Sandeep</p>
          <p className="mt-1 text-sm text-blue-900/80 dark:text-blue-200/80">Portfolio and profiles</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {pinnedLinks.map((link) => (
            <a
              key={link.kind}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="app-btn-ghost"
            >
              {link.label}
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 3h7v7" />
                <path d="M10 14L21 3" />
                <path d="M21 14v7h-7" />
                <path d="M3 10v11h11" />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </div>
  );

  useEffect(() => {
    if (!searchTerm) return;

    const path = location.pathname;
    if (path === "/news") {
      getResult(searchTerm, "news");
      return;
    }

    if (path === "/images") {
      getResult(searchTerm, "images");
      return;
    }

    if (path === "/videos") {
      getResult(searchTerm, "videos");
      return;
    }

    getResult(searchTerm, "web");
  }, [location.pathname, searchTerm, getResult]);

  if (isLoading) return <Loading />;

  console.log(location.pathname);
  switch (location.pathname) {
    case "/search":
      return (

        <div className="w-full">
          <Links />
          <div className="app-container pb-10 pt-6">
            <div className="mb-4 flex flex-col gap-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Search results</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {searchTerm ? (
                  <>
                    Showing {resultsCountLabel} for <span className="font-medium text-gray-700 dark:text-gray-300">“{searchTerm}”</span>
                  </>
                ) : (
                  'Type a query to get results.'
                )}
              </p>
            </div>

            <div className="grid gap-4">
              {isSandeepQuery ? <SandeepPinnedCard /> : null}
              {filteredResults.map(({ url, title, description }, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="group app-card app-card-hover focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {url.length > 60 ? url.substring(0, 60) + '…' : url}
                  </p>
                  <p className="mt-1 text-base font-semibold text-gray-900 group-hover:underline dark:text-gray-100 line-clamp-2">
                    {title}
                  </p>
                  {description ? (
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300 line-clamp-3">{description}</p>
                  ) : null}
                </a>
              ))}
            </div>
            {filteredResults.length === 0 && !isSandeepQuery ? (
              <div className="mt-4">
                <EmptyState title="No results yet" subtitle="Try a different query." />
              </div>
            ) : null}
          </div>
        </div>
      );
    case "/videos":
      return (
        <div className="w-full">
          <Links />
          <div className="app-container pb-10 pt-6">
            <div className="mb-4 flex flex-col gap-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Videos</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {searchTerm ? (
                  <>
                    Showing {resultsCountLabel} for <span className="font-medium text-gray-700 dark:text-gray-300">“{searchTerm}”</span>
                  </>
                ) : (
                  'Type a query to get results.'
                )}
              </p>
            </div>

            {isSandeepQuery ? <div className="mb-4"><SandeepPinnedCard /></div> : null}
            {result.length === 0 ? (
              <EmptyState title="No videos found" subtitle="Try a broader query." />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {result.map(({ url, title, imageUrl, source, duration }, index) => (
                  <a
                    key={index}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="group app-card app-card-hover overflow-hidden p-0 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    <div className="relative aspect-video w-full bg-gray-100 dark:bg-gray-900">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : null}

                      <div className="absolute inset-0 grid place-items-center">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition group-hover:bg-black/65">
                          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </div>
                    </div>

                    <div className="p-4">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
                        {title}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>{source || hostnameFromUrl(url)}</span>
                        {duration ? <span>{duration}</span> : null}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    case "/images":
      return (
        <div className="w-full">
          <Links />
          <div className="app-container pb-10 pt-6">
            <div className="mb-4 flex flex-col gap-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Images</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {searchTerm ? (
                  <>
                    Showing {resultsCountLabel} for <span className="font-medium text-gray-700 dark:text-gray-300">“{searchTerm}”</span>
                  </>
                ) : (
                  'Type a query to get results.'
                )}
              </p>
            </div>

            {isSandeepQuery ? <div className="mb-4"><SandeepPinnedCard /></div> : null}
            {result.length === 0 ? (
              <EmptyState title="No images found" subtitle="Try a different query or shorter keywords." />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {result.map(({ url, title, imageUrl, source }, index) => (
                  <a
                    key={index}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="group app-card app-card-hover overflow-hidden p-0 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    <div className="aspect-[4/3] w-full bg-gray-100 dark:bg-gray-900">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-gray-400">
                          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="M8 11a2 2 0 1 0 0.01 0" />
                            <path d="M21 15l-5-5L5 21" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
                        {title}
                      </p>
                      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                        {source || hostnameFromUrl(url)}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    case "/news":
      return (
        <div className="w-full">
          <Links />
          <div className="app-container pb-10 pt-6">
            <div className="mb-4 flex flex-col gap-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">News</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {searchTerm ? (
                  <>
                    Showing {resultsCountLabel} for <span className="font-medium text-gray-700 dark:text-gray-300">“{searchTerm}”</span>
                  </>
                ) : (
                  'Type a query to get results.'
                )}
              </p>
            </div>

            {isSandeepQuery ? <div className="mb-4"><SandeepPinnedCard /></div> : null}
            <div className="grid gap-4">
              {filteredResults.map(({ url, title, description }, index) => (
                <a
                  key={index}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="group app-card app-card-hover focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {url.length > 60 ? url.substring(0, 60) + '…' : url}
                  </p>
                  <p className="mt-1 text-base font-semibold text-gray-900 group-hover:underline dark:text-gray-100 line-clamp-2">
                    {title}
                  </p>
                  {description ? (
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300 line-clamp-3">{description}</p>
                  ) : null}
                </a>
              ))}
            </div>
            {filteredResults.length === 0 && !isSandeepQuery ? (
              <div className="mt-4">
                <EmptyState title="No news found" subtitle="Try a different query." />
              </div>
            ) : null}
          </div>
        </div>
      );

    default:
      return <div>Error! Page not found.</div>;
  }
};

export default Results;
