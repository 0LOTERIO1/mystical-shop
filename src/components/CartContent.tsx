'use client'

import { useCart } from '@/context/CartContext'
import { formatPriceFromCents } from '@/lib/stripe'
import { useEffect, useMemo, useState } from 'react'
import { fetchAddressByCep, quoteShipping, type ShippingQuote } from '@/lib/shipping'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCartIcon, TrashIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline'

export default function CartContent() {
    const { items, removeFromCart, updateQuantity, clearCart, getTotalItems, getTotalPrice } = useCart()
    const [cep, setCep] = useState('')
    const [addressUf, setAddressUf] = useState<string | null>(null)
    const [quotes, setQuotes] = useState<ShippingQuote[]>([])
    const [selectedQuoteIdx, setSelectedQuoteIdx] = useState<number>(0)
    const [loadingCep, setLoadingCep] = useState(false)

    const subtotalCents = useMemo(() => getTotalPrice(), [items])
    const selectedQuote = quotes[selectedQuoteIdx]
    const totalWithShippingCents = subtotalCents + (selectedQuote?.priceCents ?? 0)

    async function handleCalcShipping() {
        setLoadingCep(true)
        try {
            const addr = await fetchAddressByCep(cep)
            if (addr) setAddressUf(addr.uf); else setAddressUf(null)

            // Chama a API real dos Correios
            const controller = new AbortController()
            const timer = setTimeout(() => controller.abort(), 7000)
            const resp = await fetch('/api/shipping/quote', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cepDestino: cep, totalItems: getTotalItems() }),
                signal: controller.signal
            })
            clearTimeout(timer)
            if (resp.ok) {
                const data = await resp.json()
                const apiQuotes: ShippingQuote[] = data.quotes || []
                if (apiQuotes.length > 0) {
                    setQuotes(apiQuotes)
                    setSelectedQuoteIdx(0)
                    return
                }
                // Se a API retornar erro de cotação inválida, mostra fallback
                if (data.error) {
                    console.warn('Correios:', data.error)
                }
            }
            // Fallback para tabela por região se API falhar
            if (addr) {
                const qs = quoteShipping(addr.uf, subtotalCents)
                setQuotes(qs)
                setSelectedQuoteIdx(0)
            } else {
                setQuotes([])
            }
        } finally {
            setLoadingCep(false)
        }
    }

    if (items.length === 0) {
        return (
            <div className="text-center py-12">
                <ShoppingCartIcon className="h-24 w-24 text-gray-300 mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-600 mb-2">
                    Seu carrinho está vazio
                </h2>
                <p className="text-gray-500 mb-6">
                    Adicione alguns produtos místicos para começar sua jornada espiritual
                </p>
                <Link
                    href="/produtos"
                    className="btn-primary"
                >
                    Ver Produtos
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <ShoppingCartIcon className="h-8 w-8 text-purple-600" />
                    <h1 className="text-3xl font-bold text-gray-900">
                        Carrinho de Compras
                    </h1>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'itens'}
                    </span>
                </div>
                <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-2"
                >
                    <TrashIcon className="w-4 h-4" />
                    Limpar Carrinho
                </button>
            </div>

            {/* Items */}
            <div className="space-y-4">
                {items.map((item) => (
                    <div key={item.id} className="card p-4">
                        <div className="flex gap-4">
                            {/* Product Image */}
                            <div className="relative w-20 h-20 flex-shrink-0">
                                <Image
                                    src={item.image_url}
                                    alt={item.name}
                                    fill
                                    className="rounded-lg object-cover"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="flex-1">
                                <h3 className="font-semibold text-gray-900 mb-1">
                                    {item.name}
                                </h3>
                                <p className="text-sm text-gray-600 mb-2">
                                    Categoria: {item.category}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-lg font-bold text-purple-600">
                                        {formatPriceFromCents(item.price)}
                                    </span>

                                    {/* Quantity Controls */}
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                        >
                                            <MinusIcon className="w-4 h-4" />
                                        </button>
                                        <span className="w-8 text-center font-medium">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                        >
                                            <PlusIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Remove Button */}
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                            >
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div className="card p-6">
                <div className="space-y-4">
                    {/* CEP */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Calcular frete</label>
                        <div className="flex gap-2">
                            <input
                                value={cep}
                                onChange={e => setCep(e.target.value)}
                                placeholder="Digite seu CEP"
                                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                inputMode="numeric"
                                maxLength={9}
                            />
                            <button
                                onClick={handleCalcShipping}
                                className="btn-secondary px-4"
                                disabled={loadingCep}
                            >
                                {loadingCep ? 'Calculando...' : 'Calcular'}
                            </button>
                        </div>
                        {addressUf && (
                            <p className="text-xs text-gray-500">UF: {addressUf}</p>
                        )}
                        {quotes.length > 0 && (
                            <div className="space-y-2">
                                {quotes.map((q, idx) => (
                                    <label key={q.service} className="flex items-center justify-between border rounded-lg px-3 py-2 cursor-pointer">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                checked={selectedQuoteIdx === idx}
                                                onChange={() => setSelectedQuoteIdx(idx)}
                                            />
                                            <span className="font-medium">{q.service}</span>
                                            <span className="text-xs text-gray-500">{q.estimatedDays}-{q.estimatedDays + 2} dias úteis</span>
                                        </div>
                                        <span className="font-semibold">{q.priceCents === 0 ? 'Grátis' : formatPriceFromCents(q.priceCents)}</span>
                                    </label>
                                ))}
                            </div>
                        )}
                        {(!loadingCep && quotes.length === 0 && cep.replace(/\D/g, '').length === 8) && (
                            <p className="text-sm text-gray-500">Não foi possível calcular frete para este CEP agora. Tente novamente em instantes.</p>
                        )}
                    </div>

                    <div className="flex justify-between text-lg">
                        <span className="font-semibold">Total de itens:</span>
                        <span>{getTotalItems()}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold">
                        <span>Subtotal:</span>
                        <span className="text-purple-600">
                            {formatPriceFromCents(subtotalCents)}
                        </span>
                    </div>
                    {selectedQuote && (
                        <div className="flex justify-between text-lg">
                            <span>Frete ({selectedQuote.service}):</span>
                            <span>{selectedQuote.priceCents === 0 ? 'Grátis' : formatPriceFromCents(selectedQuote.priceCents)}</span>
                        </div>
                    )}
                    <div className="flex justify-between text-2xl font-extrabold">
                        <span>Total:</span>
                        <span className="text-purple-700">{formatPriceFromCents(totalWithShippingCents)}</span>
                    </div>

                    <div className="pt-4 space-y-3">
                        <button
                            className="w-full btn-primary text-lg py-4"
                            onClick={async () => {
                                const { data } = await supabase.auth.getUser();
                                if (!data.user) {
                                    window.location.href = '/login'
                                    return
                                }
                                const resp = await fetch('/api/checkout/session', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        customerEmail: data.user.email,
                                        items: items.map(i => ({ name: i.name, priceCents: i.price, quantity: i.quantity })),
                                        shippingCents: selectedQuote?.priceCents ?? 0,
                                        successUrl: window.location.origin + '/?status=success',
                                        cancelUrl: window.location.origin + '/carrinho?status=cancel',
                                    })
                                })
                                const js = await resp.json()
                                if (js.url) window.location.href = js.url
                            }}
                        >
                            Finalizar Compra
                        </button>
                        <Link
                            href="/produtos"
                            className="w-full btn-secondary text-lg py-4 text-center block"
                        >
                            Continuar Comprando
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
