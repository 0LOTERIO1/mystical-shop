"use client"
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState<string | null>(null)

    async function handleSignIn(e: React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        setMessage(null)
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        setLoading(false)
        if (error) {
            setMessage(error.message)
        } else {
            window.location.href = '/'
        }
    }

    async function handleSignUp(e: React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        setMessage(null)
        const { error } = await supabase.auth.signUp({ email, password })
        setLoading(false)
        if (error) setMessage(error.message)
        else setMessage('Conta criada! Verifique seu e-mail para confirmar.')
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-md bg-white rounded-lg shadow p-6 space-y-4">
                <h1 className="text-2xl font-bold text-center">Entrar</h1>
                <form className="space-y-3" onSubmit={handleSignIn}>
                    <input className="w-full border rounded-lg px-3 py-2" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                    <input className="w-full border rounded-lg px-3 py-2" type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} required />
                    <button className="w-full btn-primary py-3" disabled={loading}>{loading ? 'Carregando...' : 'Entrar'}</button>
                </form>
                <button className="w-full btn-secondary py-3" onClick={handleSignUp} disabled={loading}>Criar conta</button>
                {message && <p className="text-center text-sm text-red-600">{message}</p>}
                <div className="text-center text-sm text-gray-600">Voltar para <Link className="text-purple-600" href="/">Início</Link></div>
            </div>
        </div>
    )
}


