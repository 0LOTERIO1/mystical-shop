import { NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createOrder } from '@/lib/supabase'

export const runtime = 'nodejs'

export async function POST(req: Request) {
    const stripeSecret = process.env.STRIPE_SECRET_KEY
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    if (!stripeSecret || !webhookSecret) return NextResponse.json({ error: 'Stripe não configurado' }, { status: 500 })

    const stripe = new Stripe(stripeSecret, { apiVersion: '2023-10-16' })

    const rawBody = await req.text()
    const sig = (req.headers as any).get('stripe-signature') as string

    let event: Stripe.Event
    try {
        event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret)
    } catch (err: any) {
        return NextResponse.json({ error: `Webhook signature verification failed: ${err.message}` }, { status: 400 })
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session
        // Busca sessão expandida para ter itens e endereço
        const full = await stripe.checkout.sessions.retrieve(session.id, {
            expand: ['line_items', 'payment_intent']
        })
        const email = full.customer_details?.email || full.customer_email || ''
        const phone = full.customer_details?.phone || ''
        const addr = full.shipping_details?.address
        const items = (full.line_items?.data || []).map((li: any) => ({
            product_id: li.price?.product || '',
            quantity: li.quantity || 1,
            price: li.amount_subtotal || li.amount_total || 0,
        }))
        const totalAmount = full.amount_total || 0

        try {
            await createOrder({
                customer_email: email,
                customer_name: full.customer_details?.name || email,
                customer_phone: phone,
                shipping_address: {
                    street: addr?.line1 || '',
                    city: addr?.city || '',
                    state: addr?.state || '',
                    zipCode: addr?.postal_code || '',
                    neighborhood: addr?.line2 || '',
                },
                items,
                total_amount: totalAmount,
                status: 'paid',
                stripe_payment_intent_id: (full.payment_intent as any)?.id || '',
            })
        } catch (e) {
            // log silencioso
        }
    }

    return NextResponse.json({ received: true })
}
