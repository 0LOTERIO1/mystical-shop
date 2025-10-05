import type { Metadata } from 'next'
import { CartProvider } from '@/context/CartContext'
import './global.css'
import { Inter, Cinzel } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-cinzel' })

export const metadata: Metadata = {
  title: 'Mystical Shop - Produtos Esotéricos',
  description: 'Loja especializada em tarô, incensos e produtos místicos.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${cinzel.variable} min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-gray-800 antialiased`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}