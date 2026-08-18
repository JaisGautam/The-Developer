import { useEffect, useState } from 'react'
import { storageAPI } from '@/lib/api'
import { formatBytes } from '@/lib/format'
import type { StorageStats } from '@/lib/types'
import { HardDrive, File, Database } from 'lucide-react'

export default function Storage() {
  const [stats, setStats] = useState<StorageStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const data = await storageAPI.getStats()
      setStats(data)
    } catch (err) {
      console.error('Failed to fetch storage stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!stats) return <div>No data</div>

  const usedPercentage = (stats.used / stats.total) * 100

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Storage</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Database size={20} className="text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{formatBytes(stats.total)}</div>
          <div className="text-sm text-gray-500">Total Storage</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <HardDrive size={20} className="text-green-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{formatBytes(stats.used)}</div>
          <div className="text-sm text-gray-500">Used Storage</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <File size={20} className="text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.files.toLocaleString()}</div>
          <div className="text-sm text-gray-500">Total Files</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="font-semibold text-gray-700 mb-4">Storage Usage</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Used ({formatBytes(stats.used)})</span>
            <span className="text-gray-600">{usedPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all"
              style={{ width: `${Math.min(usedPercentage, 100)}%` }}
            />
          </div>
          <div className="text-sm text-gray-500 mt-2">
            Available: {formatBytes(stats.available)}
          </div>
        </div>
      </div>
    </div>
  )
}