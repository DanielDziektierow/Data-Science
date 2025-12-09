import React, { useState, useEffect } from 'react'
import NoteList from './components/NoteList'
import NoteForm from './components/NoteForm'
import CategoryManager from './components/CategoryManager'
import FilterBar from './components/FilterBar'
import { getActiveNotes, getArchivedNotes, getNoteById, createNote, updateNote, deleteNote, archiveNote, unarchiveNote, addCategoryToNote, removeCategoryFromNote } from './services/noteService'
import { getAllCategories } from './services/categoryService'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [archivedNotes, setArchivedNotes] = useState([])
  const [categories, setCategories] = useState([])
  const [showArchived, setShowArchived] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [editingNote, setEditingNote] = useState(null)
  const [showNoteForm, setShowNoteForm] = useState(false)

  useEffect(() => {
    loadNotes()
    loadCategories()
  }, [showArchived, selectedCategory])

  const loadNotes = async () => {
    try {
      if (showArchived) {
        const data = await getArchivedNotes(selectedCategory)
        setArchivedNotes(Array.isArray(data) ? data : [])
      } else {
        const data = await getActiveNotes(selectedCategory)
        setNotes(Array.isArray(data) ? data : [])
      }
    } catch (error) {
      console.error('Error cargando notas:', error)
      // Asegurar que siempre sea un array
      if (showArchived) {
        setArchivedNotes([])
      } else {
        setNotes([])
      }
    }
  }

  const loadCategories = async () => {
    try {
      const data = await getAllCategories()
      setCategories(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error cargando categorías:', error)
      // Asegurar que siempre sea un array
      setCategories([])
    }
  }

  const handleCreateNote = async (noteData) => {
    try {
      // Separar categorías del resto de los datos
      const categories = noteData.categories || []
      const notePayload = {
        title: noteData.title,
        content: noteData.content,
        archived: noteData.archived || false
      }
      
      const createdNote = await createNote(notePayload)
      
      // Agregar categorías después de crear la nota
      for (const category of categories) {
        await addCategoryToNote(createdNote.id, category.id)
      }
      
      loadNotes()
      setShowNoteForm(false)
      setEditingNote(null)
    } catch (error) {
      console.error('Error creando nota:', error)
      alert('Error al crear la nota')
    }
  }

  const handleUpdateNote = async (id, noteData) => {
    try {
      // Obtener la nota actual para ver las categorías existentes
      const currentNote = await getNoteById(id)
      const currentCategoryIds = new Set((currentNote.categories || []).map(c => c.id))
      const newCategoryIds = new Set((noteData.categories || []).map(c => c.id))
      
      // Remover categorías que ya no están seleccionadas
      for (const categoryId of currentCategoryIds) {
        if (!newCategoryIds.has(categoryId)) {
          await removeCategoryFromNote(id, categoryId)
        }
      }
      
      // Agregar nuevas categorías
      for (const categoryId of newCategoryIds) {
        if (!currentCategoryIds.has(categoryId)) {
          await addCategoryToNote(id, categoryId)
        }
      }
      
      // Actualizar el resto de los datos
      const notePayload = {
        title: noteData.title,
        content: noteData.content,
        archived: noteData.archived || false
      }
      
      await updateNote(id, notePayload)
      loadNotes()
      setEditingNote(null)
      setShowNoteForm(false)
    } catch (error) {
      console.error('Error actualizando nota:', error)
      alert('Error al actualizar la nota')
    }
  }

  const handleDeleteNote = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
      try {
        await deleteNote(id)
        loadNotes()
      } catch (error) {
        console.error('Error eliminando nota:', error)
        alert('Error al eliminar la nota')
      }
    }
  }

  const handleArchiveNote = async (id) => {
    try {
      await archiveNote(id)
      loadNotes()
    } catch (error) {
      console.error('Error archivando nota:', error)
      alert('Error al archivar la nota')
    }
  }

  const handleUnarchiveNote = async (id) => {
    try {
      await unarchiveNote(id)
      loadNotes()
    } catch (error) {
      console.error('Error desarchivando nota:', error)
      alert('Error al desarchivar la nota')
    }
  }

  const handleEditNote = (note) => {
    setEditingNote(note)
    setShowNoteForm(true)
  }

  const handleNewNote = () => {
    setEditingNote(null)
    setShowNoteForm(true)
  }

  const handleCloseForm = () => {
    setShowNoteForm(false)
    setEditingNote(null)
  }

  const currentNotes = showArchived ? archivedNotes : notes

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 App de Notas</h1>
      </header>
      
      <div className="app-container">
        <aside className="sidebar">
          <CategoryManager 
            categories={categories} 
            onCategoriesChange={loadCategories}
          />
        </aside>
        
        <main className="main-content">
          <div className="toolbar">
            <FilterBar
              showArchived={showArchived}
              onToggleArchived={() => setShowArchived(!showArchived)}
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            <button className="btn btn-primary" onClick={handleNewNote}>
              + Nueva Nota
            </button>
          </div>

          {showNoteForm && (
            <NoteForm
              note={editingNote}
              categories={categories}
              onSubmit={editingNote ? 
                (data) => handleUpdateNote(editingNote.id, data) : 
                handleCreateNote
              }
              onCancel={handleCloseForm}
            />
          )}

          <NoteList
            notes={currentNotes}
            onEdit={handleEditNote}
            onDelete={handleDeleteNote}
            onArchive={showArchived ? handleUnarchiveNote : handleArchiveNote}
            archiveLabel={showArchived ? 'Desarchivar' : 'Archivar'}
          />
        </main>
      </div>
    </div>
  )
}

export default App

