// Dados centrais da Alume Terapias.
// Valores e regras definidos por Miriam e Laís em dez/2026 — não alterar
// sem confirmação. Textos institucionais: documento oficial da Laís.

export const CONTATO = {
  telefoneExibicao: '(15) 98140-2692',
  whatsapp: '5515981402692',
  horario: 'Segunda a sexta, das 9h às 17h',
  cidadeBase: 'Sorocaba/SP',
  // E-mail oficial ainda será criado (pendência).
  emailOficial: null as string | null,
}

export interface Plano {
  id: number
  nome: string
  preco: number
  creditos: number
  resumo: string
  detalhes: string[]
  destaque?: boolean
}

export const PLANOS: Plano[] = [
  {
    id: 1,
    nome: 'Plano 1',
    preco: 60,
    creditos: 1,
    resumo: '1 crédito por mês',
    detalhes: ['1 sessão online ou presencial por mês'],
  },
  {
    id: 2,
    nome: 'Plano 2',
    preco: 120,
    creditos: 2,
    resumo: '2 créditos por mês',
    detalhes: [
      '2 sessões online ou presenciais por mês',
      'ou 1 sessão de terapia manual ou mais longa (conforme o que o terapeuta aceita atender)',
    ],
    destaque: true,
  },
  {
    id: 3,
    nome: 'Plano 3',
    preco: 240,
    creditos: 4,
    resumo: '4 créditos por mês',
    detalhes: [
      '4 sessões online ou presenciais por mês',
      'ou 1 sessão de terapia mais complexa, como neuroterapia com hipnose e regressão',
    ],
  },
]

/** Margem da plataforma sobre a mensalidade; o restante é repasse. */
export const MARGEM_PLATAFORMA = 0.2

/** Valor de repasse por crédito usado, conforme o plano do paciente. */
export function repassePorCredito(plano: Plano): number {
  return (plano.preco * (1 - MARGEM_PLATAFORMA)) / plano.creditos
}

export const CREDENCIAMENTO = {
  mensalidade: 10,
  vencimentoDia: 10,
  contratoAnos: 1,
  regras: [
    'Mensalidade de credenciamento de R$ 10,00, com vencimento todo dia 10.',
    'Contrato de 1 ano, com renovação automática.',
    'Cancelamento do credenciamento solicitado por e-mail.',
    'O profissional escolhe suas especialidades e em quais planos quer aparecer.',
    'Repasse: mensalidade do plano do paciente menos 20% (margem da plataforma).',
  ],
}

export const REGRAS_CREDITOS = {
  acumulam:
    'Os créditos não utilizados acumulam para os meses seguintes e podem ser usados durante todo o contrato de 1 ano.',
  falta:
    'Para ter o crédito de volta em caso de falta ou cancelamento da sessão, avise o profissional com pelo menos 24 horas de antecedência. A remarcação fica a critério do profissional, ou avise a Alume por e-mail.',
  cancelamentoPlano:
    'No cancelamento do plano antes dos 12 meses de vigência, os valores pagos (à vista ou no cartão de crédito) são devolvidos com desconto de 20%. No pagamento parcelado, o cancelamento deve ser solicitado com pelo menos 15 dias de antecedência do vencimento.',
}

export const ESPECIALIDADES: string[] = [
  'Terapia holística',
  'Psicanálise',
  'Neuroterapia',
  'Hipnoterapia',
  'Reiki',
  'Cromoterapia',
  'Aromaterapia',
  'Meditação / mindfulness',
  'ThetaHealing',
  'Radiestesia / mesas radiônicas',
  'Constelação familiar',
  'Regressão / vidas passadas',
  'Terapia de florais',
  'Ayurveda',
  'Apometria',
  'Barras de Access',
  'Terapia cognitivo-comportamental',
  'Quiropraxia',
  'Liberação miofascial',
  'Massoterapia',
  'Tântrica',
  'Acupuntura',
]

export interface Profissional {
  id: string
  nome: string
  registro: string
  cidade: string
  uf: string
  especialidades: string[]
  planos: number[]
  atendeOnline: boolean
  atendePresencial: boolean
  bio: string
  foto?: string
  /** true = perfil fictício só para demonstrar a busca; remover no lançamento. */
  ilustrativo?: boolean
}

