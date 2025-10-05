import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para o banco de dados
export interface Product {
    id: string
    name: string
    description: string
    price: number
    image_url: string
    category: 'tarot' | 'incense' | 'crystals' | 'other'
    stock: number
    created_at: string
}

export interface Order {
    id: string
    customer_email: string
    customer_name: string
    customer_phone: string
    shipping_address: {
        street: string
        city: string
        state: string
        zipCode: string
        neighborhood: string
    }
    items: Array<{
        product_id: string
        quantity: number
        price: number
    }>
    total_amount: number
    status: 'pending' | 'paid' | 'shipped' | 'delivered'
    stripe_payment_intent_id?: string
    created_at: string
}

// Funções para produtos
export async function getProducts() {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) throw error
    return data as Product[]
}

export async function getProductById(id: string) {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

    if (error) throw error
    return data as Product
}

export async function getProductsByCategory(category: string) {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('category', category)
        .order('created_at', { ascending: false })

    if (error) throw error
    return data as Product[]
}

// Funções para pedidos
export async function createOrder(order: Omit<Order, 'id' | 'created_at'>) {
    const { data, error } = await supabase
        .from('orders')
        .insert([order])
        .select()
        .single()

    if (error) throw error
    return data as Order
}

export async function updateOrderStatus(id: string, status: Order['status']) {
    const { data, error } = await supabase
        .from('orders')
        .update({ status })
        .eq('id', id)
        .select()
        .single()

    if (error) throw error
    return data as Order
}
