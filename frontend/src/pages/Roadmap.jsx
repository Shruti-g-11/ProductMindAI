import React from 'react'
import { Map, CheckCircle, Clock, AlertCircle } from 'lucide-react'

export const Roadmap = () => {
  const roadmapItems = [
    {
      quarter: 'Q1 2024',
      status: 'completed',
      items: ['Foundation setup', 'Core infrastructure'],
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      quarter: 'Q2 2024',
      status: 'in-progress',
      items: ['AI analysis engine', 'Insight generation'],
      icon: Clock,
      color: 'text-blue-600'
    },
    {
      quarter: 'Q3 2024',
      status: 'planned',
      items: ['Advanced analytics', 'Team collaboration'],
      icon: AlertCircle,
      color: 'text-orange-600'
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Product Roadmap</h1>
        <p className="text-gray-600 mt-2">Development timeline and planned features</p>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {roadmapItems.map((item, idx) => (
          <div key={item.quarter} className="relative">
            {/* Timeline line */}
            {idx !== roadmapItems.length - 1 && (
              <div className="absolute left-4 top-12 h-12 border-l-2 border-gray-300" />
            )}

            {/* Card */}
            <div className="bg-white rounded-lg p-6 shadow border-l-4 border-blue-600 ml-0">
              <div className="flex items-start gap-4">
                <item.icon size={24} className={item.color} />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{item.quarter}</h3>
                  <p className="text-sm text-gray-500 mt-1 capitalize">{item.status}</p>
                  <ul className="mt-3 space-y-1">
                    {item.items.map((feature) => (
                      <li key={feature} className="text-sm text-gray-600">✓ {feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info box */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <p className="text-blue-900">
          <strong>Note:</strong> This roadmap reflects planned features for ProductMind AI. Timelines may adjust based on development progress and user feedback.
        </p>
      </div>
    </div>
  )
}

export default Roadmap
