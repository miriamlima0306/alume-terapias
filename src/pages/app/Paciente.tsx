import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ESPECIALIDADES, formatarReais, type Profissional } from '../../data/content'
import { GradePlanos, inputCls, labelCls } from '../../components/ui'
import { planoPorId, useApp, type StatusGuia } from '../../context/AppContext'

const ROTULO_STATUS: Record<StatusGuia, string> = {
  aguardando_agendamento: 'Aguardando agendamento',
  agendada: 'Agendada',
  realizada: 'Realizada',
  cancelada: 'Cancelada',
}

export function MeuPerfil() {
  const { usuario, planoAtual, saldoCreditos, proximoVencimento, pagamentos, assinarPlano } =
    useApp()

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-alume-100 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-medium text-slate-500">Meu plano</h2>
          {planoAtual ? (
            <>
              <p className="mt-2 font-display text-2xl font-bold text-alume-900">
                {planoAtual.nome}
              </p>
              <p className="text-sm text-slate-600">
                {formatarReais(planoAtual.preco)}/mês · {planoAtual.resumo}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Próximo vencimento: {proximoVencimento}
              </p>
            </>
          ) : (
            <>
              <p className="mt-2 text-slate-600">
                Você ainda não assinou um plano.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Escolha abaixo para liberar seus créditos.
              </p>
            </>
          )}
        </article>

        <article className="rounded-3xl border border-sol-200 bg-sol-50 p-6 shadow-sm">
          <h2 className="text-sm font-medium text-sol-700">Saldo de créditos</h2>
          <p className="mt-2 font-display text-4xl font-bold text-sol-700">
            {saldoCreditos}
          </p>
          <p className="mt-1 text-sm text-sol-700/80">
            Créditos acumulam durante o contrato de 1 ano.
          </p>
          <Link
            to="/app/buscar"
            className="mt-4 inline-block rounded-full bg-sol-500 px-5 py-2 text-sm font-semibold text-white hover:bg-sol-600"
          >
            Buscar profissionais
          </Link>
        </article>

        <article className="rounded-3xl border border-alume-100 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-medium text-slate-500">Meus dados</h2>
          <p className="mt-2 font-semibold text-alume-900">{usuario?.nome}</p>
          <p className="text-sm text-slate-600">{usuario?.email}</p>
          <p className="mt-3 text-sm text-slate-500">
            Pagamento mensal por Pix ou cartão. Créditos liberados na
            confirmação do pagamento.
          </p>
        </article>
      </div>

      {!planoAtual && (
        <section>
          <h2 className="font-display text-2xl font-bold text-alume-900">
            Escolha seu plano
          </h2>
          <div className="mt-6">
            <GradePlanos
              acao={(plano) => (
                <button
                  type="button"
                  onClick={() => assinarPlano(plano)}
                  className="block w-full rounded-full bg-alume-700 px-5 py-2.5 text-center font-semibold text-white transition hover:bg-alume-800"
                >
                  Assinar o {plano.nome} (simulação)
                </button>
              )}
            />
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Na versão final, a assinatura gera a cobrança mensal na InfinitePay
            e os créditos entram na confirmação do pagamento.
          </p>
        </section>
      )}

      <section className="rounded-3xl border border-alume-100 bg-white p-6 shadow-sm">
        <h2 className="font-display text-xl font-bold text-alume-900">Pagamentos</h2>
        {pagamentos.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            Nenhum pagamento ainda. Ao assinar um plano, o histórico aparece aqui.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100">
            {pagamentos.map((pag) => (
              <li key={pag.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                <span>
                  {pag.descricao}
                  <span className="block text-slate-400">{pag.data}</span>
                </span>
                <span className="font-semibold text-alume-900">
                  {formatarReais(pag.valor)}{' '}
                  <span
                    className={`ml-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      pag.status === 'pago'
                        ? 'bg-alume-100 text-alume-800'
                        : 'bg-sol-100 text-sol-700'
                    }`}
                  >
                    {pag.status === 'pago' ? 'Pago' : 'Pendente'}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

const TIPOS_SESSAO = [
  { id: 'padrao', rotulo: 'Sessão padrão', creditos: 1, planoMinimo: 1 },
  { id: 'manual', rotulo: 'Sessão manual ou mais longa', creditos: 2, planoMinimo: 2 },
  { id: 'complexa', rotulo: 'Sessão complexa (ex.: neuroterapia com hipnose e regressão)', creditos: 4, planoMinimo: 3 },
]

function CartaoProfissional({ profissional }: { profissional: Profissional }) {
  const { planoAtual, saldoCreditos, solicitarAtendimento } = useApp()
  const [aberto, setAberto] = useState(false)
  const [modalidade, setModalidade] = useState<'online' | 'presencial'>(
    profissional.atendeOnline ? 'online' : 'presencial',
  )
  const [tipoId, setTipoId] = useState('padrao')
  const [mensagem, setMensagem] = useState<string | null>(null)

  const tipo = TIPOS_SESSAO.find((t) => t.id === tipoId) ?? TIPOS_SESSAO[0]
  const podeSolicitar =
    planoAtual !== null &&
    profissional.planos.includes(planoAtual.id) &&
    tipo.planoMinimo <= planoAtual.id &&
    saldoCreditos >= tipo.creditos

  function solicitar() {
    const guia = solicitarAtendimento({
      profissional,
      modalidade,
      tipoSessao: tipo.rotulo,
      creditos: tipo.creditos,
    })
    if (guia) {
      setMensagem(
        `Guia ${guia.numero} gerada! ${tipo.creditos} crédito(s) debitado(s). Combine dia e horário direto com ${profissional.nome.split(' ')[0]}.`,
      )
      setAberto(false)
    }
  }

  return (
    <article className="rounded-3xl border border-alume-100 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        {profissional.foto && (
          <img
            src={profissional.foto}
            alt={`Foto de ${profissional.nome}`}
            className="h-16 w-16 shrink-0 rounded-2xl object-cover"
          />
        )}
        <div className="flex-1">
          <h3 className="font-display text-lg font-bold text-alume-900">
            {profissional.nome}
          </h3>
          <p className="text-sm text-slate-500">
            {profissional.registro} · {profissional.cidade}/{profissional.uf}
            {profissional.atendeOnline && ' · Online'}
            {profissional.atendePresencial && ' · Presencial'}
          </p>
        </div>
        {profissional.ilustrativo && (
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
            Ilustrativo
          </span>
        )}
      </div>
      <p className="mt-3 text-sm text-slate-600">{profissional.bio}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {profissional.especialidades.map((esp) => (
          <li
            key={esp}
            className="rounded-full bg-alume-50 px-2.5 py-1 text-xs font-medium text-alume-800"
          >
            {esp}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-slate-400">
        Atende nos planos: {profissional.planos.map((p) => `Plano ${p}`).join(', ')}
      </p>

      {mensagem && (
        <p className="mt-4 rounded-2xl bg-alume-50 px-4 py-3 text-sm font-medium text-alume-800">
          {mensagem}
        </p>
      )}

      {!aberto ? (
        <button
          type="button"
          onClick={() => setAberto(true)}
          className="mt-5 w-full rounded-full bg-alume-700 py-2.5 font-semibold text-white transition hover:bg-alume-800"
        >
          Solicitar atendimento
        </button>
      ) : (
        <div className="mt-5 space-y-4 border-t border-slate-100 pt-4">
          <div>
            <span className={labelCls}>Modalidade</span>
            <div className="flex gap-2">
              {profissional.atendeOnline && (
                <button
                  type="button"
                  onClick={() => setModalidade('online')}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                    modalidade === 'online'
                      ? 'bg-alume-700 text-white'
                      : 'border border-alume-200 text-alume-800'
                  }`}
                >
                  Online
                </button>
              )}
              {profissional.atendePresencial && (
                <button
                  type="button"
                  onClick={() => setModalidade('presencial')}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                    modalidade === 'presencial'
                      ? 'bg-alume-700 text-white'
                      : 'border border-alume-200 text-alume-800'
                  }`}
                >
                  Presencial
                </button>
              )}
            </div>
          </div>
          <div>
            <label htmlFor={`tipo-${profissional.id}`} className={labelCls}>
              Tipo de sessão
            </label>
            <select
              id={`tipo-${profissional.id}`}
              value={tipoId}
              onChange={(e) => setTipoId(e.target.value)}
              className={inputCls}
            >
              {TIPOS_SESSAO.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.rotulo} — {t.creditos} crédito{t.creditos > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
          {!planoAtual && (
            <p className="text-sm text-sol-700">
              Assine um plano em{' '}
              <Link to="/app" className="font-semibold underline">
                Meu perfil
              </Link>{' '}
              para solicitar atendimento.
            </p>
          )}
          {planoAtual && !profissional.planos.includes(planoAtual.id) && (
            <p className="text-sm text-sol-700">
              Este profissional não atende no seu plano atual.
            </p>
          )}
          {planoAtual && saldoCreditos < tipo.creditos && (
            <p className="text-sm text-sol-700">
              Saldo insuficiente: você tem {saldoCreditos} crédito(s) e esta
              sessão usa {tipo.creditos}.
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!podeSolicitar}
              onClick={solicitar}
              className="flex-1 rounded-full bg-sol-500 py-2.5 font-semibold text-white transition enabled:hover:bg-sol-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Gerar guia e debitar {tipo.creditos} crédito{tipo.creditos > 1 ? 's' : ''}
            </button>
            <button
              type="button"
              onClick={() => setAberto(false)}
              className="rounded-full border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-600"
            >
              Voltar
            </button>
          </div>
        </div>
      )}
    </article>
  )
}

export function BuscarProfissionais() {
  const { profissionais } = useApp()
  const [especialidade, setEspecialidade] = useState('')
  const [cidade, setCidade] = useState('')
  const [modalidade, setModalidade] = useState('')

  const cidades = useMemo(
    () => [...new Set(profissionais.map((p) => `${p.cidade}/${p.uf}`))].sort(),
    [profissionais],
  )

  const filtrados = profissionais.filter((p) => {
    if (especialidade && !p.especialidades.includes(especialidade)) return false
    if (cidade && `${p.cidade}/${p.uf}` !== cidade) return false
    if (modalidade === 'online' && !p.atendeOnline) return false
    if (modalidade === 'presencial' && !p.atendePresencial) return false
    return true
  })

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-alume-900">
        Buscar profissionais
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Presencial em qualquer cidade do Brasil com profissional credenciado —
        começando por Sorocaba/SP. Perfis marcados como ilustrativos são
        exemplos da v1.
      </p>

      <div className="mt-6 grid gap-4 rounded-3xl border border-alume-100 bg-white p-5 shadow-sm sm:grid-cols-3">
        <div>
          <label htmlFor="filtro-especialidade" className={labelCls}>
            Especialidade
          </label>
          <select
            id="filtro-especialidade"
            value={especialidade}
            onChange={(e) => setEspecialidade(e.target.value)}
            className={inputCls}
          >
            <option value="">Todas</option>
            {ESPECIALIDADES.map((esp) => (
              <option key={esp} value={esp}>
                {esp}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filtro-cidade" className={labelCls}>
            Cidade (presencial)
          </label>
          <select
            id="filtro-cidade"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            className={inputCls}
          >
            <option value="">Todas</option>
            {cidades.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="filtro-modalidade" className={labelCls}>
            Modalidade
          </label>
          <select
            id="filtro-modalidade"
            value={modalidade}
            onChange={(e) => setModalidade(e.target.value)}
            className={inputCls}
          >
            <option value="">Online e presencial</option>
            <option value="online">Online</option>
            <option value="presencial">Presencial</option>
          </select>
        </div>
      </div>

      {filtrados.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-dashed border-alume-200 bg-white p-8 text-center text-slate-500">
          Nenhum profissional encontrado com esses filtros ainda. A rede está
          começando por Sorocaba/SP e cresce a cada novo credenciamento.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {filtrados.map((p) => (
            <CartaoProfissional key={p.id} profissional={p} />
          ))}
        </div>
      )}
    </div>
  )
}

export function MinhasGuias() {
  const { guias, cancelarGuia } = useApp()

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-alume-900">Minhas guias</h2>
      <p className="mt-1 text-sm text-slate-500">
        Cada solicitação de atendimento gera uma guia e debita o crédito. Para
        ter o crédito de volta, avise o profissional com 24h de antecedência.
      </p>
      {guias.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-dashed border-alume-200 bg-white p-8 text-center text-slate-500">
          Nenhuma guia ainda.{' '}
          <Link to="/app/buscar" className="font-semibold text-alume-700 underline">
            Buscar um profissional
          </Link>
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {guias.map((guia) => (
            <li
              key={guia.id}
              className="rounded-3xl border border-alume-100 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-alume-900">
                    {guia.numero} · {guia.profissionalNome}
                  </p>
                  <p className="text-sm text-slate-500">
                    {guia.tipoSessao} · {guia.modalidade} ·{' '}
                    {planoPorId(guia.planoId).nome} · criada em {guia.criadaEm}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    guia.status === 'cancelada'
                      ? 'bg-slate-100 text-slate-500'
                      : 'bg-alume-100 text-alume-800'
                  }`}
                >
                  {ROTULO_STATUS[guia.status]}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {guia.creditosUsados} crédito(s) debitado(s)
              </p>
              {guia.status !== 'cancelada' && (
                <button
                  type="button"
                  onClick={() => cancelarGuia(guia.id)}
                  className="mt-3 rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancelar guia (crédito volta ao saldo)
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
