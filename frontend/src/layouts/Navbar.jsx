import React from 'react'
import { User, Settings } from 'lucide-react'

export const Navbar = () => {
  return (
    <nav className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-40">
      <div className="flex-1">
        <h1 className="text-lg font-semibold text-gray-800">ProductMind AI</h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings size={20} className="text-gray-600" />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <User size={18} className="text-white" />
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">User</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
