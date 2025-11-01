import React, { useEffect, useState } from 'react'
import { getStats } from '../services/mockApi'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStats()
        setStats(data)
      } catch (err) {
        setError('Failed to load statistics')
      }
    }
    fetchStats()
  }, [])

  if (error) {
    return (
      <div className="bg-red-100 text-red-700 p-4 rounded">
        {error}
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="text-center p-4">
        Loading...
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard</h2>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Monthly Overview</h3>
          <div className="space-y-2">
            <p>
              <span className="text-gray-600">This Month:</span>
              <span className="ml-2 text-lg font-medium">${stats.totalThisMonth.toFixed(2)}</span>
            </p>
            <p>
              <span className="text-gray-600">Previous Month:</span>
              <span className="ml-2 text-lg font-medium">${stats.totalPrevMonth.toFixed(2)}</span>
            </p>
            <p className="text-sm text-gray-500">
              {stats.totalThisMonth > stats.totalPrevMonth ? '⚠️ Spending increased' : '✅ Spending decreased'}
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Category Breakdown</h3>
          <div className="space-y-2">
            {stats.byCategory.map(category => (
              <div key={category._id} className="flex justify-between items-center">
                <span className="text-gray-600 capitalize">{category._id}</span>
                <span className="font-medium">${category.total.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
