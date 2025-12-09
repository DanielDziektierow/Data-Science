import axios from 'axios'

const API_URL = 'http://localhost:8080/api/notes'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const getActiveNotes = async (categoryId = null) => {
  try {
    const params = categoryId ? { categoryId } : {}
    const response = await api.get('/active', { params })
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Error obteniendo notas activas:', error)
    return []
  }
}

export const getArchivedNotes = async (categoryId = null) => {
  try {
    const params = categoryId ? { categoryId } : {}
    const response = await api.get('/archived', { params })
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Error obteniendo notas archivadas:', error)
    return []
  }
}

export const getNoteById = async (id) => {
  const response = await api.get(`/${id}`)
  return response.data
}

export const createNote = async (note) => {
  const response = await api.post('', note)
  return response.data
}

export const updateNote = async (id, note) => {
  const response = await api.put(`/${id}`, note)
  return response.data
}

export const deleteNote = async (id) => {
  await api.delete(`/${id}`)
}

export const archiveNote = async (id) => {
  const response = await api.put(`/${id}/archive`)
  return response.data
}

export const unarchiveNote = async (id) => {
  const response = await api.put(`/${id}/unarchive`)
  return response.data
}

export const addCategoryToNote = async (noteId, categoryId) => {
  const response = await api.post(`/${noteId}/categories/${categoryId}`)
  return response.data
}

export const removeCategoryFromNote = async (noteId, categoryId) => {
  const response = await api.delete(`/${noteId}/categories/${categoryId}`)
  return response.data
}


