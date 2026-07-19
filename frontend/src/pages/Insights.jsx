import React from 'react'
import { Lightbulb, Zap, Users, TrendingUp } from 'lucide-react'

export const Insights = () => {
  const insightCategories = [
    {
      title: 'Feature Requests',
      icon: Lightbulb,
      color: 'bg-yellow-50',
      count: 0,
      description: 'Most requested features from user feedback'
    },
    {
      title: 'Pain Points',
      icon: Zap,
      color: 'bg-red-50',
      count: 0,
      description: 'Key challenges users are facing'
    },
    {
      title: 'User Sentiment',
      icon: Users,
      color: 'bg-green-50',
      count: 0,
      description: 'Overall satisfaction and sentiment analysis'
    },
    {
      title: 'Trends',
      icon: TrendingUp,
      color: 'bg-blue-50',
      count: 0,
      description: 'Emerging patterns and market trends'
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Product Insights</h1>
        <p className="text-gray-600 mt-2">AI-generated insights from your customer data</p>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {insightCategories.map((category) => (
          <div key={category.title} className={`${category.color} rounded-lg p-8 border border-gray-200`}>
            <div className="flex items-start justify-between">
              <div>
                <category.icon size={32} className="text-gray-700 mb-3" />
                <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
                <p className="text-gray-600 mt-2 text-sm">{category.description}</p>
              </div>
              <span className="text-2xl font-bold text-gray-400">{category.count}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      <div className="bg-white rounded-lg border border-dashed border-gray-300 p-12 text-center">
        <Lightbulb size={48} className="text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-700 mb-2">No insights yet</h2>
        <p className="text-gray-600">Upload content to generate AI-powered insights</p>
      </div>
    </div>
  )
}

export default Insights
