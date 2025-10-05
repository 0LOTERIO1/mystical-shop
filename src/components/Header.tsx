'use client'

import { useState } from 'react'
import { ShoppingCartIcon, Bars3Icon } from '@heroicons/react/24/outline'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import AuthButton from './AuthButton'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { getTotalItems } = useCart()

    return (
        <header className="bg-white/80 backdrop-blur-sm shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">🔮</span>
                        </div>
                        <span className="text-2xl font-mystical font-bold text-purple-700">
                            Mystical Shop
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">
                            Início
                        </Link>
                        <Link href="/produtos" className="text-gray-700 hover:text-purple-600 transition-colors">
                            Produtos
                        </Link>
                        <Link href="/produtos?categoria=tarot" className="text-gray-700 hover:text-purple-600 transition-colors">
                            Tarô
                        </Link>
                        <Link href="/produtos?categoria=incense" className="text-gray-700 hover:text-purple-600 transition-colors">
                            Incensos
                        </Link>
                        <Link href="/sobre" className="text-gray-700 hover:text-purple-600 transition-colors">
                            Sobre
                        </Link>
                    </nav>

                    {/* Cart and User */}
                    <div className="flex items-center space-x-4">
                        <Link href="/carrinho" className="relative p-2 text-gray-700 hover:text-purple-600 transition-colors">
                            <ShoppingCartIcon className="w-6 h-6" />
                            {getTotalItems() > 0 && (
                                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                                    {getTotalItems()}
                                </span>
                            )}
                        </Link>

                        <AuthButton />

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2 text-gray-700 hover:text-purple-600 transition-colors"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <Bars3Icon className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200">
                        <nav className="flex flex-col space-y-4">
                            <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">
                                Início
                            </Link>
                            <Link href="/produtos" className="text-gray-700 hover:text-purple-600 transition-colors">
                                Produtos
                            </Link>
                            <Link href="/produtos?categoria=tarot" className="text-gray-700 hover:text-purple-600 transition-colors">
                                Tarô
                            </Link>
                            <Link href="/produtos?categoria=incense" className="text-gray-700 hover:text-purple-600 transition-colors">
                                Incensos
                            </Link>
                            <Link href="/sobre" className="text-gray-700 hover:text-purple-600 transition-colors">
                                Sobre
                            </Link>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    )
}
