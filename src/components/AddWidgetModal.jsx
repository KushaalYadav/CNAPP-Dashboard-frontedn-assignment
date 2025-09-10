// src/components/AddWidgetModal.jsx
import React, { useEffect, useState } from 'react'

export default function AddWidgetModal({
  isOpen,
  onClose,
  onAdd,
  onRemove,               // function(categoryId, widgetId)
  categories,
  preselectedCategoryId
}) {
  const [categoryId, setCategoryId] = useState(preselectedCategoryId || (categories[0] && categories[0].id))
  const [type, setType] = useState('text')

  // new widget form
  const [entity, setEntity] = useState({ name: '', text: '' })

  // map of widgetId -> checked (true = keep, false = remove)
  const [checkedMap, setCheckedMap] = useState({})

  // sync categoryId on open
  useEffect(() => {
    setCategoryId(preselectedCategoryId || (categories[0] && categories[0].id))
  }, [preselectedCategoryId, categories])

  // reset fields on close
  useEffect(() => {
    if (!isOpen) {
      setEntity({ name: '', text: '' })
      setType('text')
    }
  }, [isOpen])

  // init checkedMap when category changes
  useEffect(() => {
    const cat = (categories || []).find(c => c.id === categoryId)
    if (cat) {
      const map = {}
      ;(cat.widgets || []).forEach(w => {
        map[w.id] = true
      })
      setCheckedMap(map)
    } else {
      setCheckedMap({})
    }
  }, [categoryId, categories])

  // unified handler → apply both add + remove
  const handleApplyChanges = (e) => {
    e.preventDefault()

    // 1) remove unchecked widgets
    if (onRemove) {
      const uncheckedIds = Object.entries(checkedMap)
        .filter(([, checked]) => !checked)
        .map(([id]) => id)
      uncheckedIds.forEach(wid => {
        try {
          onRemove(categoryId, wid)
        } catch (err) {
          console.error('Remove widget failed', wid, err)
        }
      })
    }

    // 2) add new widget (only if name provided)
    if (entity.name.trim()) {
      const id = `w-${Date.now()}-${Math.floor(Math.random() * 999)}`
      const widget = {
        id,
        name: entity.name.trim(),
        text: entity.text.trim(),
        type,
        createdAt: new Date().toISOString()
      }
      onAdd && onAdd(categoryId, widget)
    }

    // 3) close drawer
    onClose && onClose()
  }

  if (!isOpen) return null

  const currentCategory = (categories || []).find(c => c.id === categoryId) || { widgets: [] }

  return (
    <>
      {/* backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40"
        aria-hidden
        onClick={onClose}
      />

      {/* drawer */}
      <aside
        className="fixed inset-y-0 right-0 z-50 w-full md:w-[540px] bg-white shadow-2xl transform transition-transform duration-300 flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Manage Widgets</h2>
            <p className="text-sm text-gray-500">Add new widget or uncheck to remove</p>
          </div>

          <button
            onClick={onClose}
            aria-label="close"
            className="w-9 h-9 rounded-md hover:bg-gray-100 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        {/* body */}
        <form onSubmit={handleApplyChanges} className="p-6 overflow-auto flex-1">
          {/* Shared controls (category + type) */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            <label className="text-sm text-gray-700">Category</label>
            <select
              value={categoryId}
              onChange={(ev) => setCategoryId(ev.target.value)}
              className="w-full border rounded-md p-2"
            >
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>

            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-700">Type</label>
              <select
                value={type}
                onChange={(ev) => setType(ev.target.value)}
                className="border rounded-md p-2"
              >
                <option value="text">Text</option>
                <option value="chart">Chart</option>
                <option value="table">Table</option>
              </select>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t mb-4" />

          {/* Add new widget form */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-800 mb-2">New Widget</h3>

            <label className="block text-sm text-gray-600 mb-1">Name</label>
            <input
              value={entity.name}
              onChange={(ev) => setEntity(v => ({ ...v, name: ev.target.value }))}
              placeholder="Enter widget name"
              className="w-full border rounded-md p-2 mb-3"
            />

            <label className="block text-sm text-gray-600 mb-1">Description</label>
            <textarea
              value={entity.text}
              onChange={(ev) => setEntity(v => ({ ...v, text: ev.target.value }))}
              placeholder="Enter a short description"
              className="w-full border rounded-md p-2 h-24"
            />
          </div>

          {/* Divider */}
          <div className="border-t mb-4" />

          {/* Manage existing widgets */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-800 mb-2">Manage Widgets in this Category</h3>
            <div className="space-y-2 max-h-48 overflow-auto pr-2">
              {(currentCategory.widgets || []).map(w => {
                const checked = !!checkedMap[w.id]
                return (
                  <label
                    key={w.id}
                    className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50 cursor-pointer"
                  >
                    {/* custom checkbox */}
                    <button
                      type="button"
                      onClick={() => setCheckedMap(prev => ({ ...prev, [w.id]: !prev[w.id] }))}
                      className={`flex items-center justify-center w-5 h-5 border rounded-sm ${checked ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-gray-300'}`}
                      aria-pressed={checked}
                    >
                      {checked && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                          <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </button>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800">{w.name}</div>
                      {w.text && <div className="text-xs text-gray-500">{w.text}</div>}
                    </div>
                  </label>
                )
              })}
              {(currentCategory.widgets || []).length === 0 && (
                <div className="text-sm text-gray-500">No widgets in this category</div>
              )}
            </div>
          </div>

          {/* footer - single Apply changes button */}
          <div className="mt-auto pt-4 border-t flex items-center justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:opacity-95"
            >
              Apply changes
            </button>
          </div>
        </form>
      </aside>
    </>
  )
}
