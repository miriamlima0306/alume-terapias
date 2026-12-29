import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { CONTATO } from '../data/content'
import { useApp } from '../context/AppContext'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      {/* Placeholder da logo aprovada (chama e folha) — substituir pelo
          arquivo final quando for enviado. */}
      <span
        aria-hidden
        className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-alume-600 to-alume-800 text-lg text-sol-300"
      >
        ✦
      </span>
      <span className="leading-tight">
        <span className="block font-display text-xl font-bold text-alume-900">
          Alume
        </span>
        <span className="block text-[11px] tracking-wide text-alume-700 uppercase">
          Terapias Acessíveis
        </span>
      </span>
    </Link>
  )
}

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3 py-1.5 text-sm font-medium transition ${
    isActive
      ? 'bg-alume-700 text-white'
      : 'text-alume-900 hover:bg-alume-100'
  }`

export function SiteLayout() {
  const { usuario, sair } = useApp()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-alume-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Logo />
          <nav className="flex flex-wrap items-center gap-1">
            <NavLink to="/" end className={linkCls}>
              Início
            </NavLink>
            <NavLink to="/planos" className={linkCls}>
              Planos
            </NavLink>
            <NavLink to="/profissionais" className={linkCls}>
              Para profissionais
            </NavLink>
            {usuario ? (
              <>
                <NavLink to="/app" className={linkCls}>
                  Meu espaço
                </NavLink>
                <button
                  type="button"
                  onClick={() => {
                    sair()
                    navigate('/')
                  }}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <NavLink to="/entrar" className={linkCls}>
                  Entrar
                </NavLink>
                <Link
                  to="/cadastro"
                  className="rounded-full bg-sol-500 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sol-600"
                >
                  Começar agora
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-alume-100 bg-alume-950 text-alume-100">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold text-white">Alume</p>
            <p className="mt-2 text-sm text-alume-200">
              Autocuidado ao alcance de todos. Conhecimento que transforma.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-white">Contato</p>
            <p className="mt-2">
              WhatsApp:{' '}
              <a
                className="underline decoration-sol-400 underline-offset-2"
                href={`https://wa.me/${CONTATO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                {CONTATO.telefoneExibicao}
              </a>
            </p>
            <p>{CONTATO.horario}</p>
            <p>Atendimento presencial a partir de {CONTATO.cidadeBase}, em todo o Brasil onde houver profissional credenciado.</p>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-white">Institucional</p>
            <ul className="mt-2 space-y-1">
              <li>
                <Link className="hover:underline" to="/profissionais">
                  Faça parte da rede
                </Link>
              </li>
              <li>
                <Link className="hover:underline" to="/termos">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link className="hover:underline" to="/privacidade">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="border-t border-alume-900 px-4 py-4 text-center text-xs text-alume-300">
          © {new Date().getFullYear()} Alume Terapias Acessíveis
        </p>
      </footer>
    </div>
  )
}

export function AppLayout() {
  const { usuario, sair, saldoCreditos } = useApp()
  const navigate = useNavigate()

  if (!usuario) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-alume-900">
          Entre para continuar
        </h1>
        <p className="mt-2 text-slate-600">
          Esta área é para pacientes, profissionais e administração da Alume.
        </p>
        <Link
          to="/entrar"
          className="mt-6 inline-block rounded-full bg-alume-700 px-6 py-2.5 font-semibold text-white hover:bg-alume-800"
        >
          Entrar
        </Link>
      </div>
    )
  }

  const itens =
    usuario.papel === 'paciente'
      ? [
          { to: '/app', label: 'Meu perfil', end: true },
          { to: '/app/buscar', label: 'Buscar profissionais', end: false },
          { to: '/app/guias', label: 'Minhas guias', end: false },
        ]
      : usuario.papel === 'profissional'
        ? [
            { to: '/app', label: 'Minhas guias recebidas', end: true },
            { to: '/app/credenciamento', label: 'Meu credenciamento', end: false },
          ]
        : [{ to: '/app', label: 'Administração', end: true }]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">
            {usuario.papel === 'admin'
              ? 'Administração Alume'
              : usuario.papel === 'profissional'
                ? 'Área do profissional'
                : 'Área do paciente'}
          </p>
          <h1 className="font-display text-2xl font-bold text-alume-900">
            Olá, {usuario.nome.split(' ')[0]}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {usuario.papel === 'paciente' && (
            <span className="rounded-full bg-sol-100 px-4 py-1.5 text-sm font-semibold text-sol-700">
              {saldoCreditos} crédito{saldoCreditos === 1 ? '' : 's'}
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              sair()
              navigate('/')
            }}
            className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-white"
          >
            Sair
          </button>
        </div>
      </div>

      <nav className="mt-6 flex flex-wrap gap-2 border-b border-alume-100 pb-3">
        {itens.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={linkCls}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="py-6">
        <Outlet />
      </div>
    </div>
  )
}
