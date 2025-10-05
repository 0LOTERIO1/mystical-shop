import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Logo e Descrição */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">🔮</span>
                            </div>
                            <span className="text-2xl font-mystical font-bold">
                                Mystical Shop
                            </span>
                        </div>
                        <p className="text-gray-300 mb-6 max-w-md">
                            Sua loja especializada em produtos esotéricos autênticos.
                            Tarô, incensos, cristais e muito mais para sua jornada espiritual.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Instagram</span>
                                📷
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">WhatsApp</span>
                                💬
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Facebook</span>
                                📘
                            </a>
                        </div>
                    </div>

                    {/* Links Rápidos */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/produtos" className="text-gray-300 hover:text-white transition-colors">
                                    Todos os Produtos
                                </Link>
                            </li>
                            <li>
                                <Link href="/produtos?categoria=tarot" className="text-gray-300 hover:text-white transition-colors">
                                    Baralhos de Tarô
                                </Link>
                            </li>
                            <li>
                                <Link href="/produtos?categoria=incense" className="text-gray-300 hover:text-white transition-colors">
                                    Incensos
                                </Link>
                            </li>
                            <li>
                                <Link href="/produtos?categoria=crystals" className="text-gray-300 hover:text-white transition-colors">
                                    Cristais
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Suporte */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Suporte</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/sobre" className="text-gray-300 hover:text-white transition-colors">
                                    Sobre Nós
                                </Link>
                            </li>
                            <li>
                                <Link href="/contato" className="text-gray-300 hover:text-white transition-colors">
                                    Contato
                                </Link>
                            </li>
                            <li>
                                <Link href="/politica-privacidade" className="text-gray-300 hover:text-white transition-colors">
                                    Política de Privacidade
                                </Link>
                            </li>
                            <li>
                                <Link href="/termos-uso" className="text-gray-300 hover:text-white transition-colors">
                                    Termos de Uso
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-gray-400">
                        © 2024 Mystical Shop. Todos os direitos reservados.
                    </p>
                    <p className="text-gray-500 text-sm mt-2">
                        Desenvolvido com 💜 para a comunidade espiritual
                    </p>
                </div>
            </div>
        </footer>
    )
}
