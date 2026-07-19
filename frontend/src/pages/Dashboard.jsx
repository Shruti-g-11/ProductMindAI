import React from 'react'
import { BarChart3, TrendingUp, MessageSquare, AlertCircle } from 'lucide-react'

export const Dashboard = () => {
  const stats = [
    { label: 'Total Insights', value: '0', icon: BarChart3, color: 'bg-blue-500' },
    { label: 'Pending Analysis', value: '0', icon: AlertCircle, color: 'bg-orange-500' },
    { label: 'Feedback Items', value: '0', icon: MessageSquare, color: 'bg-green-500' },
    { label: 'Growth Trend', value: '0%', icon: TrendingUp, color: 'bg-purple-500' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to ProductMind AI - Product Insights Platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder section */}
      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Getting Started</h2>
        <div className="space-y-4 text-gray-600">
          <p>Start by uploading customer interviews, support tickets, survey responses, or feedback.</p>
          <p>Our AI will analyze the content and generate actionable product insights for your team.</p>
          <div className="mt-6">
            <a href="/upload" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Start Uploading
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
