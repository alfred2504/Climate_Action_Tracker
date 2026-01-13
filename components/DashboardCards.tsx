'use client'

import { useEffect, useState } from 'react'
import { getClimateIndicators } from '@/lib/api'
import { offlineFetch } from '@/lib/offlineFetch'

export default function DashboardCards() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    offlineFetch('climate-indicators', getClimateIndicators)
      .then(setData)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Loading climate data...</p>

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {data.map((item, i) => (
        <div key={i} className="bg-slate-800 p-6 rounded-xl">
          <h2 className="text-lg font-semibold">{item.title}</h2>
          <p className="text-3xl font-bold text-green-400">
            {item.value}
          </p>
          <p className="text-slate-400 text-sm">{item.note}</p>
        </div>
      ))}
    </div>
  )
}