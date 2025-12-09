import React from 'react'
import './NoteCard.css'

function NoteCard({ note, onEdit, onDelete, onArchive, archiveLabel }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="note-card">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <div className="note-actions">
          <button 
            className="btn-icon" 
            onClick={() => onEdit(note)}
            title="Editar"
          >
            ✏️
          </button>
          <button 
            className="btn-icon" 
            onClick={() => onArchive(note.id)}
            title={archiveLabel}
          >
            {archiveLabel === 'Archivar' ? '📦' : '📂'}
          </button>
          <button 
            className="btn-icon btn-icon-danger" 
            onClick={() => onDelete(note.id)}
            title="Eliminar"
          >
            🗑️
          </button>
        </div>
      </div>
      
      {note.content && (
        <p className="note-content">{note.content}</p>
      )}
      
      {note.categories && note.categories.length > 0 && (
        <div className="note-categories">
          {note.categories.map(category => (
            <span 
              key={category.id} 
              className="category-badge"
              style={{ backgroundColor: category.color || '#667eea' }}
            >
              {category.name}
            </span>
          ))}
        </div>
      )}
      
      <div className="note-footer">
        <span className="note-date">
          {formatDate(note.updatedAt || note.createdAt)}
        </span>
      </div>
    </div>
  )
}

export default NoteCard


