import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import ProductCard from '@/components/ProductCard'
import { getProducts } from '@/lib/supabase'
import { placeholderImages } from '@/lib/placeholder-images'
import Link from 'next/link'

// Dados mockados para demonstração (serão substituídos pelos dados do Supabase)
const featuredProducts = [
    {
        id: '1',
        name: 'Baralho Rider-Waite Original',
        description: 'O baralho de tarô mais popular e confiável do mundo. Perfeito para iniciantes e profissionais.',
        price: 8990, // R$ 89,90 em centavos
        image_url: placeholderImages.tarot,
        category: 'tarot' as const,
        stock: 15,
        created_at: new Date().toISOString()
    },
    {
        id: '2',
        name: 'Incenso de Sândalo Premium',
        description: 'Incenso artesanal de sândalo com propriedades relaxantes e purificadoras.',
        price: 2490, // R$ 24,90 em centavos
        image_url: placeholderImages.incense,
        category: 'incense' as const,
        stock: 25,
        created_at: new Date().toISOString()
    },
    {
        id: '3',
        name: 'Cristal Quartzo Rosa',
        description: 'Cristal natural de quartzo rosa para amor e cura emocional.',
        price: 4590, // R$ 45,90 em centavos
        image_url: placeholderImages.tarot,
        category: 'crystals' as const,
        stock: 8,
        created_at: new Date().toISOString()
    },
    {
        id: '4',
        name: 'Baralho Thoth - Crowley',
        description: 'Baralho místico criado por Aleister Crowley e Lady Frieda Harris.',
        price: 12990, // R$ 129,90 em centavos
        image_url: placeholderImages.tarot,
        category: 'tarot' as const,
        stock: 5,
        created_at: new Date().toISOString()
    }
]

export default async function Home() {
    return (
        <div className="min-h-screen">
            <Header />

            <main>
                <Hero />

                {/* Featured Products */}
                <section className="py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-mystical font-bold text-gray-900 mb-4">
                                Produtos em Destaque
                            </h2>
                            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                                Descubra nossa seleção especial de produtos esotéricos autênticos e de qualidade
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <Link href="/produtos" className="btn-primary text-lg">
                                Ver Todos os Produtos
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Categories */}
                <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-mystical font-bold text-gray-900 mb-4">
                                Nossas Categorias
                            </h2>
                            <p className="text-lg text-gray-600">
                                Explore nossa variedade de produtos místicos e esotéricos
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Tarô */}
                            <Link href="/produtos?categoria=tarot" className="group">
                                <div className="card text-center hover:shadow-2xl transition-all duration-300">
                                    <div className="text-6xl mb-4">🃏</div>
                                    <h3 className="text-2xl font-mystical font-bold text-gray-900 mb-3">
                                        Baralhos de Tarô
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Baralhos autênticos e raros para sua prática divinatória
                                    </p>
                                    <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold group-hover:bg-purple-200 transition-colors">
                                        Explorar Tarô
                                    </span>
                                </div>
                            </Link>

                            {/* Incensos */}
                            <Link href="/produtos?categoria=incense" className="group">
                                <div className="card text-center hover:shadow-2xl transition-all duration-300">
                                    <div className="text-6xl mb-4">🕯️</div>
                                    <h3 className="text-2xl font-mystical font-bold text-gray-900 mb-3">
                                        Incensos
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Incensos artesanais e sagrados para purificação e ritual
                                    </p>
                                    <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold group-hover:bg-purple-200 transition-colors">
                                        Explorar Incensos
                                    </span>
                                </div>
                            </Link>

                            {/* Cristais */}
                            <Link href="/produtos?categoria=crystals" className="group">
                                <div className="card text-center hover:shadow-2xl transition-all duration-300">
                                    <div className="text-6xl mb-4">💎</div>
                                    <h3 className="text-2xl font-mystical font-bold text-gray-900 mb-3">
                                        Cristais
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Cristais naturais com propriedades energéticas únicas
                                    </p>
                                    <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold group-hover:bg-purple-200 transition-colors">
                                        Explorar Cristais
                                    </span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-mystical font-bold text-gray-900 mb-4">
                                Por que Escolher a Mystical Shop?
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">✅</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    Produtos Autênticos
                                </h3>
                                <p className="text-gray-600">
                                    Todos os nossos produtos são verificados e autênticos
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">🚚</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    Entrega Rápida
                                </h3>
                                <p className="text-gray-600">
                                    Enviamos para todo o Brasil com segurança
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">💬</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    Suporte Especializado
                                </h3>
                                <p className="text-gray-600">
                                    Atendimento especializado em produtos esotéricos
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">🔒</span>
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                    Compra Segura
                                </h3>
                                <p className="text-gray-600">
                                    Pagamentos seguros e dados protegidos
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
