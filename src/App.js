import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Header from './components/Header'
import CategorySection from './components/CategorySection'
import AddWidgetModal from './components/AddWidgetModal'
import './index.css'
import { addWidget as addWidgetAction, removeWidget as removeWidgetAction } from './features/categoriesSlice'

export default function App() {
  const dispatch = useDispatch()
  const categories = useSelector(state => state.categories.categories)
  const recentActivity = useSelector(state => state.categories.recentActivity)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [preselectedCategory, setPreselectedCategory] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const openAddWidget = (categoryId = null) => {
    setPreselectedCategory(categoryId)
    setIsModalOpen(true)
  }
  const closeModal = () => {
    setIsModalOpen(false)
    setPreselectedCategory(null)
  }

  // Redux actions
  const addWidget = (categoryId, widget) => {
    dispatch(addWidgetAction({ categoryId, widget }))
  }

  const removeWidget = (categoryId, widgetId) => {
    dispatch(removeWidgetAction({ categoryId, widgetId }))
  }

  // Filter categories by search
  const normalizedQuery = (searchQuery || '').trim().toLowerCase()
  const displayedCategories = normalizedQuery
    ? categories
        .map(cat => {
          const filteredWidgets = (cat.widgets || []).filter(w => {
            const name = (w.name || '').toLowerCase()
            const text = (w.text || '').toLowerCase()
            return name.includes(normalizedQuery) || text.includes(normalizedQuery)
          })
          return { ...cat, widgets: filteredWidgets }
        })
        .filter(cat => (cat.widgets || []).length > 0)
    : categories

  return (
    <div className="min-h-screen bg-[var(--page-bg)]">
      <Header onGlobalAdd={() => openAddWidget(null)} onSearch={setSearchQuery} />

      <main className="py-6">
        <div className="container-max">
          {/* Heading */}
          <div className="mb-4">
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">CNAPP Dashboard</h1>
          </div>

          {/* Categories */}
          <div className="space-y-8">
            {displayedCategories.map(category => (
              <CategorySection
                key={category.id}
                category={category}
                onAddClick={openAddWidget}
                onRemove={removeWidget}
              />
            ))}
          </div>

          {/* Recent Activity */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map(act => (
                <div key={act.id} className="card-surface p-3 flex justify-between">
                  <div className="text-sm">{act.title}</div>
                  <div className="text-xs text-gray-400">{act.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <AddWidgetModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onAdd={addWidget}
        onRemove={removeWidget}
        categories={categories}
        preselectedCategoryId={preselectedCategory}
      />
    </div>
  )
}
