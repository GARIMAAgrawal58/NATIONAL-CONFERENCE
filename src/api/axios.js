import axios from 'axios'

// Shared Axios client for a future API connection. Domain services currently use mock data.
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
})