# Alume Terapias Acessíveis — site + aplicativo (v1 estrutural)

Marketplace de terapias integrativas com planos mensais e créditos de sessão
(guias). Sem videochamada dentro do app: o paciente solicita atendimento, a
plataforma gera a guia e debita o crédito, e o atendimento acontece direto
entre paciente e profissional, online ou presencial.

Esta é a **v1 estrutural**: site institucional completo + área logada simulada
(estado local/mock), pronta para plugar Supabase e InfinitePay. Código criado
localmente para depois subir ao GitHub e conectar ao Lovable **sem gastar
créditos do agente do Lovable** (alterações de código via GitHub).

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção (tsc + vite)
npm run preview  # prévia do build
```

Stack: React 19 + Vite + TypeScript + Tailwind CSS 4 + React Router.

## Rotas

Site:

- `/` — Home: apresentação oficial, como funciona, planos, especialidades,
  chamada para profissionais, missão/visão/valores, FAQ e contato WhatsApp.
- `/planos` — planos com preços e regras de créditos/cancelamento.
- `/profissionais` — texto oficial "Faça parte" + regras do credenciamento.
- `/termos` e `/privacidade` — textos-base **marcados como rascunho** para
  revisão jurídica.
- `/entrar` e `/cadastro` — acesso (com botões de demonstração por papel).

App (área logada simulada):

- `/app` — paciente: meu perfil (plano, saldo de créditos, pagamentos,
  vencimento); profissional: guias recebidas e repasses; admin: painel.
- `/app/buscar` — busca de profissionais por especialidade, cidade e
  modalidade; "solicitar atendimento" gera guia e debita crédito.
- `/app/guias` — histórico de guias do paciente (cancelar devolve o crédito).
- `/app/credenciamento` — formulário do profissional (dados, especialidades,
  planos, Pix, documentos placeholder).

## Regras do produto (definidas por Miriam e Laís — não alterar sem confirmar)

- Plano 1: R$ 60/mês = 1 crédito. Plano 2: R$ 120/mês = 2 créditos ou 1
  sessão manual/longa. Plano 3: R$ 240/mês = 4 sessões ou 1 sessão complexa.
- Repasse profissional: mensalidade do plano menos 20% (margem da plataforma).
- Credenciamento profissional: R$ 10/mês, vencimento dia 10, contrato de 1
  ano com renovação automática, cancelamento por e-mail.
- Créditos acumulam, uso dentro do contrato de 1 ano. Falta/cancelamento de
  sessão: avisar o profissional com 24h de antecedência para ter o crédito de
  volta. Cancelamento do plano antes de 12 meses: devolução menos 20%; no
  parcelado, solicitar 15+ dias antes do vencimento.
- Presencial em qualquer cidade do Brasil com profissional credenciado
  (busca por cidade); início em Sorocaba/SP. Laís é a primeira profissional
  cadastrada. Telefone público: (15) 98140-2692, 9h–17h.

Os valores e textos centrais ficam em `src/data/content.ts`. O estado
simulado fica em `src/context/AppContext.tsx`, com a mesma interface que a
versão com backend deve manter.

## Estrutura

```
src/
  data/content.ts          planos, especialidades, profissionais, FAQ, textos
  context/AppContext.tsx   estado mock (auth, créditos, guias, aprovações)
  components/Layout.tsx    header/footer do site e layout do app
  components/ui.tsx        seções, cartão de plano, estilos de formulário
  pages/site/              Home, Planos, Profissionais, Legal (Termos/Privacidade)
  pages/app/               Auth, Paciente, Profissional, Admin
```

## O que falta plugar (pendências)

1. **Supabase** — Auth (paciente/profissional/admin), tabelas (perfis,
   profissionais, planos/assinaturas, créditos, guias, credenciamentos,
   pagamentos/repasses), Storage para documentos do credenciamento, RLS.
2. **InfinitePay** (conta no CNPJ da Laís) — gerar a cobrança mensal de cada
   plano e do credenciamento; liberar créditos no webhook de confirmação
   (não há débito automático recorrente: o app gera a cobrança todo mês).
3. **E-mail oficial** da Alume (a criar) + avisos por e-mail (guia gerada,
   pagamento confirmado, vencimento).
4. **Domínio** `alumeterapias.com.br` (registrar; rechecar disponibilidade) e
   hospedagem/PWA instalável pelo link.
5. **Logo final** (chama e folha, já aprovada) — substituir o placeholder do
   header e o favicon; fotos e vídeos de apresentação da Laís (paciente e
   profissional); bio final dela.
6. Remover os **perfis ilustrativos** de profissionais e os botões de acesso
   de demonstração antes do lançamento.
7. **Revisão jurídica** dos Termos de Uso e da Política de Privacidade
   (LGPD), e busca de anterioridade da marca no INPI.
8. Renomear o Instagram existente para Alume e cadastrar no Google Meu
   Negócio (área de atendimento, telefone (15) 98140-2692, 9h–17h).
