import { NextResponse } from 'next/server'

// CEP de origem informado pelo usuário
const ORIGIN_ZIP = '08030310'

type RequestBody = {
    cepDestino: string
    totalItems?: number
    totalWeightKg?: number
}

function buildPackage(body: RequestBody) {
    const items = Math.max(1, body.totalItems ?? 1)
    // Peso médio mais conservador por baralho: ~0.20 kg
    const weightKg = body.totalWeightKg ?? Math.max(0.2, items * 0.2)
    // Dimensões mínimas Correios: 16x11x2 (cm). Para baralho, pacote pequeno.
    const comprimento = 16
    const largura = 12
    const altura = Math.max(2, Math.min(10, Math.ceil(items * 2)))
    const diametro = 0
    const formato = 1 // 1 = caixa/pacote
    return { weightKg, comprimento, largura, altura, diametro, formato }
}

function toCents(valorPtBr: string): number {
    // e.g. "23,50" -> 2350
    const clean = valorPtBr.replace(/\./g, '').replace(',', '.')
    const num = parseFloat(clean)
    return Math.round(num * 100)
}

function extractTag(xml: string, tag: string): string[] {
    const re = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'g')
    const out: string[] = []
    let m: RegExpExecArray | null
    while ((m = re.exec(xml)) !== null) out.push(m[1])
    return out
}

async function callCorreios(cepDestino: string, pkg: ReturnType<typeof buildPackage>, serviceCode: string) {
    const params = new URLSearchParams({
        nCdEmpresa: '',
        sDsSenha: '',
        sCepOrigem: ORIGIN_ZIP,
        sCepDestino: cepDestino,
        nVlPeso: pkg.weightKg.toFixed(2),
        nCdFormato: String(pkg.formato),
        nVlComprimento: String(pkg.comprimento),
        nVlAltura: String(pkg.altura),
        nVlLargura: String(pkg.largura),
        nVlDiametro: String(pkg.diametro),
        sCdMaoPropria: 'N',
        nVlValorDeclarado: '0',
        sCdAvisoRecebimento: 'N',
        nCdServico: serviceCode,
        StrRetorno: 'xml',
    })

    const url = `https://ws.correios.com.br/calculador/CalcPrecoPrazo.asmx/CalcPrecoPrazo?${params.toString()}`
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 6000)
    let xml = ''
    try {
        const res = await fetch(url, { cache: 'no-store', signal: controller.signal })
        xml = await res.text()
    } finally {
        clearTimeout(timeout)
    }
    const error = extractTag(xml, 'MsgErro')[0]
    if (error && error.trim() !== '') throw new Error(error)
    const valor = extractTag(xml, 'Valor')[0]
    // Fail-safe: se o valor vier muito alto por parâmetro mal interpretado, ignora
    const cents = toCents(valor)
    if (!isFinite(cents) || cents > 50000) { // > R$500
        throw new Error('Cotação inválida dos Correios')
    }
    const prazo = extractTag(xml, 'PrazoEntrega')[0]
    return { priceCents: cents, estimatedDays: parseInt(prazo || '0', 10) || 0 }
}

export async function POST(req: Request) {
    try {
        const body = (await req.json()) as RequestBody
        const cepDestino = (body.cepDestino || '').replace(/\D/g, '')
        if (cepDestino.length !== 8) return NextResponse.json({ error: 'CEP inválido' }, { status: 400 })
        const pkg = buildPackage(body)

        // Códigos de serviço (sem contrato): PAC 04510, SEDEX 04014
        const [pac, sedex] = await Promise.all([
            callCorreios(cepDestino, pkg, '04510').catch((e) => null),
            callCorreios(cepDestino, pkg, '04014').catch((e) => null),
        ])

        const quotes = [
            pac && { service: 'PAC', ...pac },
            sedex && { service: 'SEDEX', ...sedex },
        ].filter(Boolean)

        return NextResponse.json({ quotes })
    } catch (e: any) {
        return NextResponse.json({ error: e.message ?? 'Erro ao cotar frete' }, { status: 200 })
    }
}


