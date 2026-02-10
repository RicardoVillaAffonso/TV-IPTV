
import './globals.css'
import { SpeedInsights } from '@vercel/speed-insights/next'

export const metadata = {
  title: 'Stream App',
  description: 'Netflix style streaming app',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-black text-white">
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
