import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

import SidebarLayout from './layouts/SidebarLayout'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import Insights from './pages/Insights'
import Roadmap from './pages/Roadmap'
import AIChat from './pages/AIChat'
import Settings from './pages/Settings'
import api from './services/api'


function App() {
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    // Check if backend is running
    const checkBackend = async () => {
      try {
        const response = await api.get('/')
        console.log('Backend status:', response.data)
        setApiStatus('connected')
      } catch (error) {
        console.warn('Backend not available:', error.message)
        setApiStatus('disconnected')
      }
    }

    checkBackend()
  }, [])

  return (
    <Router>
      <Routes>
        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <SidebarLayout>
              <Dashboard />
            </SidebarLayout>
          }
        />

        {/* Upload */}
        <Route
          path="/upload"
          element={
            <SidebarLayout>
              <Upload />
            </SidebarLayout>
          }
        />

        {/* Insights */}
        <Route
          path="/insights"
          element={
            <SidebarLayout>
              <Insights />
            </SidebarLayout>
          }
        />

        {/* Roadmap */}
        <Route
          path="/roadmap"
          element={
            <SidebarLayout>
              <Roadmap />
            </SidebarLayout>
          }
        />

        {/* AI Chat */}
        <Route
          path="/chat"
          element={
            <SidebarLayout>
              <AIChat />
            </SidebarLayout>
          }
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={
            <SidebarLayout>
              <Settings />
            </SidebarLayout>
          }
        />

        {/* Redirect to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {/* Backend status indicator */}
      {apiStatus === 'disconnected' && (
        <div className="fixed bottom-4 right-4 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg shadow">
          <p className="text-sm font-medium">
            ⚠️ Backend API is not running. Start the server to enable full functionality.
          </p>
        </div>
      )}
    </Router>
  )
}

export default App
