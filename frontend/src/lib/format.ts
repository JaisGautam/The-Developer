export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

export const formatUptime = (seconds: number): string => {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  
  if (days > 0) return `${days}d ${hours}h`
  if (hours > 0) return `${hours}h ${minutes}m`
  return `${minutes}m`
}

export const formatPercentage = (value: number): string => {
  return `${Math.round(value)}%`
}

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'online': return 'text-green-500'
    case 'offline': return 'text-red-500'
    case 'syncing': return 'text-yellow-500'
    default: return 'text-gray-500'
  }
}

export const getStatusBadge = (status: string): string => {
  switch (status) {
    case 'online': return 'bg-green-100 text-green-800'
    case 'offline': return 'bg-red-100 text-red-800'
    case 'syncing': return 'bg-yellow-100 text-yellow-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

export const truncate = (str: string, length: number = 20): string => {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}