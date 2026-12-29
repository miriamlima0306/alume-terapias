import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PLANOS, formatarReais, type Plano } from '../data/content'

export function Secao({
  titulo,
  subtitulo,
  children,
  id,
}: {
  titulo: string
  subtitulo?: string
  children: ReactNode
  id?: string
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-center font-display text-3xl font-bold text-alume-900">
        {titulo}
      </h2>
      {subtitulo && (
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          {subtitulo}
        </p>
      )}
      <div className="mt-10">{children}</div>
    </section>
  )
}

export function CartaoPlano({
  plano,
  acao,
}: {
  plano: Plano
  acao?: ReactNode
}) {
  return (
    <article
      className={`flex flex-col rounded-3xl border bg-white p-6 shadow-sm ${
        plano.destaque
          ? 'border-sol-400 ring-2 ring-sol-300'
          : 'border-alume-100'
      }`}
    >
      {plano.destaque && (
        <span className="mb-3 w-fit rounded-full bg-sol-100 px-3 py-1 text-xs font-semibold text-sol-700">
          Mais escolhido
        </span>
      )}
      <h3 className="font-display text-xl font-bold text-alume-900">
        {plano.nome}
      </h3>
      <p className="mt-2">
        <span className="text-3xl font-bold text-alume-800">
          {formatarReais(plano.preco)}
        </span>
        <span className="text-slate-500">/mês</span>
      </p>
      <p className="mt-1 font-medium text-sol-700">{plano.resumo}</p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-600">
        {plano.detalhes.map((d) => (
          <li key={d} className="flex gap-2">
            <span aria-hidden className="text-alume-600">
              ✓
            </span>
            {d}
          </li>
        ))}
        <li className="flex gap-2">
          <span aria-hidden className="text-alume-600">
            ✓
          </span>
          Créditos acumulam durante o contrato de 1 ano
        </li>
      </ul>
      <div className="mt-6">
        {acao ?? (
          <Link
            to="/cadastro"
            className="block rounded-full bg-alume-700 px-5 py-2.5 text-center font-semibold text-white transition hover:bg-alume-800"
          >
            Assinar o {plano.nome}
          </Link>
        )}
      </div>
    </article>
  )
}

export function GradePlanos({ acao }: { acao?: (plano: Plano) => ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {PLANOS.map((plano) => (
        <CartaoPlano key={plano.id} plano={plano} acao={acao?.(plano)} />
      ))}
    </div>
  )
}

export const inputCls =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-alume-600 focus:ring-2 focus:ring-alume-200'

export const labelCls = 'mb-1.5 block text-sm font-medium text-slate-700'
