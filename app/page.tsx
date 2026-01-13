import DashboardCards from '@/components/DashboardCards'

export default function Home() {
  return (
    <main className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Climate Action Tracker
      </h1>

      <p className="text-slate-400 mb-8">
        Monitoring climate indicators and actions – online or offline.
      </p>

      <DashboardCards />
    </main>
  )
}