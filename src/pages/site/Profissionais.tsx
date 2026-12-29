import { Link } from 'react-router-dom'
import { CREDENCIAMENTO, ESPECIALIDADES, formatarReais } from '../../data/content'
import { Secao } from '../../components/ui'

export default function Profissionais() {
  return (
    <>
      <section className="bg-gradient-to-br from-alume-800 via-alume-700 to-alume-600 text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="font-display text-4xl leading-tight font-bold">
            Faça parte da Alume Terapias Acessíveis
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-alume-100">
            Você acredita que o cuidado emocional transforma vidas e quer levar
            o seu trabalho a mais pessoas? A Alume é um ponto de encontro entre
            quem busca acolhimento e profissionais dedicados a tornar a terapia
            acessível, humana e possível.
          </p>
          <Link
            to="/cadastro?papel=profissional"
            className="mt-8 inline-block rounded-full bg-sol-500 px-7 py-3 font-semibold text-white shadow transition hover:bg-sol-600"
          >
            Quero me credenciar como terapeuta
          </Link>
        </div>
      </section>

      <Secao titulo="Uma rede diversa e qualificada">
        <div className="mx-auto max-w-3xl space-y-4 text-slate-700">
          <p>
            Estamos construindo uma rede diversa e qualificada — reunindo{' '}
            <strong>
              psicanálise, neuroterapia, hipnoterapia, barras de access, terapia
              de regressão, mesa radiônica e terapias integrativas e holísticas
            </strong>{' '}
            — com um propósito em comum: ampliar o acesso ao bem-estar e
            difundir o conhecimento sobre as diferentes formas de cuidado.
          </p>
          <p>
            Ao se credenciar na <strong>Alume</strong>, você ganha visibilidade,
            se conecta com novos pacientes e soma forças em uma comunidade que
            valoriza a ética, a escuta e a autonomia de cada profissional.
          </p>
          <p className="font-display text-lg text-alume-900 italic">
            Vamos iluminar caminhos juntos?
          </p>
        </div>
      </Secao>

      <div className="bg-white">
        <Secao
          titulo="Como funciona o credenciamento"
          subtitulo={`Mensalidade de ${formatarReais(CREDENCIAMENTO.mensalidade)}, vencimento todo dia ${CREDENCIAMENTO.vencimentoDia}.`}
        >
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-alume-100 bg-alume-50/60 p-6">
              <h3 className="font-display text-lg font-bold text-alume-900">
                Regras do credenciamento
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {CREDENCIAMENTO.regras.map((regra) => (
                  <li key={regra} className="flex gap-2">
                    <span aria-hidden className="text-alume-600">
                      ✓
                    </span>
                    {regra}
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-3xl border border-alume-100 bg-alume-50/60 p-6">
              <h3 className="font-display text-lg font-bold text-alume-900">
                O que você vai precisar
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {[
                  'Dados pessoais e de contato',
                  'Documento de identidade (RG ou CNH) digitalizado',
                  'Diplomas e certificados das suas formações',
                  'Dados bancários ou chave Pix para receber os repasses',
                  'Escolha das especialidades e dos planos em que quer aparecer',
                  'Vídeo curto de apresentação (opcional, recomendado)',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="text-alume-600">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-600">
                O atendimento acontece direto entre você e o paciente, online ou
                presencial na sua cidade — a Alume cuida dos planos, dos
                créditos e das guias.
              </p>
            </article>
          </div>

          <h3 className="mt-12 text-center font-display text-xl font-bold text-alume-900">
            Especialidades aceitas na rede
          </h3>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {ESPECIALIDADES.map((esp) => (
              <li
                key={esp}
                className="rounded-full border border-alume-200 bg-alume-50 px-4 py-1.5 text-sm font-medium text-alume-900"
              >
                {esp}
              </li>
            ))}
          </ul>

          <div className="mt-10 text-center">
            <Link
              to="/cadastro?papel=profissional"
              className="inline-block rounded-full bg-alume-700 px-7 py-3 font-semibold text-white shadow transition hover:bg-alume-800"
            >
              Começar meu credenciamento
            </Link>
          </div>
        </Secao>
      </div>
    </>
  )
}
