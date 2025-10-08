import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE_URL || import.meta.env.REACT_APP_API_BASE_URL || 'http://127.0.0.1:5000'

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
})

// Request interceptor for adding auth tokens or other headers
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    // config.headers.Authorization = `Bearer ${token}`
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`)
    return config
  },
  (error) => {
    console.error('Request interceptor error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor for handling responses and errors
apiClient.interceptors.response.use(
  (response) => {
    console.log(`Response from ${response.config.url}:`, response.status)
    return response
  },
  (error) => {
    console.error('API Error:', error)
    
    if (error.code === 'ECONNABORTED') {
      // Timeout error
      throw new Error('Request timed out. This operation is taking longer than expected.')
    } else if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || error.response.data?.error || 'Server error'
      const customError = new Error(message)
      customError.status = error.response.status
      customError.body = error.response.data
      throw customError
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('No response from server. Please check your connection.')
    } else {
      // Something else happened
      throw new Error(error.message || 'Request failed')
    }
  }
)

export const Api = {
  getJobs: async (params = {}) => {
    const response = await apiClient.get('/jobs', { params })
    return response.data
  },
  
  getJob: async (id) => {
    const response = await apiClient.get(`/jobs/${id}`)
    return response.data
  },
  
  createJob: async (body) => {
    const response = await apiClient.post('/jobs', body)
    return response.data
  },
  
  updateJob: async (id, body) => {
    const response = await apiClient.put(`/jobs/${id}`, body)
    return response.data
  },
  
  deleteJob: async (id) => {
    const response = await apiClient.delete(`/jobs/${id}`)
    return response.data
  },
  
  scrapeActuary: async (q) => {
    // Scraping takes longer, so we use a longer timeout for this specific operation
    const response = await apiClient.post('/scrape-actuary', { q }, {
      timeout: 120000 // 2 minutes timeout for scraping
    })
    return response.data
  },

  getActuaryJobs: async () => {
    const response = await apiClient.get('/actuary-jobs')
    return response.data
  }
}
