import './globals.css'
import OfflineBanner from '@/components/OfflineBanner'

export const metadata = {
  title: 'Climate Action Tracker',
  description: 'Climate indicators and actions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-slate-100">
        <OfflineBanner />
        {children}
      </body>
    </html>
  )
}