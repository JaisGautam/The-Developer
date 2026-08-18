import { useEffect, useState } from 'react'
import { networkAPI } from '@/lib/api'
import type { NetworkStats } from '@/lib/types'
import { Activity, Users, Gauge } from 'lucide-react'

export default function Network() {
  const [stats, setStats] = useState<NetworkStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const data = await networkAPI.getStats()
      setStats(data)
    } catch (err) {
      console.error('Failed to fetch network stats:', err)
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

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Network</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Gauge size={20} className="text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.bandwidth} Mbps</div>
          <div className="text-sm text-gray-500">Bandwidth</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <Users size={20} className="text-green-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.peers}</div>
          <div className="text-sm text-gray-500">Connected Peers</div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Activity size={20} className="text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.latency} ms</div>
          <div className="text-sm text-gray-500">Average Latency</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="font-semibold text-gray-700 mb-4">Network Status</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Connection</span>
            <span className="text-sm text-green-600 font-medium">Connected</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Peers</span>
            <span className="text-sm text-gray-800 font-medium">{stats.peers} active</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Latency</span>
            <span className="text-sm text-gray-800 font-medium">{stats.latency}ms</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm text-gray-600">Bandwidth</span>
            <span className="text-sm text-gray-800 font-medium">{stats.bandwidth} Mbps</span>
          </div>
        </div>
      </div>
    </div>
  )
}