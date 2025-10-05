import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { HeartIcon, SparklesIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

export default function SobrePage() {
    return (
        <>
            <Header />

            <div className="min-h-screen bg-gray-50">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Sobre a Mystical Shop
                        </h1>
                        <p className="text-xl text-purple-100 max-w-2xl mx-auto">
                            Sua loja especializada em produtos esotéricos, tarô e incensos de qualidade
                        </p>
                    </div>
                </div>

                {/* Nossa História */}
                <div className="py-16">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="bg-white rounded-lg shadow-lg p-8">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                                Nossa História
                            </h2>
                            <div className="prose prose-lg mx-auto text-gray-600">
                                <p className="mb-6">
                                    A Mystical Shop nasceu da paixão por produtos esotéricos autênticos e de qualidade.
                                    Fundada em 2024, nossa missão é oferecer aos nossos clientes uma experiência única
                                    no mundo místico e espiritual.
                                </p>
                                <p className="mb-6">
                                    Trabalhamos apenas com fornecedores confiáveis e produtos originais, garantindo
                                    que cada item em nossa loja seja genuíno e de alta qualidade. Acreditamos que
                                    o caminho espiritual deve ser acessível a todos, sem comprometer a autenticidade.
                                </p>
                                <p>
                                    Nossa equipe é formada por especialistas em esoterismo e espiritualidade, sempre
                                    prontos para orientar nossos clientes na escolha dos produtos mais adequados
                                    para sua jornada pessoal.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Nossos Valores */}
                <div className="py-16 bg-white">
                    <div className="max-w-6xl mx-auto px-4">
                        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
                            Nossos Valores
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <HeartIcon className="h-8 w-8 text-purple-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    Autenticidade
                                </h3>
                                <p className="text-gray-600">
                                    Todos os nossos produtos são originais e verificados.
                                    Não vendemos réplicas ou produtos de qualidade duvidosa.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <SparklesIcon className="h-8 w-8 text-pink-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    Qualidade
                                </h3>
                                <p className="text-gray-600">
                                    Selecionamos cuidadosamente cada produto, garantindo
                                    materiais de alta qualidade e durabilidade.
                                </p>
                            </div>

                            <div className="text-center">
                                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                                    <ShieldCheckIcon className="h-8 w-8 text-green-600" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    Confiança
                                </h3>
                                <p className="text-gray-600">
                                    Transparência total em nossos processos e suporte
                                    especializado para sua jornada espiritual.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Missão */}
                <div className="py-16 bg-gray-100">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Nossa Missão
                        </h2>
                        <p className="text-xl text-gray-600 leading-relaxed">
                            Facilitar o acesso a produtos esotéricos autênticos e de qualidade,
                            proporcionando uma experiência de compra segura e confiável para todos
                            que buscam desenvolver sua espiritualidade e conexão com o universo místico.
                        </p>
                    </div>
                </div>

                {/* Contato */}
                <div className="py-16">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Entre em Contato
                        </h2>
                        <p className="text-lg text-gray-600 mb-8">
                            Tem dúvidas sobre nossos produtos? Precisa de orientação especializada?
                            Nossa equipe está aqui para ajudar!
                        </p>
                        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
                            <p className="text-gray-700 mb-2">
                                <strong>Email:</strong> contato@mysticalshop.com.br
                            </p>
                            <p className="text-gray-700 mb-2">
                                <strong>WhatsApp:</strong> (11) 99999-9999
                            </p>
                            <p className="text-gray-700">
                                <strong>Horário:</strong> Segunda a Sexta, 9h às 18h
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    )
}
