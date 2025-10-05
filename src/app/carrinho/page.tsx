import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CartContent from '@/components/CartContent'

export default function CarrinhoPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <main className="pt-20">
                <div className="container py-8">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <CartContent />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}