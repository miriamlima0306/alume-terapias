import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { inputCls, labelCls } from '../../components/ui'
import { useApp, type Papel } from '../../context/AppContext'

// Autenticação simulada da v1. TODO(Supabase): trocar por Supabase Auth
// (e-mail/senha) mantendo os papéis paciente/profissional/admin.

function Moldura({
  titulo,
  subtitulo,
  children,
}: {
  titulo: string
  subtitulo: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl border border-alume-100 bg-white p-8 shadow-sm">
        <h1 className="text-center font-display text-2xl font-bold text-alume-900">
          {titulo}
        </h1>
        <p className="mt-2 text-center text-sm text-slate-500">{subtitulo}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  )
}

export function Entrar() {
  const { entrar } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  function acessar(papel: Papel, nome: string, emailAcesso: string) {
    entrar({ nome, email: emailAcesso, papel })
    navigate('/app')
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    const nome = email.split('@')[0] || 'Paciente'
    acessar('paciente', nome.charAt(0).toUpperCase() + nome.slice(1), email)
  }

  return (
    <Moldura titulo="Entrar na Alume" subtitulo="Acesse seu plano, créditos e guias.">
      <form onSubmit={enviar} className="space-y-4">
        <div>
          <label htmlFor="email" className={labelCls}>
            E-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="voce@email.com"
          />
        </div>
        <div>
          <label htmlFor="senha" className={labelCls}>
            Senha
          </label>
          <input
            id="senha"
            type="password"
            required
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className={inputCls}
            placeholder="Sua senha"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-alume-700 py-2.5 font-semibold text-white transition hover:bg-alume-800"
        >
          Entrar
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-5">
        <p className="text-center text-xs font-medium tracking-wide text-slate-400 uppercase">
          Acesso de demonstração (v1 estrutural)
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => acessar('paciente', 'Paciente Exemplo', 'paciente@exemplo.local')}
            className="rounded-full border border-alume-200 px-2 py-2 text-sm font-medium text-alume-800 hover:bg-alume-50"
          >
            Paciente
          </button>
          <button
            type="button"
            onClick={() =>
              acessar('profissional', 'Isabel Lais Andriewiski', 'profissional@exemplo.local')
            }
            className="rounded-full border border-alume-200 px-2 py-2 text-sm font-medium text-alume-800 hover:bg-alume-50"
          >
            Profissional
          </button>
          <button
            type="button"
            onClick={() => acessar('admin', 'Laís (admin)', 'admin@exemplo.local')}
            className="rounded-full border border-alume-200 px-2 py-2 text-sm font-medium text-alume-800 hover:bg-alume-50"
          >
            Admin
          </button>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-500">
        Ainda não tem conta?{' '}
        <Link to="/cadastro" className="font-semibold text-alume-700 hover:underline">
          Criar conta
        </Link>
      </p>
    </Moldura>
  )
}

export function Cadastro() {
  const { entrar } = useApp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [papel, setPapel] = useState<'paciente' | 'profissional'>(
    params.get('papel') === 'profissional' ? 'profissional' : 'paciente',
  )
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  function enviar(e: FormEvent) {
    e.preventDefault()
    entrar({ nome, email, papel })
    navigate(papel === 'profissional' ? '/app/credenciamento' : '/app')
  }

  return (
    <Moldura
      titulo="Criar conta"
      subtitulo="Comece seu cuidado — ou faça parte da rede de profissionais."
    >
      <div className="mb-5 grid grid-cols-2 gap-2" role="tablist" aria-label="Tipo de conta">
        {(
          [
            { valor: 'paciente', rotulo: 'Sou paciente' },
            { valor: 'profissional', rotulo: 'Sou profissional' },
          ] as const
        ).map((opcao) => (
          <button
            key={opcao.valor}
            type="button"
            role="tab"
            aria-selected={papel === opcao.valor}
            onClick={() => setPapel(opcao.valor)}
            className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
              papel === opcao.valor
                ? 'bg-alume-700 text-white'
                : 'border border-alume-200 text-alume-800 hover:bg-alume-50'
            }`}
          >
            {opcao.rotulo}
          </button>
        ))}
      </div>

      <form onSubmit={enviar} className="space-y-4">
        <div>
          <label htmlFor="nome" className={labelCls}>
            Nome completo
          </label>
          <input
            id="nome"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={inputCls}
            placeholder="Seu nome"
          />
        </div>
        <div>
          <label htmlFor="email-cadastro" className={labelCls}>
            E-mail
          </label>
          <input
            id="email-cadastro"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder="voce@email.com"
          />
        </div>
        <div>
          <label htmlFor="senha-cadastro" className={labelCls}>
            Senha
          </label>
          <input
            id="senha-cadastro"
            type="password"
            required
            minLength={6}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className={inputCls}
            placeholder="Mínimo de 6 caracteres"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-sol-500 py-2.5 font-semibold text-white transition hover:bg-sol-600"
        >
          {papel === 'profissional' ? 'Continuar para o credenciamento' : 'Criar minha conta'}
        </button>
        <p className="text-center text-xs text-slate-400">
          Ao criar a conta, você concorda com os{' '}
          <Link to="/termos" className="underline">
            Termos de Uso
          </Link>{' '}
          e a{' '}
          <Link to="/privacidade" className="underline">
            Política de Privacidade
          </Link>
          .
        </p>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Já tem conta?{' '}
        <Link to="/entrar" className="font-semibold text-alume-700 hover:underline">
          Entrar
        </Link>
      </p>
    </Moldura>
  )
}
