import React, { useState } from 'react'
import { createCategory, deleteCategory } from '../services/categoryService'
import './CategoryManager.css'

function CategoryManager({ categories, onCategoriesChange }) {
  const [showForm, setShowForm] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const [categoryColor, setCategoryColor] = useState('#667eea')

  const handleCreateCategory = async (e) => {
    e.preventDefault()
    if (!categoryName.trim()) {
      alert('El nombre de la categoría es obligatorio')
      return
    }

    try {
      await createCategory({
        name: categoryName.trim(),
        color: categoryColor
      })
      setCategoryName('')
      setCategoryColor('#667eea')
      setShowForm(false)
      onCategoriesChange()
    } catch (error) {
      console.error('Error creando categoría:', error)
      alert('Error al crear la categoría. Puede que ya exista una con ese nombre.')
    }
  }

  const handleDeleteCategory = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta categoría?')) {
      try {
        await deleteCategory(id)
        onCategoriesChange()
      } catch (error) {
        console.error('Error eliminando categoría:', error)
        alert('Error al eliminar la categoría')
      }
    }
  }

  return (
    <div className="category-manager">
      <div className="category-manager-header">
        <h3>📁 Categorías</h3>
        <button 
          className="btn-icon" 
          onClick={() => setShowForm(!showForm)}
          title="Nueva categoría"
        >
          +
        </button>
      </div>

      {showForm && (
        <form className="category-form" onSubmit={handleCreateCategory}>
          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Nombre de la categoría"
            maxLength={100}
            required
          />
          <div className="color-picker-group">
            <input
              type="color"
              value={categoryColor}
              onChange={(e) => setCategoryColor(e.target.value)}
              title="Color de la categoría"
            />
            <input
              type="text"
              value={categoryColor}
              onChange={(e) => setCategoryColor(e.target.value)}
              placeholder="#667eea"
              maxLength={7}
              pattern="^#[0-9A-Fa-f]{6}$"
            />
          </div>
          <div className="category-form-actions">
            <button type="submit" className="btn btn-primary btn-small">
              Crear
            </button>
            <button 
              type="button" 
              className="btn btn-secondary btn-small"
              onClick={() => {
                setShowForm(false)
                setCategoryName('')
                setCategoryColor('#667eea')
              }}
            >
              Cancelar
            </button>
          </div>
        </form>
      )}

      <div className="category-list">
        {!Array.isArray(categories) || categories.length === 0 ? (
          <p className="empty-categories">No hay categorías</p>
        ) : (
          categories.map(category => (
            <div key={category.id} className="category-item">
              <span 
                className="category-color-dot"
                style={{ backgroundColor: category.color || '#667eea' }}
              />
              <span className="category-name">{category.name}</span>
              <button
                className="btn-icon btn-icon-danger btn-small"
                onClick={() => handleDeleteCategory(category.id)}
                title="Eliminar categoría"
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default CategoryManager


