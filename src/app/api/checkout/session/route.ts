import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripeSecret = process.env.STRIPE_SECRET_KEY
const stripe = stripeSecret ? new Stripe(stripeSecret, { apiVersion: '2023-10-16' }) : null

export async function POST(req: Request) {
    if (!stripe) return NextResponse.json({ error: 'Stripe não configurado' }, { status: 500 })
    try {
        const { items, successUrl, cancelUrl, customerEmail, shippingCents = 0 } = await req.json()

        const line_items = (items as Array<{ name: string; priceCents: number; quantity: number }>).map((it) => ({
            price_data: {
                currency: 'brl',
                product_data: { name: it.name },
                unit_amount: it.priceCents,
            },
            quantity: it.quantity,
        }))

        if (shippingCents > 0) {
            line_items.push({
                price_data: {
                    currency: 'brl',
                    product_data: { name: 'Frete' },
                    unit_amount: shippingCents,
                },
                quantity: 1,
            })
        }

        const payment_method_types: Stripe.Checkout.SessionCreateParams.PaymentMethodType[] = ['card', 'boleto']

        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types,
            payment_method_options: {
                boleto: { expires_after_days: 3 },
            },
            shipping_address_collection: { allowed_countries: ['BR'] },
            phone_number_collection: { enabled: true },
            customer_email: customerEmail,
            line_items,
            metadata: {
                cart: JSON.stringify(items ?? []),
                shippingCents: String(shippingCents || 0),
            },
            success_url: successUrl,
            cancel_url: cancelUrl,
        })

        return NextResponse.json({ id: session.id, url: session.url })
    } catch (e: any) {
        return NextResponse.json({ error: e.message ?? 'Erro ao criar sessão' }, { status: 500 })
    }
}


