const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL!

async function apiFetch<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error('API request failed')
  }

  return res.json()
}

export function getClimateIndicators() {
  return apiFetch<any[]>('/climate/indicators')
}

export function getTemperatureTrend() {
  return apiFetch<any[]>('/climate/temperature')
}