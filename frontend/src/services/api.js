import axios from 'axios'

// Get API URL from environment or default
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// Create Axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any auth tokens here if needed
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

// API endpoints
export const apiService = {
  // Health check
  healthCheck: () => api.get('/'),
  
  // Add more endpoints here as you implement features
}

export default api
