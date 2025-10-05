import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductDetail from '@/components/ProductDetail'
import { getProductById } from '@/lib/supabase'
import { placeholderImages } from '@/lib/placeholder-images'

interface ProdutoPageProps {
    params: { id: string }
}

// Dados mockados para demonstração
const mockProduct = {
    id: '1',
    name: 'Baralho Rider-Waite Original',
    description: 'O baralho de tarô mais popular e confiável do mundo. Criado por Arthur Edward Waite e ilustrado por Pamela Colman Smith em 1910, este baralho revolucionou a arte do tarô com suas imagens simbólicas e detalhadas. Perfeito para iniciantes que estão começando sua jornada no mundo do tarô, mas também é amplamente utilizado por profissionais experientes.',
    price: 8990,
    image_url: placeholderImages.tarotLarge,
    category: 'tarot' as const,
    stock: 15,
    created_at: new Date().toISOString(),
    longDescription: `
    O Baralho Rider-Waite é considerado o baralho de tarô mais influente do século XX. 
    Cada carta foi cuidadosamente desenhada para transmitir significados profundos através 
    de símbolos universais e imagens arquetípicas.
    
    Características especiais:
    • 78 cartas com ilustrações coloridas
    • Papel de alta qualidade
    • Guia básico de interpretação incluído
    • Embalagem elegante e durável
    • Tamanho padrão para leitura confortável
    
    Este baralho é ideal para:
    • Iniciantes no tarô
    • Profissionais que buscam precisão
    • Colecionadores
    • Estudiosos do ocultismo
  `,
    features: [
        '78 cartas completas',
        'Ilustrações coloridas originais',
        'Guia de interpretação incluído',
        'Papel de alta qualidade',
        'Embalagem elegante'
    ]
}

export default function ProdutoPage({ params }: ProdutoPageProps) {
    // Simular busca de produto por ID
    const produto = mockProduct

    return (
        <div className="min-h-screen">
            <Header />

            <main className="pt-20">
                <ProductDetail product={produto} />
            </main>

            <Footer />
        </div>
    )
}