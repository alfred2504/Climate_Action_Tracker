'use client'

import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { getTemperatureTrend } from '@/lib/api'
import { offlineFetch } from '@/lib/offlineFetch'

export default function TemperatureChart() {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    offlineFetch('temperature-trend', getTemperatureTrend)
      .then(setData)
  }, [])

  return (
    <div className="bg-slate-800 p-6 rounded-xl">
      <h3 className="text-lg font-semibold mb-4">
        Global Temperature Anomaly (°C)
      </h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line dataKey="value" stroke="#22c55e" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}