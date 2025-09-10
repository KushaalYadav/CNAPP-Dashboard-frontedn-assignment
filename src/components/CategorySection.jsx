import React from 'react'
import WidgetCard from './WidgetCard'

export default function CategorySection({ category, onAddClick, onRemove }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-800">{category.name}:</h2>

        <button
          onClick={() => onAddClick(category.id)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm text-sm"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 4v12M4 10h12"
              stroke="#374151"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-medium">Add widget</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Existing widgets */}
        {category.widgets.map((w) => (
          <WidgetCard
            key={w.id}
            widget={w}
            onRemove={() => onRemove(category.id, w.id)}
          />
        ))}

        {/* Add Widget placeholder card */}
        <button
          onClick={() => onAddClick(category.id)}
          className="add-placeholder group"
          aria-label="Add widget"
        >
          <div className="flex flex-col items-center justify-center text-gray-500 group-hover:text-indigo-600">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 group-hover:bg-indigo-50 mb-2">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 4v12M4 10h12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-sm font-medium">Add Widget</span>
          </div>
        </button>
      </div>
    </section>
  )
}
