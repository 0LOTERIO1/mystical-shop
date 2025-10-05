"use client"
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AuthButton() {
    const [email, setEmail] = useState<string | null>(null)

    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => {
            setEmail(data.user?.email ?? null)
        })
        const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
            setEmail(session?.user?.email ?? null)
        })
        return () => { sub.subscription.unsubscribe() }
    }, [])

    if (!email) {
        return (
            <Link href="/login" className="p-2 text-gray-700 hover:text-purple-600 transition-colors">Entrar</Link>
        )
    }

    return (
        <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 hidden sm:inline">{email}</span>
            <button
                onClick={async () => { await supabase.auth.signOut(); window.location.reload() }}
                className="p-2 text-gray-700 hover:text-purple-600 transition-colors"
            >Sair</button>
        </div>
    )
}
