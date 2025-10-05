import { NextRequest, NextResponse } from 'next/server'
import { getProducts, getProductsByCategory } from '@/lib/supabase'

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const categoria = searchParams.get('categoria')

        let products

        if (categoria) {
            products = await getProductsByCategory(categoria)
        } else {
            products = await getProducts()
        }

        return NextResponse.json(products)
    } catch (error) {
        console.error('Erro ao buscar produtos:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}
