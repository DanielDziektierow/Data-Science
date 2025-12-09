import React from 'react'
import './FilterBar.css'

function FilterBar({ showArchived, onToggleArchived, categories, selectedCategory, onCategoryChange }) {
  return (
    <div className="filter-bar">
      <button
        className={`filter-btn ${!showArchived ? 'active' : ''}`}
        onClick={() => {
          onToggleArchived(false)
          onCategoryChange(null)
        }}
      >
        📝 Activas
      </button>
      <button
        className={`filter-btn ${showArchived ? 'active' : ''}`}
        onClick={() => {
          onToggleArchived(true)
          onCategoryChange(null)
        }}
      >
        📦 Archivadas
      </button>
      
      {Array.isArray(categories) && categories.length > 0 && (
        <select
          className="category-filter"
          value={selectedCategory || ''}
          onChange={(e) => onCategoryChange(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">Todas las categorías</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      )}
    </div>
  )
}

export default FilterBar


