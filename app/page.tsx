"use client";

import React, { useState, useMemo } from "react";
import jobs from "../datas/jobs.json";
import JobCard from "./components/JobCard";
import Link from "next/link";

const allCategories = Array.from(
  new Set(jobs.job_postings.flatMap((j) => j.about.categories))
);

const JobsPage = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return jobs.job_postings.filter((job, _index) => {
      const matchesSearch =
        !search ||
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.about.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        !activeCategory || job.about.categories.includes(activeCategory);

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Hero section */}
      <div className="text-center mb-8">
        <h1
          className="text-3xl sm:text-4xl font-bold mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          Find Your Next{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #4640DE, #7B61FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Opportunity
          </span>
        </h1>
        <p className="text-base" style={{ color: "var(--text-secondary)" }}>
          Discover {jobs.job_postings.length} open positions across Africa
        </p>
      </div>

      {/* Search bar */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="glass-search rounded-xl flex items-center px-4 py-3 gap-3">
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="#7C8493"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, company, or location..."
            className="flex-1 bg-transparent text-sm outline-none"
            style={{ color: "var(--text-primary)" }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-xs px-2 py-1 rounded-md hover:bg-gray-100 transition-colors"
              style={{ color: "var(--text-secondary)" }}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        <button
          onClick={() => setActiveCategory(null)}
          className={`filter-chip ${!activeCategory ? "active" : ""}`}
        >
          All Jobs
        </button>
        {allCategories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setActiveCategory(activeCategory === cat ? null : cat)
            }
            className={`filter-chip ${activeCategory === cat ? "active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-5 max-w-4xl mx-auto">
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Showing{" "}
          <span className="font-semibold" style={{ color: "var(--text-primary)" }}>
            {filtered.length}
          </span>{" "}
          {filtered.length === 1 ? "result" : "results"}
        </p>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Sorted by: <span className="font-medium" style={{ color: "var(--text-primary)" }}>Most Relevant</span>
        </p>
      </div>

      {/* Job listings */}
      <div className="flex flex-col gap-4">
        {filtered.length > 0 ? (
          filtered.map((job, index) => {
            const originalIndex = jobs.job_postings.indexOf(job);
            return (
              <Link
                href={`/${originalIndex}`}
                key={originalIndex}
                className="no-underline"
              >
                <JobCard
                  title={job.title}
                  location={job.about.location}
                  description={job.description}
                  icon={job.image}
                  company={job.company}
                  categories={job.about.categories}
                  skills={job.about.required_skills}
                />
              </Link>
            );
          })
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-semibold text-lg mb-1" style={{ color: "var(--text-primary)" }}>
              No jobs found
            </h3>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory(null);
              }}
              className="mt-4 text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              style={{ color: "#4640DE", background: "rgba(70,64,222,0.06)" }}
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsPage;
