// src/contexts/AuthContext.jsx
import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // 🔹 Login (student/admin)
  const signIn = async ({ email, password, role }) => {
    setLoading(true)
    setError('')
    try {
      const endpoint =
        role === 'admin'
          ? 'http://localhost:5000/api/auth/admin/login'
          : 'http://localhost:5000/api/auth/student/login'

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Invalid credentials')

      const loggedUser = data.student || data.admin
      const userWithRole = { ...loggedUser, role }
      setUser(userWithRole)
      localStorage.setItem('user', JSON.stringify(userWithRole))
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // 🔹 Register (student/admin)
  const signUp = async (userData) => {
    setLoading(true)
    setError('')
    try {
      const endpoint =
        userData.role === 'admin'
          ? 'http://localhost:5000/api/auth/admin/register'
          : 'http://localhost:5000/api/auth/student/register'

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Registration failed')

      const newUser = data.student || data.admin
      const userWithRole = { ...newUser, role: userData.role }
      setUser(userWithRole)
      localStorage.setItem('user', JSON.stringify(userWithRole))
    } catch (err) {
      console.error('Registration error:', err)
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // 🔹 Logout
  const signOut = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  // 🔹 Update XP dynamically
  const updateXP = (xpToAdd) => {
    setUser((prev) => {
      if (!prev) return prev
      const updated = { ...prev, xp: (prev.xp || 0) + xpToAdd }
      localStorage.setItem('user', JSON.stringify(updated))
      return updated
    })
  }

  const value = {
    user,
    loading,
    error,
    signIn,
    signUp,
    signOut,
    updateXP, // ✅ Add updateXP to context
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
