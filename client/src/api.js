import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 20000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nsyu_admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem('nsyu_admin_token') && window.location.pathname.startsWith('/admin')) {
      localStorage.removeItem('nsyu_admin_token')
      localStorage.removeItem('nsyu_admin_user')
      if (window.location.pathname !== '/admin/login') window.location.assign('/admin/login')
    }
    return Promise.reject(error)
  },
)

export default api
