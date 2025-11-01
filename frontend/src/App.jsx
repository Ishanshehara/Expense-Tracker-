import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import { Login, Register, useAuth } from './components/Auth'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'

function PrivateRoute({ children }) {
  const { user, loading } = useAuth()
  
  if (loading) {
    return <div className="p-4">Loading...</div>
  }
  
  if (!user) {
    return <Navigate to="/login" />
  }
  
  return children
}

export default function App() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex space-x-4 items-center">
              <Link to="/" className="text-gray-700 hover:text-gray-900">Dashboard</Link>
              <Link to="/expenses" className="text-gray-700 hover:text-gray-900">Expenses</Link>
            </div>
            <div className="flex items-center">
              {user ? (
                <span className="text-gray-600">Welcome, {user.username}</span>
              ) : (
                <div className="space-x-4">
                  <Link to="/login" className="text-gray-700 hover:text-gray-900">Login</Link>
                  <Link to="/register" className="text-gray-700 hover:text-gray-900">Register</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
          <Route path="/expenses" element={
            <PrivateRoute>
              <Expenses />
            </PrivateRoute>
          } />
        </Routes>
      </main>
    </div>
  )
}
