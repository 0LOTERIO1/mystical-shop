export type ShippingQuote = {
    service: string
    priceCents: number
    estimatedDays: number
}

const UF_TO_REGION: Record<string, 'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul'> = {
    AC: 'Norte', AL: 'Nordeste', AP: 'Norte', AM: 'Norte', BA: 'Nordeste', CE: 'Nordeste', DF: 'Centro-Oeste',
    ES: 'Sudeste', GO: 'Centro-Oeste', MA: 'Nordeste', MT: 'Centro-Oeste', MS: 'Centro-Oeste', MG: 'Sudeste', PA: 'Norte',
    PB: 'Nordeste', PR: 'Sul', PE: 'Nordeste', PI: 'Nordeste', RJ: 'Sudeste', RN: 'Nordeste', RS: 'Sul', RO: 'Norte',
    RR: 'Norte', SC: 'Sul', SP: 'Sudeste', SE: 'Nordeste', TO: 'Norte'
}

// Tabela simplificada de frete por região (apenas exemplo)
const REGION_BASE_CENTS: Record<'Norte' | 'Nordeste' | 'Centro-Oeste' | 'Sudeste' | 'Sul', number> = {
    'Sudeste': 1990,
    'Sul': 2490,
    'Centro-Oeste': 2990,
    'Nordeste': 3490,
    'Norte': 3990,
}

export async function fetchAddressByCep(cep: string): Promise<{ uf: string; localidade: string } | null> {
    const onlyDigits = cep.replace(/\D/g, '')
    if (onlyDigits.length !== 8) return null
    const res = await fetch(`https://viacep.com.br/ws/${onlyDigits}/json/`)
    if (!res.ok) return null
    const data = await res.json()
    if (data.erro) return null
    return { uf: data.uf, localidade: data.localidade }
}

export function quoteShipping(uf: string, cartTotalCents: number): ShippingQuote[] {
    const region = UF_TO_REGION[uf]
    if (!region) return []
    const base = REGION_BASE_CENTS[region]

    // Serviços exemplo: Econômico e Expresso
    const economic: ShippingQuote = {
        service: 'Econômico',
        priceCents: base,
        estimatedDays: region === 'Sudeste' ? 3 : region === 'Sul' ? 4 : 6,
    }

    const express: ShippingQuote = {
        service: 'Expresso',
        priceCents: Math.round(base * 1.6),
        estimatedDays: Math.max(1, economic.estimatedDays - 2),
    }

    // Frete grátis acima de R$300 no Sudeste (exemplo de regra)
    if (region === 'Sudeste' && cartTotalCents >= 30000) {
        economic.priceCents = 0
    }

    return [economic, express]
}


