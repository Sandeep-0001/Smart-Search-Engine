import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Results from "./components/Results";
import Search from "./components/Search";
import Wave from "react-wavify";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

const App = () => {
  const [darkTheme, setDarkTheme] = useState(false);

  return (
    <>
      <div className={darkTheme ? "dark" : ""}>
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
          <BrowserRouter>
            <Navbar darkTheme={darkTheme} setDarkTheme={setDarkTheme} />
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Search />
                    <div className="text-blue-600/90 dark:text-blue-400/80">
                      <Wave
                        fill="currentColor"
                        paused={false}
                        style={{ display: "flex" }}
                        options={{
                          height: 18,
                          amplitude: 18,
                          speed: 0.15,
                          points: 3,
                        }}
                      />
                    </div>
                  </>
                }
              />
              <Route path="/search" element={<Results />} />
              <Route path="/videos" element={<Results />} />
              <Route path="/images" element={<Results />} />
              <Route path="/news" element={<Results />} />
              <Route
                path="*"
                element={
                  <>
                    <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6">
                      <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Page not found</h1>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Try searching from the home page.</p>
                    </div>
                  </>
                }
              />
            </Routes>
          </BrowserRouter>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default App;
