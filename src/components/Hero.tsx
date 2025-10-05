import Link from 'next/link'

export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600"></div>
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-20 left-20 text-6xl opacity-20">🔮</div>
                    <div className="absolute top-40 right-32 text-4xl opacity-20">✨</div>
                    <div className="absolute bottom-32 left-32 text-5xl opacity-20">🕯️</div>
                    <div className="absolute bottom-20 right-20 text-3xl opacity-20">💎</div>
                </div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center">
                    <h1 className="text-4xl md:text-6xl font-mystical font-bold text-gray-900 mb-6">
                        Descubra o{' '}
                        <span className="text-mystical">
                            Poder dos
                        </span>
                        <br />
                        Produtos Esotéricos
                    </h1>

                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Encontre baralhos de tarô autênticos, incensos sagrados, cristais energéticos
                        e muito mais. Sua jornada espiritual começa aqui.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/produtos" className="btn-primary text-lg">
                            Explorar Produtos
                        </Link>
                        <Link href="/sobre" className="btn-secondary text-lg">
                            Conheça Nossa História
                        </Link>
                    </div>

                    {/* Stats */}
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-mystical-600 mb-2">500+</div>
                            <div className="text-gray-600">Produtos Autênticos</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-mystical-600 mb-2">1000+</div>
                            <div className="text-gray-600">Clientes Satisfeitos</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-mystical-600 mb-2">5⭐</div>
                            <div className="text-gray-600">Avaliação Média</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
