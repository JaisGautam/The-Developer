import axios from 'axios'
import type { Node, StorageStats, NetworkStats, AuthResponse, LoginCredentials, SignupCredentials } from './types'

// const API_URL = import.meta.env.VITE_API_URL || '/api'

const API_URL = 'http://localhost:8080/api' // or your backend URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Mock data (remove when backend is ready)
const MOCK_NODES: Node[] = [
  { id: '1', name: 'Node-01', status: 'online', cpu: 45, memory: 60, storage: 70, ip: '192.168.1.101', location: 'US-East', uptime: 86400 },
  { id: '2', name: 'Node-02', status: 'syncing', cpu: 30, memory: 45, storage: 50, ip: '192.168.1.102', location: 'EU-West', uptime: 43200 },
  { id: '3', name: 'Node-03', status: 'online', cpu: 80, memory: 75, storage: 85, ip: '192.168.1.103', location: 'Asia-Pacific', uptime: 172800 },
  { id: '4', name: 'Node-04', status: 'offline', cpu: 0, memory: 0, storage: 0, ip: '192.168.1.104', location: 'US-West', uptime: 0 },
]

// Auth APIs
export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // Mock login
    await new Promise(resolve => setTimeout(resolve, 500))
    if (credentials.email === 'demo@aura.com' && credentials.password === 'password') {
      return {
        token: 'mock-jwt-token-' + Date.now(),
        user: { id: '1', email: credentials.email, name: 'Demo User' }
      }
    }
    throw new Error('Invalid credentials')
  },
  
  signup: async (credentials: SignupCredentials): Promise<AuthResponse> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      token: 'mock-jwt-token-' + Date.now(),
      user: { id: '2', email: credentials.email, name: credentials.name }
    }
  },
  
  logout: () => {
    localStorage.removeItem('token')
  }
}

// Node APIs
export const nodeAPI = {
//   getAll: async (): Promise<Node[]> => {
//     await new Promise(resolve => setTimeout(resolve, 500))
//     return MOCK_NODES
//   }
// Example for nodeAPI.getAll():
getAll: async (): Promise<Node[]> => {
  const response = await api.get('/nodes')
  return response.data
}


,
  
  getById: async (id: string): Promise<Node> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const node = MOCK_NODES.find(n => n.id === id)
    if (!node) throw new Error('Node not found')
    return node
  },
  
  create: async (data: Partial<Node>): Promise<Node> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const newNode: Node = {
      id: Date.now().toString(),
      name: data.name || 'New Node',
      status: 'offline',
      cpu: 0,
      memory: 0,
      storage: 0,
      ip: '0.0.0.0',
      location: 'Unknown',
      uptime: 0,
      ...data
    }
    return newNode
  },
  
  update: async (id: string, data: Partial<Node>): Promise<Node> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const node = MOCK_NODES.find(n => n.id === id)
    if (!node) throw new Error('Node not found')
    return { ...node, ...data }
  },
  
  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300))
  }
}

// Storage APIs
export const storageAPI = {
  getStats: async (): Promise<StorageStats> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return {
      total: 1024 * 1024 * 1024 * 10, // 10TB
      used: 1024 * 1024 * 1024 * 6.5, // 6.5TB
      available: 1024 * 1024 * 1024 * 3.5, // 3.5TB
      files: 15243
    }
  }
}

// Network APIs
export const networkAPI = {
  getStats: async (): Promise<NetworkStats> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return {
      bandwidth: 1250, // Mbps
      peers: 42,
      latency: 45 // ms
    }
  }
}