import { useState, type FormEvent } from 'react'
import {
  CREDENCIAMENTO,
  ESPECIALIDADES,
  PLANOS,
  formatarReais,
} from '../../data/content'
import { inputCls, labelCls } from '../../components/ui'
import { planoPorId, useApp } from '../../context/AppContext'

export function GuiasRecebidas() {
  const { guias } = useApp()
  const totalRepasse = guias
    .filter((g) => g.status !== 'cancelada')
    .reduce((soma, g) => soma + g.repasse, 0)

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-alume-900">
        Guias recebidas
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Quando um paciente solicita atendimento com você, a guia aparece aqui
        com os dados para combinarem dia e horário.
      </p>

      <div className="mt-6 rounded-3xl border border-alume-100 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Repasses das guias ativas (mensalidade do plano menos 20%)
        </p>
        <p className="mt-1 font-display text-3xl font-bold text-alume-800">
          {formatarReais(totalRepasse)}
        </p>
      </div>

      {guias.length === 0 ? (
        <p className="mt-6 rounded-3xl border border-dashed border-alume-200 bg-white p-8 text-center text-slate-500">
          Nenhuma guia recebida ainda nesta simulação. Entre como paciente,
          assine um plano e solicite atendimento para ver a guia aqui.
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {guias.map((guia) => (
            <li
              key={guia.id}
              className="rounded-3xl border border-alume-100 bg-white p-5 shadow-sm"
            >
              <p className="font-semibold text-alume-900">
                {guia.numero} · Paciente: {guia.paciente}
              </p>
              <p className="text-sm text-slate-500">
                {guia.tipoSessao} · {guia.modalidade} ·{' '}
                {planoPorId(guia.planoId).nome} · criada em {guia.criadaEm} ·
                status: {guia.status.replaceAll('_', ' ')}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Repasse desta guia:{' '}
                <strong className="text-alume-800">
                  {formatarReais(guia.repasse)}
                </strong>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function Credenciamento() {
  const { usuario, enviarCredenciamento } = useApp()
  const [nome, setNome] = useState(usuario?.nome ?? '')
  const [email, setEmail] = useState(usuario?.email ?? '')
  const [cidade, setCidade] = useState('')
  const [uf, setUf] = useState('')
  const [chavePix, setChavePix] = useState('')
  const [especialidades, setEspecialidades] = useState<string[]>([])
  const [planos, setPlanos] = useState<number[]>([1, 2, 3])
  const [enviado, setEnviado] = useState(false)

  function alternar<T>(lista: T[], item: T, aplicar: (nova: T[]) => void) {
    aplicar(lista.includes(item) ? lista.filter((i) => i !== item) : [...lista, item])
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    enviarCredenciamento({
      nome,
      email,
      cidade,
      uf: uf.toUpperCase(),
      especialidades,
      planos,
      chavePix,
    })
    setEnviado(true)
  }

  if (enviado) {
    return (
      <div className="rounded-3xl border border-alume-100 bg-white p-8 text-center shadow-sm">
        <h2 className="font-display text-2xl font-bold text-alume-900">
          Credenciamento enviado!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          Sua solicitação entrou para análise da administração da Alume. Você
          receberá um número de registro de profissional após a aprovação.
          Mensalidade de credenciamento: {formatarReais(CREDENCIAMENTO.mensalidade)},
          vencimento todo dia {CREDENCIAMENTO.vencimentoDia}.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="font-display text-2xl font-bold text-alume-900">
        Meu credenciamento
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Mensalidade de {formatarReais(CREDENCIAMENTO.mensalidade)} (vencimento
        dia {CREDENCIAMENTO.vencimentoDia}), contrato de 1 ano com renovação
        automática, cancelamento por e-mail. Repasse: mensalidade do plano do
        paciente menos 20%.
      </p>

      <form
        onSubmit={enviar}
        className="mt-6 space-y-6 rounded-3xl border border-alume-100 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cred-nome" className={labelCls}>
              Nome completo
            </label>
            <input
              id="cred-nome"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cred-email" className={labelCls}>
              E-mail
            </label>
            <input
              id="cred-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="cred-cidade" className={labelCls}>
              Cidade de atendimento presencial
            </label>
            <input
              id="cred-cidade"
              required
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              className={inputCls}
              placeholder="Ex.: Sorocaba"
            />
          </div>
          <div>
            <label htmlFor="cred-uf" className={labelCls}>
              UF
            </label>
            <input
              id="cred-uf"
              required
              maxLength={2}
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              className={inputCls}
              placeholder="SP"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cred-pix" className={labelCls}>
              Chave Pix para receber repasses
            </label>
            <input
              id="cred-pix"
              required
              value={chavePix}
              onChange={(e) => setChavePix(e.target.value)}
              className={inputCls}
              placeholder="CPF, e-mail, telefone ou chave aleatória"
            />
          </div>
        </div>

        <fieldset>
          <legend className={labelCls}>Suas especialidades</legend>
          <div className="flex flex-wrap gap-2">
            {ESPECIALIDADES.map((esp) => {
              const ativa = especialidades.includes(esp)
              return (
                <button
                  key={esp}
                  type="button"
                  aria-pressed={ativa}
                  onClick={() => alternar(especialidades, esp, setEspecialidades)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    ativa
                      ? 'bg-alume-700 text-white'
                      : 'border border-alume-200 text-alume-800 hover:bg-alume-50'
                  }`}
                >
                  {esp}
                </button>
              )
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelCls}>Planos em que você quer aparecer</legend>
          <div className="flex flex-wrap gap-2">
            {PLANOS.map((plano) => {
              const ativo = planos.includes(plano.id)
              return (
                <button
                  key={plano.id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => alternar(planos, plano.id, setPlanos)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    ativo
                      ? 'bg-sol-500 text-white'
                      : 'border border-sol-300 text-sol-700 hover:bg-sol-50'
                  }`}
                >
                  {plano.nome} · {formatarReais(plano.preco)}/mês
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="rounded-2xl border border-dashed border-alume-200 bg-alume-50/60 p-5">
          <p className="font-semibold text-alume-900">Documentos</p>
          <p className="mt-1 text-sm text-slate-600">
            RG ou CNH digitalizado e diplomas/certificados das suas formações.
            O envio de arquivos será ativado com o armazenamento seguro
            (Supabase Storage) — por enquanto, este bloco é um placeholder.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-500">
              Documento de identidade
              <input type="file" disabled className="mt-2 block w-full text-xs" />
            </label>
            <label className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-500">
              Diplomas e certificados
              <input type="file" disabled multiple className="mt-2 block w-full text-xs" />
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={especialidades.length === 0 || planos.length === 0}
          className="w-full rounded-full bg-alume-700 py-3 font-semibold text-white transition enabled:hover:bg-alume-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Enviar credenciamento para análise
        </button>
        {(especialidades.length === 0 || planos.length === 0) && (
          <p className="text-center text-sm text-sol-700">
            Escolha pelo menos uma especialidade e um plano.
          </p>
        )}
      </form>
    </div>
  )
}
