import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  PLANOS,
  PROFISSIONAIS_INICIAIS,
  repassePorCredito,
  type Plano,
  type Profissional,
} from '../data/content'

// Estado simulado (mock) da v1 estrutural.
// TODO(Supabase): substituir por auth + tabelas (perfis, planos, guias,
// credenciamentos) mantendo esta mesma interface para as telas.
// TODO(InfinitePay): gerar cobrança mensal e liberar créditos no webhook
// de confirmação de pagamento.

export type Papel = 'paciente' | 'profissional' | 'admin'

export interface Usuario {
  nome: string
  email: string
  papel: Papel
}

export interface Pagamento {
  id: string
  descricao: string
  valor: number
  data: string
  status: 'pago' | 'pendente'
}

export type StatusGuia = 'aguardando_agendamento' | 'agendada' | 'realizada' | 'cancelada'

export interface Guia {
  id: string
  numero: string
  paciente: string
  profissionalId: string
  profissionalNome: string
  planoId: number
  modalidade: 'online' | 'presencial'
  tipoSessao: string
  creditosUsados: number
  /** Valor que o profissional recebe por esta guia (mensalidade - 20%). */
  repasse: number
  status: StatusGuia
  criadaEm: string
}

export interface SolicitacaoCredenciamento {
  id: string
  nome: string
  email: string
  cidade: string
  uf: string
  especialidades: string[]
  planos: number[]
  chavePix: string
  status: 'pendente' | 'aprovada' | 'recusada'
  criadaEm: string
}

interface AppState {
  usuario: Usuario | null
  planoAtual: Plano | null
  saldoCreditos: number
  proximoVencimento: string | null
  pagamentos: Pagamento[]
  guias: Guia[]
  profissionais: Profissional[]
  solicitacoes: SolicitacaoCredenciamento[]
  entrar: (usuario: Usuario) => void
  sair: () => void
  assinarPlano: (plano: Plano) => void
  solicitarAtendimento: (args: {
    profissional: Profissional
    modalidade: 'online' | 'presencial'
    tipoSessao: string
    creditos: number
  }) => Guia | null
  cancelarGuia: (guiaId: string) => void
  enviarCredenciamento: (
    dados: Omit<SolicitacaoCredenciamento, 'id' | 'status' | 'criadaEm'>,
  ) => void
  decidirCredenciamento: (id: string, aprovar: boolean) => void
}

const AppContext = createContext<AppState | null>(null)

let sequencia = 1000
function novoId(prefixo: string): string {
  sequencia += 1
  return `${prefixo}-${sequencia}`
}

function hoje(): string {
  return new Date().toLocaleDateString('pt-BR')
}

function daquiUmMes(): string {
  const d = new Date()
  d.setMonth(d.getMonth() + 1)
  return d.toLocaleDateString('pt-BR')
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [planoAtual, setPlanoAtual] = useState<Plano | null>(null)
  const [saldoCreditos, setSaldoCreditos] = useState(0)
  const [proximoVencimento, setProximoVencimento] = useState<string | null>(null)
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([])
  const [guias, setGuias] = useState<Guia[]>([])
  const [profissionais, setProfissionais] = useState<Profissional[]>(
    PROFISSIONAIS_INICIAIS,
  )
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoCredenciamento[]>([
    {
      id: 'cred-exemplo',
      nome: 'Terapeuta Exemplo (ilustrativo)',
      email: 'exemplo@alume.local',
      cidade: 'Sorocaba',
      uf: 'SP',
      especialidades: ['Reiki', 'Aromaterapia'],
      planos: [1, 2],
      chavePix: 'exemplo@alume.local',
      status: 'pendente',
      criadaEm: hoje(),
    },
  ])

  const entrar = useCallback((u: Usuario) => setUsuario(u), [])
  const sair = useCallback(() => setUsuario(null), [])

  const assinarPlano = useCallback((plano: Plano) => {
    setPlanoAtual(plano)
    setSaldoCreditos((s) => s + plano.creditos)
    setProximoVencimento(daquiUmMes())
    setPagamentos((p) => [
      {
        id: novoId('pag'),
        descricao: `Mensalidade ${plano.nome} (simulação — InfinitePay pendente)`,
        valor: plano.preco,
        data: hoje(),
        status: 'pago',
      },
      ...p,
    ])
  }, [])

  const solicitarAtendimento = useCallback<AppState['solicitarAtendimento']>(
    ({ profissional, modalidade, tipoSessao, creditos }) => {
      if (!usuario || !planoAtual || saldoCreditos < creditos) return null
      const guia: Guia = {
        id: novoId('guia'),
        numero: `GUIA-${String(sequencia).padStart(6, '0')}`,
        paciente: usuario.nome,
        profissionalId: profissional.id,
        profissionalNome: profissional.nome,
        planoId: planoAtual.id,
        modalidade,
        tipoSessao,
        creditosUsados: creditos,
        repasse: repassePorCredito(planoAtual) * creditos,
        status: 'aguardando_agendamento',
        criadaEm: hoje(),
      }
      setSaldoCreditos((s) => s - creditos)
      setGuias((g) => [guia, ...g])
      return guia
    },
    [usuario, planoAtual, saldoCreditos],
  )

  const cancelarGuia = useCallback((guiaId: string) => {
    setGuias((gs) =>
      gs.map((g) => {
        if (g.id !== guiaId || g.status === 'cancelada') return g
        // Crédito volta ao saldo (regra das 24h é validada no atendimento).
        setSaldoCreditos((s) => s + g.creditosUsados)
        return { ...g, status: 'cancelada' as StatusGuia }
      }),
    )
  }, [])

  const enviarCredenciamento = useCallback<AppState['enviarCredenciamento']>(
    (dados) => {
      setSolicitacoes((s) => [
        { ...dados, id: novoId('cred'), status: 'pendente', criadaEm: hoje() },
        ...s,
      ])
    },
    [],
  )

  const decidirCredenciamento = useCallback((id: string, aprovar: boolean) => {
    setSolicitacoes((ss) =>
      ss.map((s) => {
        if (s.id !== id) return s
        if (aprovar) {
          setProfissionais((ps) => [
            ...ps,
            {
              id: novoId('prof'),
              nome: s.nome,
              registro: `ALUME-${String(ps.length + 1).padStart(4, '0')}`,
              cidade: s.cidade,
              uf: s.uf,
              especialidades: s.especialidades,
              planos: s.planos,
              atendeOnline: true,
              atendePresencial: true,
              bio: 'Profissional credenciado da rede Alume.',
            },
          ])
        }
        return { ...s, status: aprovar ? ('aprovada' as const) : ('recusada' as const) }
      }),
    )
  }, [])

  const value = useMemo<AppState>(
    () => ({
      usuario,
      planoAtual,
      saldoCreditos,
      proximoVencimento,
      pagamentos,
      guias,
      profissionais,
      solicitacoes,
      entrar,
      sair,
      assinarPlano,
      solicitarAtendimento,
      cancelarGuia,
      enviarCredenciamento,
      decidirCredenciamento,
    }),
    [
      usuario,
      planoAtual,
      saldoCreditos,
      proximoVencimento,
      pagamentos,
      guias,
      profissionais,
      solicitacoes,
      entrar,
      sair,
      assinarPlano,
      solicitarAtendimento,
      cancelarGuia,
      enviarCredenciamento,
      decidirCredenciamento,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp precisa estar dentro de <AppProvider>')
  return ctx
}

export function planoPorId(id: number): Plano {
  return PLANOS.find((p) => p.id === id) ?? PLANOS[0]
}
