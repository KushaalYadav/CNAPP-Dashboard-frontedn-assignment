import { createSlice } from '@reduxjs/toolkit'
import dataFile from '../data/dashboard.json'

const initialState = {
  categories: dataFile.categories,
  recentActivity: dataFile.recentActivity,
}

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    addWidget: (state, action) => {
      const { categoryId, widget } = action.payload
      const category = state.categories.find(c => c.id === categoryId)
      if (category) {
        category.widgets.push(widget)
      }
    },
    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload
      const category = state.categories.find(c => c.id === categoryId)
      if (category) {
        category.widgets = category.widgets.filter(w => w.id !== widgetId)
      }
    },
  },
})

export const { addWidget, removeWidget } = categoriesSlice.actions
export default categoriesSlice.reducer
