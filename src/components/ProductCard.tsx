'use client'

import { Product } from '@/lib/supabase'
import { formatPriceFromCents } from '@/lib/stripe'
import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCartIcon, EyeIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

interface ProductCardProps {
    product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart()
    const [isAdding, setIsAdding] = useState(false)

    const handleAddToCart = async () => {
        setIsAdding(true)
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image_url: product.image_url,
            category: product.category
        })

        // Feedback visual
        setTimeout(() => setIsAdding(false), 1000)
    }
    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'tarot':
                return '🃏'
            case 'incense':
                return '🕯️'
            case 'crystals':
                return '💎'
            default:
                return '✨'
        }
    }

    const getCategoryName = (category: string) => {
        switch (category) {
            case 'tarot':
                return 'Tarô'
            case 'incense':
                return 'Incenso'
            case 'crystals':
                return 'Cristais'
            default:
                return 'Outros'
        }
    }

    return (
        <div className="card group">
            {/* Product Image */}
            <div className="relative overflow-hidden rounded-lg mb-4">
                <Image
                    src={product.image_url}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2">
                    <span className="bg-purple-600 text-white px-2 py-1 rounded-full text-sm font-medium">
                        {getCategoryIcon(product.category)} {getCategoryName(product.category)}
                    </span>
                </div>
                <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded-full text-sm font-medium ${product.stock > 0
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                        }`}>
                        {product.stock > 0 ? 'Em estoque' : 'Esgotado'}
                    </span>
                </div>
            </div>

            {/* Product Info */}
            <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                    {product.name}
                </h3>

                <p className="text-gray-600 text-sm line-clamp-3">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-purple-600">
                        {formatPriceFromCents(product.price)}
                    </span>

                    <div className="flex space-x-2">
                        <Link
                            href={`/produto/${product.id}`}
                            className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
                            title="Ver detalhes"
                        >
                            <EyeIcon className="w-5 h-5" />
                        </Link>

                        <button
                            onClick={handleAddToCart}
                            className={`p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isAdding
                                    ? 'bg-green-600 text-white'
                                    : 'bg-purple-600 text-white hover:bg-purple-700'
                                }`}
                            disabled={product.stock === 0 || isAdding}
                            title={product.stock > 0 ? 'Adicionar ao carrinho' : 'Produto esgotado'}
                        >
                            {isAdding ? '✓' : <ShoppingCartIcon className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
