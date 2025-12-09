import React from 'react'
import NoteCard from './NoteCard'
import './NoteList.css'

function NoteList({ notes, onEdit, onDelete, onArchive, archiveLabel }) {
  // Validar que notes sea un array
  const safeNotes = Array.isArray(notes) ? notes : []
  
  if (safeNotes.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay notas {archiveLabel === 'Archivar' ? 'activas' : 'archivadas'}</p>
      </div>
    )
  }

  return (
    <div className="note-list">
      {safeNotes.map(note => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
          onArchive={onArchive}
          archiveLabel={archiveLabel}
        />
      ))}
    </div>
  )
}

export default NoteList


