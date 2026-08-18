import { useEffect, useState } from 'react'
import { nodeAPI, storageAPI, networkAPI } from '@/lib/api'
import { formatBytes, formatUptime } from '@/lib/format'
import { Server, HardDrive, Network, Activity } from 'lucide-react'
import type { Node, StorageStats, NetworkStats } from '@/lib/types'

export default function Dashboard() {
  const [nodes, setNodes] = useState<Node[]>([])
  const [storage, setStorage] = useState<StorageStats | null>(null)
  const [network, setNetwork] = useState<NetworkStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [nodesData, storageData, networkData] = await Promise.all([
          nodeAPI.getAll(),
          storageAPI.getStats(),
          networkAPI.getStats(),
        ])
        setNodes(nodesData)
        setStorage(storageData)
        setNetwork(networkData)
      } catch (err) {
        console.error('Failed to fetch data:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const onlineNodes = nodes.filter(n => n.status === 'online').length

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard
          icon={Server}
          label="Total Nodes"
          value={nodes.length}
          subtext={`${onlineNodes} online`}
          color="blue"
        />
        <StatCard
          icon={Activity}
          label="Storage Used"
          value={storage ? `${((storage.used / storage.total) * 100).toFixed(1)}%` : 'N/A'}
          subtext={storage ? `${formatBytes(storage.used)} / ${formatBytes(storage.total)}` : ''}
          color="green"
        />
        <StatCard
          icon={Network}
          label="Bandwidth"
          value={network ? `${network.bandwidth} Mbps` : 'N/A'}
          subtext={network ? `${network.peers} peers` : ''}
          color="purple"
        />
        <StatCard
          icon={HardDrive}
          label="Files"
          value={storage ? storage.files.toLocaleString() : 'N/A'}
          subtext="Total files stored"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-700 mb-4">Node Status</h3>
          <div className="space-y-3">
            {nodes.slice(0, 5).map((node) => (
              <div key={node.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    node.status === 'online' ? 'bg-green-500' :
                    node.status === 'syncing' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`} />
                  <span className="text-sm">{node.name}</span>
                </div>
                <span className="text-sm text-gray-500">{formatUptime(node.uptime)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-700 mb-4">System Overview</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Storage</span>
                <span className="text-gray-600">
                  {storage ? `${((storage.used / storage.total) * 100).toFixed(1)}%` : 'N/A'}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: storage ? `${(storage.used / storage.total) * 100}%` : '0%' }}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {network ? network.peers : 'N/A'}
                </div>
                <div className="text-xs text-gray-500">Connected Peers</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {network ? `${network.latency}ms` : 'N/A'}
                </div>
                <div className="text-xs text-gray-500">Avg. Latency</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface StatCardProps {
  icon: React.ElementType
  label: string
  value: string | number
  subtext: string
  color: 'blue' | 'green' | 'purple' | 'orange'
}

function StatCard({ icon: Icon, label, value, subtext, color }: StatCardProps) {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${colors[color]}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-800">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-xs text-gray-400 mt-1">{subtext}</div>
    </div>
  )
}