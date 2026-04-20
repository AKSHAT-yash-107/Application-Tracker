import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Applications
export const getApplications = (params = {}) => api.get('/applications', { params })
export const getApplicationById = (id) => api.get(`/applications/${id}`)
export const createApplication = (data) => api.post('/applications', data)
export const updateApplication = (id, data) => api.put(`/applications/${id}`, data)
export const deleteApplication = (id) => api.delete(`/applications/${id}`)
export const updateStatus = (id, status) =>
  api.patch(`/applications/${id}/status`, null, { params: { status } })
export const getStats = () => api.get('/applications/stats')

// Files
export const uploadFile = (id, file, fileType = 'resume') => {
  const form = new FormData()
  form.append('file', file)
  form.append('fileType', fileType)
  return api.post(`/applications/${id}/upload?fileType=${fileType}`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

export const getDownloadUrl = (storedFileName) =>
  `/api/applications/download/${storedFileName}`
