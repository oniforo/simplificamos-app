import './globals.css'
import { Inter } from 'next/font/google'

import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata = {
  title: 'simplificamos.app',
  description: 'Seu cálculo tributário em segundos',
  openGraph: {
    title: 'simplificamos.app',
    description: 'Seu cálculo tributário em segundos',
    images: [{
      width: 361,
      height: 113,
      url: '/logo.png'
    }]
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
