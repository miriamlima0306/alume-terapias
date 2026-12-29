import {
  MARGEM_PLATAFORMA,
  PLANOS,
  formatarReais,
  repassePorCredito,
} from '../../data/content'
import { planoPorId, useApp } from '../../context/AppContext'

export default function Admin() {
  const { solicitacoes, decidirCredenciamento, guias, profissionais } = useApp()
  const pendentes = solicitacoes.filter((s) => s.status === 'pendente')
  const guiasAtivas = guias.filter((g) => g.status !== 'cancelada')
  const totalRepasse = guiasAtivas.reduce((soma, g) => soma + g.repasse, 0)
  const totalPlataforma = guiasAtivas.reduce(
    (soma, g) =>
      soma +
      (planoPorId(g.planoId).preco / planoPorId(g.planoId).creditos) *
        MARGEM_PLATAFORMA *
        g.creditosUsados,
    0,
  )

  return (
    <div className="space-y-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { rotulo: 'Profissionais na rede', valor: String(profissionais.length) },
          { rotulo: 'Credenciamentos pendentes', valor: String(pendentes.length) },
          { rotulo: 'Guias ativas', valor: String(guiasAtivas.length) },
          { rotulo: 'Repasses a pagar', valor: formatarReais(totalRepasse) },
        ].map((cartao) => (
          <article
            key={cartao.rotulo}
            className="rounded-3xl border border-alume-100 bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">{cartao.rotulo}</p>
            <p className="mt-1 font-display text-2xl font-bold text-alume-900">
              {cartao.valor}
            </p>
          </article>
        ))}
      </div>

      <section>
        <h2 className="font-display text-2xl font-bold text-alume-900">
          Aprovações de credenciamento
        </h2>
        {solicitacoes.length === 0 ? (
          <p className="mt-4 text-slate-500">Nenhuma solicitação ainda.</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {solicitacoes.map((s) => (
              <li
                key={s.id}
                className="rounded-3xl border border-alume-100 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-alume-900">{s.nome}</p>
                    <p className="text-sm text-slate-500">
                      {s.email} · {s.cidade}/{s.uf} · solicitou em {s.criadaEm}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {s.especialidades.join(', ')} · Planos:{' '}
                      {s.planos.map((p) => `Plano ${p}`).join(', ')}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      s.status === 'pendente'
                        ? 'bg-sol-100 text-sol-700'
                        : s.status === 'aprovada'
                          ? 'bg-alume-100 text-alume-800'
                          : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {s.status}
                  </span>
                </div>
                {s.status === 'pendente' && (
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => decidirCredenciamento(s.id, true)}
                      className="rounded-full bg-alume-700 px-5 py-2 text-sm font-semibold text-white hover:bg-alume-800"
                    >
                      Aprovar e publicar na rede
                    </button>
                    <button
                      type="button"
                      onClick={() => decidirCredenciamento(s.id, false)}
                      className="rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                    >
                      Recusar
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-alume-900">
          Repasses por plano (80/20)
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Repasse do profissional = mensalidade do plano menos 20% de margem da
          plataforma, dividido pelos créditos do plano.
        </p>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-alume-100 bg-white shadow-sm">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-alume-50 text-alume-900">
              <tr>
                <th className="px-5 py-3 font-semibold">Plano</th>
                <th className="px-5 py-3 font-semibold">Mensalidade</th>
                <th className="px-5 py-3 font-semibold">Créditos/mês</th>
                <th className="px-5 py-3 font-semibold">Repasse por crédito (80%)</th>
                <th className="px-5 py-3 font-semibold">Plataforma por crédito (20%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PLANOS.map((plano) => (
                <tr key={plano.id}>
                  <td className="px-5 py-3 font-medium">{plano.nome}</td>
                  <td className="px-5 py-3">{formatarReais(plano.preco)}</td>
                  <td className="px-5 py-3">{plano.creditos}</td>
                  <td className="px-5 py-3 font-semibold text-alume-800">
                    {formatarReais(repassePorCredito(plano))}
                  </td>
                  <td className="px-5 py-3">
                    {formatarReais(
                      (plano.preco / plano.creditos) * MARGEM_PLATAFORMA,
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Margem da plataforma nas guias ativas desta simulação:{' '}
          <strong>{formatarReais(totalPlataforma)}</strong>
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-alume-900">
          Guias recentes
        </h2>
        {guias.length === 0 ? (
          <p className="mt-4 text-slate-500">
            Nenhuma guia gerada ainda nesta simulação.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {guias.map((guia) => (
              <li
                key={guia.id}
                className="rounded-2xl border border-alume-100 bg-white px-5 py-4 text-sm shadow-sm"
              >
                <span className="font-semibold text-alume-900">{guia.numero}</span>{' '}
                · {guia.paciente} → {guia.profissionalNome} · {guia.modalidade} ·{' '}
                {guia.creditosUsados} crédito(s) · repasse{' '}
                {formatarReais(guia.repasse)} · {guia.status.replaceAll('_', ' ')}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
