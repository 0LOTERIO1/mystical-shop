'use client'

import { useState } from 'react'

interface QuantitySelectorProps {
    initialQuantity?: number
    min?: number
    max?: number
    onQuantityChange: (quantity: number) => void
}

export default function QuantitySelector({
    initialQuantity = 1,
    min = 1,
    max = 99,
    onQuantityChange
}: QuantitySelectorProps) {
    const [quantity, setQuantity] = useState(initialQuantity)

    const handleDecrease = () => {
        if (quantity > min) {
            const newQuantity = quantity - 1
            setQuantity(newQuantity)
            onQuantityChange(newQuantity)
        }
    }

    const handleIncrease = () => {
        if (quantity < max) {
            const newQuantity = quantity + 1
            setQuantity(newQuantity)
            onQuantityChange(newQuantity)
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value) || min
        const clampedValue = Math.min(Math.max(value, min), max)
        setQuantity(clampedValue)
        onQuantityChange(clampedValue)
    }

    return (
        <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-700">Quantidade:</label>
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                    onClick={handleDecrease}
                    disabled={quantity <= min}
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    -
                </button>
                <input
                    type="number"
                    value={quantity}
                    onChange={handleInputChange}
                    min={min}
                    max={max}
                    className="w-16 px-3 py-2 text-center border-0 focus:ring-0 focus:outline-none"
                />
                <button
                    onClick={handleIncrease}
                    disabled={quantity >= max}
                    className="px-3 py-2 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    +
                </button>
            </div>
        </div>
    )
}
