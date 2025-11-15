import React, { useState } from "react";
import { Helmet } from "react-helmet";
import CourseCollection from "./CourseCollection";

const Resources = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200">
      <Helmet>
        <title>NextStep | Resources</title>
      </Helmet>

      <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-black py-28 flex flex-col items-center justify-center shadow-xl rounded-b-3xl">
        <h1 className="text-white font-extrabold text-5xl md:text-6xl text-center tracking-wide drop-shadow-lg">
          Explore Learning Resources
        </h1>
        <p className="text-gray-300 mt-5 text-lg md:text-xl max-w-2xl text-center leading-relaxed">
          Discover high-quality curated learning platforms and level up your skills.
        </p>
      </header>

      <div className="max-w-4xl mx-auto relative mt-12 px-5">
        <div className="relative">
          <input
            type="text"
            placeholder="Search resources…"
            className="w-full pl-14 pr-5 py-4 text-lg bg-white/80 backdrop-blur-lg border border-gray-300 rounded-2xl shadow-md focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M5 11a6 6 0 1112 0 6 6 0 01-12 0z"
            />
          </svg>
        </div>
      </div>

      <section className="mt-14 pb-20 px-5">
        <div className="max-w-7xl mx-auto">
          <CourseCollection search={search} />
        </div>
      </section>
    </div>
  );
};

export default Resources;
