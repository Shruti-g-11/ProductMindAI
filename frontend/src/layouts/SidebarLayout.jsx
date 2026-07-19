import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export const SidebarLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Navbar />
      
      {/* Main content area */}
      <main className="pt-16 md:pl-64 min-h-screen">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}

export default SidebarLayout
