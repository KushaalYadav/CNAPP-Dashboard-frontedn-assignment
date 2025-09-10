import React from 'react'

export default function WidgetCard({ widget, onRemove }) {
  // later, when graph data is fed, we'll check widget.type/graphId
  const hasGraph = widget.type === 'chart' || widget.type === 'bar' || widget.type === 'line'

  return (
    <div className="card-surface p-5 relative min-h-[200px] flex flex-col">
      {/* Remove button */}
      <button
        onClick={onRemove}
        aria-label="remove widget"
        className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
      >
        ✕
      </button>

      {/* Title */}
      <h3 className="text-base font-medium text-gray-900">{widget.name}</h3>

      {/* Description (optional) */}
      {widget.text && (
        <p className="text-sm text-gray-500 mt-1">{widget.text}</p>
      )}

      {/* Graph placeholder (always rendered for consistency) */}
      <div className="flex-1 flex items-center justify-center mt-4 border border-dashed border-gray-200 rounded-lg bg-gray-50">
        {!hasGraph ? (
          <div className="flex flex-col items-center text-gray-400">
            {/* chart-like icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-10 h-10 mb-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M9 17V9m4 8v-5m4 5V7" />
            </svg>
            <span className="text-sm font-medium">No graph data available</span>
          </div>
        ) : (
          <div className="text-gray-400 text-sm">
            {/* Graph will render here later */}
          </div>
        )}
      </div>
    </div>
  )
}
