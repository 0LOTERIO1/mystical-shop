'use client'

import { Product } from '@/lib/supabase'
import { formatPriceFromCents } from '@/lib/stripe'
import { useCart } from '@/context/CartContext'
import QuantitySelector from './QuantitySelector'
import Image from 'next/image'
import { ShoppingCartIcon, HeartIcon, ShareIcon, CheckIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

interface ProductDetailProps {
    product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
    const { addToCart } = useCart()
    const [quantity, setQuantity] = useState(1)
    const [isAdding, setIsAdding] = useState(false)
    const [addedToCart, setAddedToCart] = useState(false)

    const handleAddToCart = async () => {
        setIsAdding(true)

        // Adiciona a quantidade selecionada ao carrinho
        for (let i = 0; i < quantity; i++) {
            addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image_url: product.image_url,
                category: product.category
            })
        }

        setAddedToCart(true)
        setIsAdding(false)

        // Reset do feedback visual
        setTimeout(() => {
            setAddedToCart(false)
            setQuantity(1)
        }, 2000)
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
                return 'Produto Místico'
        }
    }

    return (
        <div className="container py-8">
            <div className="grid grid-2 gap-12">
                {/* Imagem do Produto */}
                <div className="space-y-4">
                    <div className="relative">
                        <Image
                            src={product.image_url}
                            alt={product.name}
                            width={600}
                            height={600}
                            className="product-image-large rounded-xl shadow-lg"
                            priority
                        />
                        <div className="absolute top-4 left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {getCategoryIcon(product.category)} {getCategoryName(product.category)}
                        </div>
                    </div>
                </div>

                {/* Informações do Produto */}
                <div className="space-y-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            {product.name}
                        </h1>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-3xl font-bold text-purple-600">
                                {formatPriceFromCents(product.price)}
                            </span>
                            {product.stock > 0 ? (
                                <span className="text-green-600 font-semibold">
                                    ✓ Em estoque ({product.stock} unidades)
                                </span>
                            ) : (
                                <span className="text-red-600 font-semibold">
                                    ✗ Produto esgotado
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="prose prose-lg text-gray-600">
                        <p>{product.description}</p>
                    </div>

                    {/* Seletor de Quantidade */}
                    <div className="py-4">
                        <QuantitySelector
                            initialQuantity={quantity}
                            max={product.stock}
                            onQuantityChange={setQuantity}
                        />
                    </div>

                    {/* Botões de Ação */}
                    <div className="flex gap-4">
                        <button
                            onClick={handleAddToCart}
                            disabled={product.stock === 0 || isAdding || addedToCart}
                            className={`flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${addedToCart
                                    ? 'bg-green-600 text-white'
                                    : isAdding
                                        ? 'bg-purple-500 text-white'
                                        : 'btn-primary'
                                } disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {addedToCart ? (
                                <>
                                    <CheckIcon className="w-6 h-6" />
                                    Adicionado ao Carrinho!
                                </>
                            ) : isAdding ? (
                                <>
                                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Adicionando...
                                </>
                            ) : (
                                <>
                                    <ShoppingCartIcon className="w-6 h-6" />
                                    Adicionar ao Carrinho
                                </>
                            )}
                        </button>

                        <button className="flex items-center gap-3 px-6 py-4 btn-secondary rounded-xl">
                            <HeartIcon className="w-6 h-6" />
                            Favoritar
                        </button>

                        <button className="flex items-center gap-3 px-6 py-4 btn-secondary rounded-xl">
                            <ShareIcon className="w-6 h-6" />
                            Compartilhar
                        </button>
                    </div>

                    {/* Informações Adicionais */}
                    <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                            Informações do Produto
                        </h3>
                        <div className="space-y-2 text-gray-600">
                            <div className="flex justify-between">
                                <span>Categoria:</span>
                                <span className="font-medium">{getCategoryName(product.category)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Estoque:</span>
                                <span className="font-medium">{product.stock} unidades</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Disponível desde:</span>
                                <span className="font-medium">
                                    {new Date(product.created_at).toLocaleDateString('pt-BR')}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
