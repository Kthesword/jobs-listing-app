"use client";

import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="glass-navbar sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #4640DE, #7B61FF)" }}
          >
            <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
              <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
            </svg>
          </div>
          <span className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>
            JobBoard
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden sm:flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium no-underline transition-colors hover:text-[#4640DE]"
            style={{ color: "var(--text-secondary)" }}
          >
            Find Jobs
          </Link>
          <Link
            href="/"
            className="text-sm font-medium no-underline transition-colors hover:text-[#4640DE]"
            style={{ color: "var(--text-secondary)" }}
          >
            Companies
          </Link>
          <div
            className="h-5 w-px"
            style={{ background: "var(--border)" }}
          />
          <button
            className="text-sm font-semibold px-5 py-2 rounded-lg transition-all hover:opacity-90 text-white"
            style={{ background: "linear-gradient(135deg, #4640DE, #7B61FF)" }}
          >
            Post a Job
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
