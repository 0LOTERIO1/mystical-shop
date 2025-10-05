import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { getProducts, getProductsByCategory } from '@/lib/supabase'
import { placeholderImages } from '@/lib/placeholder-images'
import Link from 'next/link'

// Dados mockados para demonstração
const allProducts = [
    {
        id: '1',
        name: 'Baralho Rider-Waite Original',
        description: 'O baralho de tarô mais popular e confiável do mundo. Perfeito para iniciantes e profissionais.',
        price: 8990,
        image_url: placeholderImages.tarot,
        category: 'tarot' as const,
        stock: 15,
        created_at: new Date().toISOString()
    },
    {
        id: '2',
        name: 'Incenso de Sândalo Premium',
        description: 'Incenso artesanal de sândalo com propriedades relaxantes e purificadoras.',
        price: 2490,
        image_url: placeholderImages.incense,
        category: 'incense' as const,
        stock: 25,
        created_at: new Date().toISOString()
    },
    {
        id: '3',
        name: 'Cristal Quartzo Rosa',
        description: 'Cristal natural de quartzo rosa para amor e cura emocional.',
        price: 4590,
        image_url: placeholderImages.tarot,
        category: 'crystals' as const,
        stock: 8,
        created_at: new Date().toISOString()
    },
    {
        id: '4',
        name: 'Baralho Thoth - Crowley',
        description: 'Baralho místico criado por Aleister Crowley e Lady Frieda Harris.',
        price: 12990,
        image_url: placeholderImages.tarot,
        category: 'tarot' as const,
        stock: 5,
        created_at: new Date().toISOString()
    },
    {
        id: '5',
        name: 'Incenso de Lavanda',
        description: 'Incenso suave de lavanda para relaxamento e meditação.',
        price: 1890,
        image_url: placeholderImages.incense,
        category: 'incense' as const,
        stock: 30,
        created_at: new Date().toISOString()
    },
    {
        id: '6',
        name: 'Cristal Ametista',
        description: 'Cristal de ametista para proteção espiritual e intuição.',
        price: 3290,
        image_url: placeholderImages.tarot,
        category: 'crystals' as const,
        stock: 12,
        created_at: new Date().toISOString()
    },
    {
        id: '7',
        name: 'Baralho Osho Zen',
        description: 'Baralho de tarô zen para meditação e crescimento espiritual.',
        price: 7990,
        image_url: placeholderImages.tarot,
        category: 'tarot' as const,
        stock: 7,
        created_at: new Date().toISOString()
    },
    {
        id: '8',
        name: 'Incenso de Mirra',
        description: 'Incenso sagrado de mirra usado em rituais ancestrais.',
        price: 3590,
        image_url: placeholderImages.incense,
        category: 'incense' as const,
        stock: 18,
        created_at: new Date().toISOString()
    }
]

interface ProdutosPageProps {
    searchParams: { categoria?: string }
}

export default async function ProdutosPage({ searchParams }: ProdutosPageProps) {
    const categoria = searchParams.categoria

    // Filtrar produtos por categoria se especificada
    const produtos = categoria
        ? allProducts.filter(p => p.category === categoria)
        : allProducts

    const getCategoryTitle = (categoria?: string) => {
        switch (categoria) {
            case 'tarot':
                return 'Baralhos de Tarô'
            case 'incense':
                return 'Incensos'
            case 'crystals':
                return 'Cristais'
            default:
                return 'Todos os Produtos'
        }
    }

    const getCategoryDescription = (categoria?: string) => {
        switch (categoria) {
            case 'tarot':
                return 'Descubra nossa coleção de baralhos de tarô autênticos e raros'
            case 'incense':
                return 'Incensos artesanais e sagrados para purificação e ritual'
            case 'crystals':
                return 'Cristais naturais com propriedades energéticas únicas'
            default:
                return 'Explore nossa variedade completa de produtos esotéricos'
        }
    }

    return (
        <div className="min-h-screen">
            <Header />

            <main className="pt-20">
                {/* Header da página */}
                <div className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-mystical font-bold mb-4">
                            {getCategoryTitle(categoria)}
                        </h1>
                        <p className="text-xl text-purple-100 max-w-2xl mx-auto">
                            {getCategoryDescription(categoria)}
                        </p>
                    </div>
                </div>

                {/* Filtros */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link
                                href="/produtos"
                                className={`px-4 py-2 rounded-full font-medium transition-colors ${!categoria
                                    ? 'bg-purple-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                Todos
                            </Link>
                            <Link
                                href="/produtos?categoria=tarot"
                                className={`px-4 py-2 rounded-full font-medium transition-colors ${categoria === 'tarot'
                                    ? 'bg-purple-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                🃏 Tarô
                            </Link>
                            <Link
                                href="/produtos?categoria=incense"
                                className={`px-4 py-2 rounded-full font-medium transition-colors ${categoria === 'incense'
                                    ? 'bg-purple-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                🕯️ Incensos
                            </Link>
                            <Link
                                href="/produtos?categoria=crystals"
                                className={`px-4 py-2 rounded-full font-medium transition-colors ${categoria === 'crystals'
                                    ? 'bg-purple-600 text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                💎 Cristais
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Produtos */}
                <section className="py-12 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {produtos.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {produtos.map((produto) => (
                                    <ProductCard key={produto.id} product={produto} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">🔍</div>
                                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                                    Nenhum produto encontrado
                                </h3>
                                <p className="text-gray-600 mb-6">
                                    Não encontramos produtos nesta categoria no momento.
                                </p>
                                <Link href="/produtos" className="btn-primary">
                                    Ver Todos os Produtos
                                </Link>
                            </div>
                        )}
                    </div>
                </section>

                {/* Newsletter */}
                <section className="py-16 bg-purple-600 text-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-mystical font-bold mb-4">
                            Fique por Dentro das Novidades
                        </h2>
                        <p className="text-xl text-purple-100 mb-8">
                            Receba em primeira mão informações sobre novos produtos e ofertas especiais
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Seu e-mail"
                                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
                            />
                            <button className="bg-white text-purple-600 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors">
                                Inscrever-se
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
