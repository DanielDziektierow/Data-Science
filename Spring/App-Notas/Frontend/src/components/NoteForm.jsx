import React, { useState, useEffect } from 'react'
import './NoteForm.css'

function NoteForm({ note, categories, onSubmit, onCancel }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])

  useEffect(() => {
    if (note) {
      setTitle(note.title || '')
      setContent(note.content || '')
      setSelectedCategories(note.categories || [])
    } else {
      setTitle('')
      setContent('')
      setSelectedCategories([])
    }
  }, [note])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) {
      alert('El título es obligatorio')
      return
    }

    const noteData = {
      title: title.trim(),
      content: content.trim(),
      archived: note?.archived || false,
      categories: selectedCategories
    }

    onSubmit(noteData)
  }

  const handleCategoryToggle = (category) => {
    const isSelected = selectedCategories.some(c => c.id === category.id)
    if (isSelected) {
      setSelectedCategories(selectedCategories.filter(c => c.id !== category.id))
    } else {
      setSelectedCategories([...selectedCategories, category])
    }
  }

  return (
    <div className="note-form-container">
      <form className="note-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>{note ? 'Editar Nota' : 'Nueva Nota'}</h2>
          <button type="button" className="btn-icon" onClick={onCancel}>
            ✕
          </button>
        </div>

        <div className="form-group">
          <label htmlFor="title">Título *</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título de la nota"
            maxLength={200}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Contenido</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escribe el contenido de tu nota..."
            rows={8}
            maxLength={5000}
          />
        </div>

        {Array.isArray(categories) && categories.length > 0 && (
          <div className="form-group">
            <label>Categorías</label>
            <div className="category-selector">
              {categories.map(category => {
                const isSelected = selectedCategories.some(c => c.id === category.id)
                return (
                  <button
                    key={category.id}
                    type="button"
                    className={`category-option ${isSelected ? 'selected' : ''}`}
                    style={{
                      backgroundColor: isSelected ? (category.color || '#667eea') : '#f0f0f0',
                      color: isSelected ? 'white' : '#333',
                      borderColor: category.color || '#667eea'
                    }}
                    onClick={() => handleCategoryToggle(category)}
                  >
                    {category.name}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            {note ? 'Guardar Cambios' : 'Crear Nota'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default NoteForm

