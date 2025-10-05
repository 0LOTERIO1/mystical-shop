import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { updateOrderStatus } from '@/lib/supabase'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { payment_intent_id, order_id } = body

        if (!payment_intent_id || !order_id) {
            return NextResponse.json(
                { error: 'payment_intent_id e order_id são obrigatórios' },
                { status: 400 }
            )
        }

        // Verificar o status do pagamento no Stripe
        const paymentIntent = await stripe.paymentIntents.retrieve(payment_intent_id)

        if (paymentIntent.status === 'succeeded') {
            // Atualizar status do pedido para 'paid'
            await updateOrderStatus(order_id, 'paid')

            return NextResponse.json({
                success: true,
                status: 'paid',
                message: 'Pagamento confirmado com sucesso'
            })
        } else if (paymentIntent.status === 'requires_payment_method') {
            // Pagamento falhou ou foi cancelado
            await updateOrderStatus(order_id, 'pending')

            return NextResponse.json({
                success: false,
                status: 'failed',
                message: 'Pagamento não foi processado'
            })
        } else {
            // Status intermediário (processing, requires_action, etc.)
            return NextResponse.json({
                success: false,
                status: paymentIntent.status,
                message: 'Pagamento ainda está sendo processado'
            })
        }
    } catch (error) {
        console.error('Erro ao confirmar pagamento:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}
