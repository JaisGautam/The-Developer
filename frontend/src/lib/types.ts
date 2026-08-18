export interface User {
  id: string
  email: string
  name: string
}

export interface Node {
  id: string
  name: string
  status: 'online' | 'offline' | 'syncing'
  cpu: number
  memory: number
  storage: number
  ip: string
  location: string
  uptime: number
}

export interface StorageStats {
  total: number
  used: number
  available: number
  files: number
}

export interface NetworkStats {
  bandwidth: number
  peers: number
  latency: number
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials extends LoginCredentials {
  name: string
}