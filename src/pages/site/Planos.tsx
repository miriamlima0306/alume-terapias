import { REGRAS_CREDITOS } from '../../data/content'
import { GradePlanos, Secao } from '../../components/ui'

export default function Planos() {
  return (
    <>
      <Secao
        titulo="Planos mensais"
        subtitulo="Assine, receba créditos de sessão todo mês e escolha o profissional que faz sentido para você — online ou presencial."
      >
        <GradePlanos />
      </Secao>

      <div className="bg-white">
        <Secao titulo="Regras dos créditos e do plano">
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
            <article className="rounded-3xl border border-alume-100 bg-alume-50/60 p-6">
              <h3 className="font-semibold text-alume-900">Créditos acumulam</h3>
              <p className="mt-2 text-sm text-slate-600">
                {REGRAS_CREDITOS.acumulam}
              </p>
            </article>
            <article className="rounded-3xl border border-alume-100 bg-alume-50/60 p-6">
              <h3 className="font-semibold text-alume-900">
                Falta ou cancelamento de sessão
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {REGRAS_CREDITOS.falta}
              </p>
            </article>
            <article className="rounded-3xl border border-alume-100 bg-alume-50/60 p-6">
              <h3 className="font-semibold text-alume-900">
                Cancelamento do plano
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {REGRAS_CREDITOS.cancelamentoPlano}
              </p>
            </article>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-slate-500">
            O pagamento é mensal, por Pix ou cartão. Todo mês a plataforma gera
            a cobrança do plano e, com o pagamento confirmado, os créditos do
            mês são liberados.
          </p>
        </Secao>
      </div>
    </>
  )
}
