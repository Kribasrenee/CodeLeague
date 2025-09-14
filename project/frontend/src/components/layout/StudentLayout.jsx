import React, { useState } from 'react'
import { useAuth } from "../../contexts/AuthContext"

import { 
  Home, 
  Code, 
  Trophy, 
  Users, 
  Award, 
  LogOut, 
  Menu, 
  X, 
  Flame,
  Star,
  Crown
} from 'lucide-react'

export const StudentLayout = ({ children, currentPage, onPageChange }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { profile, signOut } = useAuth()

  const navigation = [
    { name: 'Dashboard', icon: Home, key: 'dashboard' },
    { name: 'Practice', icon: Code, key: 'practice' },
    { name: 'Competitions', icon: Trophy, key: 'competitions' },
    { name: 'Leaderboards', icon: Users, key: 'leaderboards' },
  ]

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-green-400 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-gray-900" />
              </div>
              <span className="text-lg font-bold text-white">CodePlatform</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* User Profile */}
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-green-400 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-gray-900">
                  {profile?.name?.charAt(0)?.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">{profile?.name}</p>
                <p className="text-xs text-gray-400">{profile?.department?.name}</p>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="text-center">
                <div className="flex items-center justify-center text-yellow-400">
                  <Star className="w-4 h-4 mr-1" />
                  <span className="text-sm font-bold">{profile?.xp || 0}</span>
                </div>
                <p className="text-xs text-gray-400">XP</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center text-orange-400">
                  <Flame className="w-4 h-4 mr-1" />
                  <span className="text-sm font-bold">{profile?.streak || 0}</span>
                </div>
                <p className="text-xs text-gray-400">Streak</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center text-purple-400">
                  <Crown className="w-4 h-4 mr-1" />
                  <span className="text-sm font-bold">{profile?.level || 'Bronze'}</span>
                </div>
                <p className="text-xs text-gray-400">Level</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = currentPage === item.key
              return (
                <button
                  key={item.key}
                  onClick={() => onPageChange(item.key)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-green-500 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </button>
              )
            })}
          </nav>

          {/* Badges Section */}
          <div className="p-4 border-t border-gray-700">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Recent Badges</h3>
            <div className="flex space-x-2">
              {profile?.badges?.slice(0, 3).map((badge, index) => (
                <div key={index} className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-yellow-900" />
                </div>
              ))}
              {(!profile?.badges || profile.badges.length === 0) && (
                <p className="text-xs text-gray-500">No badges yet</p>
              )}
            </div>
          </div>

          {/* Sign Out */}
          <div className="p-4 border-t border-gray-700">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-400 hover:bg-red-900 hover:bg-opacity-20 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5 mr-3" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <div className="bg-gray-800 shadow-sm border-b border-gray-700">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex-1 lg:hidden" />
          </div>
        </div>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
