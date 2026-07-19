import React from 'react'
import { Settings as SettingsIcon, Bell, Lock, User, Database } from 'lucide-react'

export const Settings = () => {
  const settingsGroups = [
    {
      title: 'Account Settings',
      icon: User,
      items: ['Profile information', 'Email preferences', 'Password']
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: ['Email notifications', 'Insight alerts', 'Update frequency']
    },
    {
      title: 'Privacy & Security',
      icon: Lock,
      items: ['Data privacy', 'Session security', 'API tokens']
    },
    {
      title: 'Data Management',
      icon: Database,
      items: ['Data retention', 'Export data', 'Delete account']
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-2">Manage your account and application preferences</p>
      </div>

      {/* Settings sections */}
      <div className="space-y-6">
        {settingsGroups.map((group) => (
          <div key={group.title} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-3">
              <group.icon size={24} className="text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-900">{group.title}</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {group.items.map((item) => (
                <div key={item} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <span className="text-gray-700">{item}</span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    Configure
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Danger zone */}
      <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-900 mb-2">Danger Zone</h3>
        <p className="text-red-800 text-sm mb-4">Irreversible actions for your account</p>
        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium">
          Delete Account
        </button>
      </div>
    </div>
  )
}

export default Settings