// Laís é a primeira profissional cadastrada (Sorocaba). Bio e foto finais
// ainda serão confirmadas com ela. Os demais perfis são ilustrativos.
export const PROFISSIONAIS_INICIAIS: Profissional[] = [
  {
    id: 'lais-andriewiski',
    nome: 'Isabel Lais Andriewiski',
    registro: 'ALUME-0001',
    cidade: 'Sorocaba',
    uf: 'SP',
    especialidades: [
      'Psicanálise',
      'Neuroterapia',
      'Hipnoterapia',
      'Barras de Access',
      'Regressão / vidas passadas',
      'Radiestesia / mesas radiônicas',
    ],
    planos: [1, 2, 3],
    atendeOnline: true,
    atendePresencial: true,
    bio: 'Fundadora da Alume e primeira profissional credenciada da rede. Atendimento online e presencial em Sorocaba/SP.',
    foto: '/images/lais.png',
  },
  {
    id: 'exemplo-1',
    nome: 'Marina S. (perfil ilustrativo)',
    registro: 'ALUME-EX01',
    cidade: 'Campinas',
    uf: 'SP',
    especialidades: ['Reiki', 'Cromoterapia', 'Terapia de florais'],
    planos: [1, 2],
    atendeOnline: true,
    atendePresencial: true,
    bio: 'Perfil de exemplo para demonstrar a busca por especialidade e cidade.',
    ilustrativo: true,
  },
  {
    id: 'exemplo-2',
    nome: 'Carlos E. (perfil ilustrativo)',
    registro: 'ALUME-EX02',
    cidade: 'São Paulo',
    uf: 'SP',
    especialidades: ['Massoterapia', 'Quiropraxia', 'Liberação miofascial'],
    planos: [2, 3],
    atendeOnline: false,
    atendePresencial: true,
    bio: 'Perfil de exemplo para demonstrar a busca por especialidade e cidade.',
    ilustrativo: true,
  },
  {
    id: 'exemplo-3',
    nome: 'Ana P. (perfil ilustrativo)',
    registro: 'ALUME-EX03',
    cidade: 'Curitiba',
    uf: 'PR',
    especialidades: ['Constelação familiar', 'ThetaHealing', 'Meditação / mindfulness'],
    planos: [1, 2, 3],
    atendeOnline: true,
    atendePresencial: false,
    bio: 'Perfil de exemplo para demonstrar a busca por especialidade e cidade.',
    ilustrativo: true,
  },
]

export const MISSAO =
  'Democratizar o acesso à saúde emocional e às terapias integrativas, conectando pessoas a profissionais qualificados e difundindo conhecimento de forma clara, acolhedora e possível.'

export const VISAO =
  'Ser referência em cuidado emocional acessível e integrativo, iluminando caminhos para uma sociedade mais consciente, equilibrada e livre de tabus sobre saúde mental e terapias.'

export const VALORES: { titulo: string; texto: string }[] = [
  {
    titulo: 'Acessibilidade',
    texto:
      'Cuidar de si mesmo é um direito, não um privilégio. Trabalhamos para reduzir barreiras financeiras, práticas e de informação.',
  },
  {
    titulo: 'Acolhimento sem julgamentos',
    texto:
      'Oferecemos um espaço seguro, empático e respeitoso para cada história, momento e ritmo individual.',
  },
  {
    titulo: 'Diversidade terapêutica',
    texto:
      'Valorizamos múltiplas abordagens — da psicanálise e neuroterapia às práticas integrativas e energéticas — para que cada pessoa encontre o caminho que faz mais sentido para si.',
  },
  {
    titulo: 'Conhecimento que transforma',
    texto:
      'Acreditamos na educação emocional e na informação clara para quebrar tabus e aproximar o público do universo terapêutico.',
  },
  {
    titulo: 'Ética e qualificação',
    texto:
      'Prezamos pela seriedade, responsabilidade e respeito no vínculo entre pacientes e profissionais credenciados.',
  },
  {
    titulo: 'Autocuidado contínuo',
    texto:
      'Incentivamos o olhar atento para si como um hábito de prevenção, equilíbrio e construção de bem-estar no cotidiano.',
  },
]

export const FAQ: { pergunta: string; resposta: string }[] = [
  {
    pergunta: 'Como funciona a Alume?',
    resposta:
      'Você assina um plano mensal e recebe créditos de sessão. Ao escolher um profissional e solicitar atendimento, a plataforma gera uma guia e debita o crédito. O atendimento acontece direto entre você e o profissional, online ou presencial — sem videochamada dentro da plataforma.',
  },
  {
    pergunta: 'O crédito que eu não usar no mês acumula?',
    resposta: REGRAS_CREDITOS.acumulam,
  },
  {
    pergunta: 'E se eu faltar ou precisar cancelar uma sessão?',
    resposta: REGRAS_CREDITOS.falta,
  },
  {
    pergunta: 'Como cancelo meu plano?',
    resposta: REGRAS_CREDITOS.cancelamentoPlano,
  },
  {
    pergunta: 'O atendimento presencial é em quais cidades?',
    resposta:
      'Em qualquer cidade do Brasil onde houver profissional credenciado — você busca o profissional pela sua cidade. Estamos começando por Sorocaba/SP, e a rede cresce conforme novos profissionais se credenciam.',
  },
  {
    pergunta: 'Como pago meu plano?',
    resposta:
      'Todo mês a plataforma gera a cobrança do plano e você paga por Pix ou cartão. Com o pagamento confirmado, os créditos do mês são liberados. Sem pagamento, os créditos não entram.',
  },
  {
    pergunta: 'Sou terapeuta. Como faço parte da rede?',
    resposta:
      'Pelo credenciamento de profissionais: mensalidade de R$ 10,00 (vencimento dia 10), contrato de 1 ano com renovação automática e cancelamento por e-mail. Você escolhe suas especialidades e em quais planos quer aparecer.',
  },
]

export function formatarReais(valor: number): string {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
