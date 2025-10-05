import { NextRequest, NextResponse } from 'next/server'
import { createOrder, Order } from '@/lib/supabase'
import { createPaymentIntent } from '@/lib/stripe'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { customer, items, shipping_address } = body

        // Validar dados obrigatórios
        if (!customer || !items || !shipping_address) {
            return NextResponse.json(
                { error: 'Dados obrigatórios não fornecidos' },
                { status: 400 }
            )
        }

        // Calcular total do pedido
        const total_amount = items.reduce((sum: number, item: any) => {
            return sum + (item.price * item.quantity)
        }, 0)

        // Criar o pedido no banco de dados
        const orderData: Omit<Order, 'id' | 'created_at'> = {
            customer_email: customer.email,
            customer_name: customer.name,
            customer_phone: customer.phone,
            shipping_address,
            items,
            total_amount,
            status: 'pending'
        }

        const order = await createOrder(orderData)

        // Criar Payment Intent no Stripe
        const paymentIntent = await createPaymentIntent(
            total_amount,
            { order_id: order.id }
        )

        // Atualizar o pedido com o payment_intent_id
        // (você pode implementar uma função updateOrder no supabase.ts)

        return NextResponse.json({
            order,
            payment_intent: {
                id: paymentIntent.id,
                client_secret: paymentIntent.client_secret
            }
        })
    } catch (error) {
        console.error('Erro ao criar pedido:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const email = searchParams.get('email')

        if (!email) {
            return NextResponse.json(
                { error: 'Email é obrigatório' },
                { status: 400 }
            )
        }

        // Implementar busca de pedidos por email
        // const orders = await getOrdersByEmail(email)

        return NextResponse.json([])
    } catch (error) {
        console.error('Erro ao buscar pedidos:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}
