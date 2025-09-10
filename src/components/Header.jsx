// src/components/Header.jsx
import React, { useState, useEffect } from 'react'

export default function Header({ onGlobalAdd, onSearch }) {
  const [q, setQ] = useState('')

  // Debounce the search input to avoid rapid re-renders
  useEffect(() => {
    const t = setTimeout(() => {
      if (onSearch) onSearch(q.trim())
    }, 300)
    return () => clearTimeout(t)
  }, [q, onSearch])

  return (
    <header className="bg-[#eef2f8] border-b">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
        {/* Left: breadcrumb */}
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-500">
            <span className="text-gray-400">Home</span>
            <span className="px-2">›</span>
            <span className="font-semibold text-gray-800">Dashboard</span>
          </div>
        </div>

        {/* Center: search */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-xl">
            {/* search icon */}
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path d="M19 19l-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="9.5" cy="9.5" r="4.75" stroke="currentColor" strokeWidth="1.25" />
            </svg>

            <input
              type="search"
              placeholder="Search Widget - Name or Description "
              aria-label="Search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-white shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        {/* Right: controls */}
        <div className="flex items-center gap-3">
          {/* Add Widget */}
          <button
            onClick={onGlobalAdd}
            className="bg-white border border-gray-200 rounded-full px-4 py-2 flex items-center gap-2 shadow-sm hover:opacity-95 text-sm"
            aria-label="Add widget"
          >
            <span className="text-sm font-medium">Add Widget</span>
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-100 text-gray-700">+</span>
          </button>

          {/* small icon buttons */}
          <button className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm" aria-label="refresh">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 12a9 9 0 1 0-2.1 5.7" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 3v6h-6" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <button className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm" aria-label="more">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <circle cx="5" cy="12" r="1.5" fill="#374151" />
              <circle cx="12" cy="12" r="1.5" fill="#374151" />
              <circle cx="19" cy="12" r="1.5" fill="#374151" />
            </svg>
          </button>

          {/* Last 2 days pill */}
          <div>
            <button className="flex items-center gap-2 px-3 py-2 rounded-md border-2 border-[#2b277b] bg-white shadow-sm">
              {/* clock icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 7v6l4 2" stroke="#2b277b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="8" stroke="#2b277b" strokeWidth="1.25"/>
              </svg>

              <span className="text-sm font-medium text-[#2b277b]">Last 2 days</span>

              {/* chevron */}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 9l6 6 6-6" stroke="#2b277b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* profile avatar */}
          <div className="rounded-full w-9 h-9 bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-700">
            U
          </div>
        </div>
      </div>
    </header>
  )
}
