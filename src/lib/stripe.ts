import { loadStripe } from '@stripe/stripe-js'
import Stripe from 'stripe'

// Inicialização condicional do Stripe para evitar erros em desenvolvimento
export const stripe = process.env.STRIPE_SECRET_KEY
    ? new Stripe(process.env.STRIPE_SECRET_KEY, {
        apiVersion: '2023-10-16',
    })
    : null

export const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
    : Promise.resolve(null)

export const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(amount / 100)
}

export const formatPriceFromCents = (amount: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(amount / 100)
}

// Função para criar um Payment Intent
export async function createPaymentIntent(amount: number, metadata: any) {
    if (!stripe) {
        throw new Error('Stripe não configurado. Verifique as variáveis de ambiente.')
    }

    const paymentIntent = await stripe.paymentIntents.create({
        amount: amount,
        currency: 'brl',
        metadata,
        automatic_payment_methods: {
            enabled: true,
        },
    })

    return paymentIntent
}

// Função para confirmar um Payment Intent
export async function confirmPaymentIntent(paymentIntentId: string) {
    if (!stripe) {
        throw new Error('Stripe não configurado. Verifique as variáveis de ambiente.')
    }

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)
    return paymentIntent
}
