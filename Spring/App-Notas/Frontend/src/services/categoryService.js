import axios from 'axios'

const API_URL = 'http://localhost:8080/api/categories'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const getAllCategories = async () => {
  try {
    const response = await api.get('')
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Error obteniendo categorías:', error)
    return []
  }
}

export const getCategoryById = async (id) => {
  const response = await api.get(`/${id}`)
  return response.data
}

export const createCategory = async (category) => {
  const response = await api.post('', category)
  return response.data
}

export const updateCategory = async (id, category) => {
  const response = await api.put(`/${id}`, category)
  return response.data
}

export const deleteCategory = async (id) => {
  await api.delete(`/${id}`)
}


