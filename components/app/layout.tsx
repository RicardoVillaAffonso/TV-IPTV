
import './globals.css'

export const metadata = {
  title: 'Stream App',
  description: 'Netflix style streaming app',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-black text-white">{children}</body>
    </html>
  )
}
