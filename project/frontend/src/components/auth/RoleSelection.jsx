import React from 'react'
import { GraduationCap, Users, Code } from 'lucide-react'

export const RoleSelection = ({ onRoleSelect }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-green-500">
            <Code className="h-8 w-8 text-white" />
          </div>
          <h2 className="mt-6 text-4xl font-bold text-gray-900">Join CodeLeague</h2>
          <p className="mt-2 text-lg text-gray-600">Choose your role to get started</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Student Registration */}
          <div
            onClick={() => onRoleSelect('student')}
            className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-700"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-green-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-cyan-400 to-green-400 rounded-xl mb-6">
                <GraduationCap className="w-8 h-8 text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">I'm a Student</h3>
              <p className="text-gray-300 mb-6">
                Join the gamified coding experience with XP, streaks, badges, and competitions
              </p>

              <div className="space-y-3">
                <div className="flex items-center text-cyan-400">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></div>
                  <span className="text-sm">🎮 Gamified learning with XP & badges</span>
                </div>
                <div className="flex items-center text-green-400">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  <span className="text-sm">🏆 Compete in coding challenges</span>
                </div>
                <div className="flex items-center text-blue-400">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                  <span className="text-sm">📊 Track progress & leaderboards</span>
                </div>
                <div className="flex items-center text-purple-400">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                  <span className="text-sm">🔥 Build coding streaks</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                <p className="text-xs text-gray-400 mb-2">You'll need:</p>
                <p className="text-sm text-gray-300">College email, Roll number, Department (CSE/IT/ECE/MECH)</p>
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-green-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-cyan-600 hover:to-green-600 transition-all duration-200">
                Register as Student
              </button>
            </div>
          </div>

          {/* Admin/Teacher Registration */}
          <div
            onClick={() => onRoleSelect('admin')}
            className="group relative bg-white rounded-2xl p-8 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-gray-200 hover:border-green-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-xl mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">I'm a Teacher/Admin</h3>
              <p className="text-gray-600 mb-6">
                Manage students, create problems, organize competitions, and track analytics
              </p>

              <div className="space-y-3">
                <div className="flex items-center text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-sm">📝 Create & manage coding problems</span>
                </div>
                <div className="flex items-center text-blue-600">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-sm">🏆 Organize competitions & contests</span>
                </div>
                <div className="flex items-center text-purple-600">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <span className="text-sm">📊 View analytics & reports</span>
                </div>
                <div className="flex items-center text-orange-600">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                  <span className="text-sm">👥 Monitor student progress</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-500 mb-2">You'll need:</p>
                <p className="text-sm text-gray-700">Institution email, Employee ID, Department access</p>
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200">
                Register as Teacher/Admin
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-600">
  Already have an account?{' '}
  <button
    onClick={() => window.location.hash = 'login'}  // ✅ trigger hash change
    className="font-medium text-blue-600 hover:text-blue-500"
  >
    Sign in here
  </button>
</p>

        </div>
      </div>
    </div>
  )
}
