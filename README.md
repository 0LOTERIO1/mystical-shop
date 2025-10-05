# Mystical Shop (Next.js + Tailwind + Supabase + Stripe)

Loja virtual de produtos esotéricos com carrinho, cálculo de frete por CEP, autenticação de usuários e checkout de pagamento (Cartão/Boleto) via Stripe. Projeto construído em Next.js 14, com Tailwind CSS v4, API routes e Supabase para dados/autenticação.

Autor: Pedro Loterio dos Santos (FIAP)
- LinkedIn: https://www.linkedin.com/in/pedroloterio
- Instagram: https://www.instagram.com/_loterio_

## Sumário
- [Stack](#stack)
- [Funcionalidades](#funcionalidades)
- [Arquitetura e Pastas](#arquitetura-e-pastas)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Execução em Desenvolvimento](#execução-em-desenvolvimento)
- [Pagamentos (Stripe)](#pagamentos-stripe)
- [Frete por CEP (Correios)](#frete-por-cep-correios)
- [Autenticação (Supabase)](#autenticação-supabase)
- [Fluxo do Pedido](#fluxo-do-pedido)
- [Deploy](#deploy)
- [Solução de Problemas](#solução-de-problemas)

## Stack
- Next.js 14 (App Router)
- React 18, TypeScript
- Tailwind CSS v4
- Supabase (Auth + Banco Postgres)
- Stripe (Checkout: cartão e boleto; pronto para PIX)
- ViaCEP + Correios (CalcPrecoPrazo) para cotação de frete

## Funcionalidades
- Catálogo e vitrines (mock inicial; pronto para ler do Supabase)
- Carrinho com persistência em `localStorage`
- Cálculo de frete por CEP com integração aos Correios (fallback por região)
- Autenticação de usuários (Supabase: e‑mail/senha)
- Checkout Stripe (Cartão e Boleto) com inclusão do frete no total
- Webhook Stripe para confirmação do pagamento e criação do pedido no Supabase

## Arquitetura e Pastas
```
src/
  app/
    api/
      checkout/session/route.ts   # Criação da sessão do Stripe Checkout
      webhook/stripe/route.ts     # Webhook de confirmação do pagamento
      shipping/quote/route.ts     # Cotação real de frete (Correios)
    login/page.tsx                # Tela de login/registro (Supabase)
    layout.tsx, page.tsx          # Shell e Home
  components/
    AuthButton.tsx                # Entrar/Sair no header
    CartContent.tsx               # Carrinho + CEP + resumo + checkout
    ...
  context/CartContext.tsx         # Estado global do carrinho
  lib/
    supabase.ts                   # Cliente Supabase
    stripe.ts                     # Util Stripe (formatador de preços)
    shipping.ts                   # Funções de frete (ViaCEP + tabela fallback)
```

## Configuração do Ambiente
Crie o arquivo `.env.local` na raiz com:
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SEU_ANON_KEY
```

Dependências:
```
npm install
```

## Execução em Desenvolvimento
1) Rodar o projeto
```
npm run dev
```
2) (Opcional, mas recomendado) Ouvir webhooks da Stripe com a CLI:
```
stripe login
stripe listen --forward-to http://localhost:3000/api/webhook/stripe
```
Copie o `whsec_...` mostrado e atualize `STRIPE_WEBHOOK_SECRET` no `.env.local`.

## Pagamentos (Stripe)
- Arquivo: `src/app/api/checkout/session/route.ts`
- A sessão do Checkout recebe as linhas dos itens do carrinho, adiciona a linha "Frete" (quando houver), habilita método de pagamento Cartão e Boleto, e coleta endereço/telefone no Checkout.
- Após o pagamento, o usuário é redirecionado para `/?status=success`.

Ativar métodos no painel Stripe: Settings → Payments → Payment methods → habilite Card e Boleto (e Pix quando disponível).

## Frete por CEP (Correios)
- Endpoint: `src/app/api/shipping/quote/route.ts` usa o serviço oficial dos Correios (CalcPrecoPrazo) a partir do CEP de origem (configurado no código) e CEP de destino informado pelo usuário.
- Fallback: `src/lib/shipping.ts` calcula frete por região quando a API dos Correios falha.

## Autenticação (Supabase)
- Cliente: `src/lib/supabase.ts` (usa as variáveis públicas `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
- Tela de login/registro: `src/app/login/page.tsx`.
- Header mostra `Entrar`/`Sair` via `AuthButton.tsx`.
- O botão "Finalizar Compra" exige usuário autenticado.

## Fluxo do Pedido
1) Usuário logado adiciona itens ao carrinho, informa CEP e escolhe o frete.
2) Clica em "Finalizar Compra" → cria uma sessão Checkout na rota `/api/checkout/session` com:
   - Itens do carrinho
   - Linha adicional "Frete"
   - Coleta de endereço/telefone no Checkout
3) Stripe redireciona para página segura de pagamento.
4) Ao concluir, a Stripe dispara `checkout.session.completed` → webhook `/api/webhook/stripe`:
   - Busca a sessão expandida (itens, endereço, payment_intent)
   - Grava o pedido no Supabase (`orders`): cliente, endereço, itens, total e status `paid`.

Tabela `orders` esperada (simplificada):
```
id | customer_email | customer_name | customer_phone | shipping_address(json) | items(json[]) | total_amount | status | stripe_payment_intent_id | created_at
```

## Deploy
- Configure as mesmas variáveis de ambiente do `.env.local` na plataforma de deploy (Vercel/Render/etc.).
- No painel da Stripe, crie um endpoint de webhook apontando para `https://SEU-DOMINIO/api/webhook/stripe` e copie o `Signing secret` para `STRIPE_WEBHOOK_SECRET` de produção.

## Solução de Problemas
- "supabaseUrl is required": verifique `NEXT_PUBLIC_SUPABASE_URL` e reinicie o servidor.
- Erro 500 em `/api/checkout/session`: confira as chaves da Stripe, habilite os métodos no painel e veja a aba Network → Response para a mensagem detalhada.
- Frete caro/estranho: revise `ORIGIN_ZIP` e as dimensões/pesos em `shipping/quote` e `lib/shipping.ts`. Um fail‑safe evita valores absurdos.
- Tailwind não carrega: confirme `src/app/global.css` com `@import "tailwindcss";` e o caminho em `layout.tsx`.

---

Projeto acadêmico mantido por Pedro Loterio dos Santos (FIAP). Sugestões e PRs são bem-vindos!

# Mystical Shop - Loja de Produtos Esotéricos

Uma loja online moderna e segura para produtos esotéricos, incluindo baralhos de tarô, incensos e cristais.

## 🚀 Características

- **Design Responsivo**: Interface moderna e adaptável para todos os dispositivos
- **Pagamentos Seguros**: Integração com Stripe para PIX, cartão de crédito/débito
- **Banco de Dados**: Supabase para gerenciamento de produtos e pedidos
- **SEO Otimizado**: Meta tags e estrutura otimizada para buscadores
- **Performance**: Next.js 14 com App Router para máxima velocidade

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Banco de Dados**: Supabase (PostgreSQL)
- **Pagamentos**: Stripe
- **Hospedagem**: Vercel (recomendado)

## 📦 Instalação

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd loja-esoterica
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp env.example .env.local
```

Edite o arquivo `.env.local` com suas credenciais:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=sua_chave_publica_do_stripe
STRIPE_SECRET_KEY=sua_chave_secreta_do_stripe
STRIPE_WEBHOOK_SECRET=sua_chave_webhook_do_stripe
```

4. **Execute o projeto**
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🗄️ Configuração do Banco de Dados (Supabase)

Execute os seguintes comandos SQL no editor SQL do Supabase:

### Tabela de Produtos
```sql
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price INTEGER NOT NULL, -- Preço em centavos
  image_url TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('tarot', 'incense', 'crystals', 'other')),
  stock INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Tabela de Pedidos
```sql
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_email TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  items JSONB NOT NULL,
  total_amount INTEGER NOT NULL, -- Valor total em centavos
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'delivered')),
  stripe_payment_intent_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Inserir dados de exemplo
```sql
INSERT INTO products (name, description, price, image_url, category, stock) VALUES
('Baralho Rider-Waite Original', 'O baralho de tarô mais popular e confiável do mundo.', 8990, 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop', 'tarot', 15),
('Incenso de Sândalo Premium', 'Incenso artesanal de sândalo com propriedades relaxantes.', 2490, 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop', 'incense', 25),
('Cristal Quartzo Rosa', 'Cristal natural de quartzo rosa para amor e cura emocional.', 4590, 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop', 'crystals', 8);
```

## 💳 Configuração do Stripe

1. **Crie uma conta no Stripe**: [stripe.com](https://stripe.com)

2. **Configure os métodos de pagamento**:
   - Acesse o dashboard do Stripe
   - Vá em "Settings" > "Payment methods"
   - Ative PIX, cartão de crédito/débito

3. **Configure o Webhook**:
   - Vá em "Developers" > "Webhooks"
   - Adicione endpoint: `https://seu-dominio.com/api/webhook/stripe`
   - Selecione os eventos: `payment_intent.succeeded`, `payment_intent.payment_failed`

## 🚀 Deploy

### Deploy na Vercel (Recomendado)

1. **Conecte seu repositório GitHub à Vercel**

2. **Configure as variáveis de ambiente na Vercel**:
   - Vá em "Settings" > "Environment Variables"
   - Adicione todas as variáveis do arquivo `.env.local`

3. **Deploy automático**:
   - A cada push no repositório, o deploy é feito automaticamente

### Deploy Manual

```bash
npm run build
npm start
```

## 📱 Funcionalidades

### Para Clientes
- ✅ Navegação por categorias (Tarô, Incensos, Cristais)
- ✅ Busca e filtros de produtos
- ✅ Página detalhada de cada produto
- ✅ Carrinho de compras
- ✅ Checkout com dados pessoais e endereço
- ✅ Pagamento via PIX, cartão de crédito/débito
- ✅ Confirmação de pedido por email
- ✅ Rastreamento de pedidos

### Para Administradores
- ✅ Dashboard de pedidos (implementar)
- ✅ Gerenciamento de produtos (implementar)
- ✅ Relatórios de vendas (implementar)
- ✅ Controle de estoque (implementar)

## 🔧 Personalização

### Cores e Tema
Edite o arquivo `tailwind.config.js` para personalizar as cores:

```javascript
colors: {
  mystical: {
    50: '#faf5ff',
    100: '#f3e8ff',
    500: '#8b5cf6', // Cor principal
    600: '#7c3aed',
    700: '#6d28d9',
    900: '#4c1d95',
  }
}
```

### Logo e Branding
- Substitua o emoji 🔮 no `Header.tsx` por sua logo
- Atualize o nome "Mystical Shop" nos componentes
- Modifique as imagens dos produtos no banco de dados

## 🆘 Suporte

Para dúvidas ou problemas:

1. **Verifique os logs** no console do navegador
2. **Confirme as variáveis de ambiente** estão corretas
3. **Teste a conexão** com Supabase e Stripe
4. **Consulte a documentação** do Next.js, Supabase e Stripe

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abrir um Pull Request

---

**Desenvolvido com 💜 para a comunidade espiritual**
