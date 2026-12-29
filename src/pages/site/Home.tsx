import { Link } from 'react-router-dom'
import {
  CONTATO,
  ESPECIALIDADES,
  FAQ,
  MISSAO,
  VALORES,
  VISAO,
} from '../../data/content'
import { GradePlanos, Secao } from '../../components/ui'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-alume-800 via-alume-700 to-alume-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:py-20">
          <p className="text-sm font-semibold tracking-widest text-sol-300 uppercase">
            Bem-vindo à Alume Terapias Acessíveis
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight font-bold sm:text-5xl">
            Cuidar de si mesmo não deve ser um privilégio, mas um direito.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-alume-100">
            Planos mensais de terapias integrativas com créditos de sessão,
            conectando você a profissionais dedicados de diversas abordagens —
            online ou presencial, na sua cidade.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/planos"
              className="rounded-full bg-sol-500 px-7 py-3 font-semibold text-white shadow transition hover:bg-sol-600"
            >
              Ver planos a partir de R$ 60/mês
            </Link>
            <Link
              to="/profissionais"
              className="rounded-full border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Sou terapeuta
            </Link>
          </div>
          <p className="mt-6 text-sm text-alume-200">
            <em>Autocuidado ao alcance de todos. Conhecimento que transforma.</em>
          </p>
        </div>
      </section>

      {/* Apresentação oficial */}
      <Secao titulo="O que é a Alume">
        <div className="mx-auto max-w-3xl space-y-4 text-slate-700">
          <p>
            Acreditamos que cuidar de si mesmo não deve ser um privilégio, mas
            um direito. O autocuidado é a base para uma vida mais equilibrada,
            leve e consciente — um espaço essencial para acolher nossas
            emoções, respeitar nossos limites e reencontrar o nosso próprio
            ritmo em meio à rotina acelerada.
          </p>
          <p>
            A <strong>Alume</strong> nasce com o propósito de iluminar o
            caminho do bem-estar, conectando você a profissionais dedicados de
            diversas abordagens terapêuticas. Nosso trabalho vai além do
            atendimento: buscamos democratizar o acesso à saúde mental e
            emocional, além de difundir o conhecimento sobre as diferentes
            formas de terapia, quebrando tabus e tornando o cuidado acolhedor,
            informativo e possível para todos.
          </p>
          <p>
            Aqui, você encontra escuta qualificada, respeito à sua
            individualidade e um ponto de encontro entre quem precisa de apoio
            e quem transforma vidas por meio da terapia.
          </p>
        </div>
      </Secao>

      {/* Como funciona */}
      <div className="bg-white">
        <Secao
          titulo="Como funciona"
          subtitulo="Sem videochamada dentro da plataforma: você escolhe, solicita e combina o atendimento direto com o profissional."
        >
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                titulo: '1. Assine um plano',
                texto:
                  'Escolha o plano mensal ideal e receba seus créditos de sessão todo mês. Os créditos acumulam durante o contrato de 1 ano.',
              },
              {
                titulo: '2. Encontre seu profissional',
                texto:
                  'Busque por especialidade e cidade. O atendimento presencial acontece em qualquer cidade do Brasil com profissional credenciado, começando por Sorocaba/SP.',
              },
              {
                titulo: '3. Solicite atendimento',
                texto:
                  'Ao solicitar, a plataforma gera sua guia de sessão e debita o crédito automaticamente.',
              },
              {
                titulo: '4. Combine e cuide-se',
                texto:
                  'Você e o profissional combinam dia e horário, online ou presencial. Simples, humano e no seu ritmo.',
              },
            ].map((passo) => (
              <li
                key={passo.titulo}
                className="rounded-3xl border border-alume-100 bg-alume-50/60 p-6"
              >
                <h3 className="font-display text-lg font-bold text-alume-900">
                  {passo.titulo}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{passo.texto}</p>
              </li>
            ))}
          </ol>
        </Secao>
      </div>

      {/* Planos */}
      <Secao
        titulo="Planos mensais"
        subtitulo="Créditos de sessão que acumulam durante o contrato de 1 ano. Pagamento mensal por Pix ou cartão; créditos liberados na confirmação."
      >
        <GradePlanos />
      </Secao>

      {/* Especialidades */}
      <div className="bg-white">
        <Secao
          titulo="Especialidades da rede"
          subtitulo="Múltiplas abordagens para você encontrar o caminho que faz mais sentido para si."
        >
          <ul className="flex flex-wrap justify-center gap-2">
            {ESPECIALIDADES.map((esp) => (
              <li
                key={esp}
                className="rounded-full border border-alume-200 bg-alume-50 px-4 py-1.5 text-sm font-medium text-alume-900"
              >
                {esp}
              </li>
            ))}
          </ul>
        </Secao>
      </div>

      {/* Chamada para profissionais */}
      <section className="bg-gradient-to-br from-alume-900 to-alume-700 text-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center">
          <h2 className="font-display text-3xl font-bold">
            Faça parte da Alume Terapias Acessíveis
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-alume-100">
            Você acredita que o cuidado emocional transforma vidas e quer levar
            o seu trabalho a mais pessoas? Ao se credenciar na Alume, você
            ganha visibilidade, se conecta com novos pacientes e soma forças em
            uma comunidade que valoriza a ética, a escuta e a autonomia de cada
            profissional.
          </p>
          <Link
            to="/profissionais"
            className="mt-8 inline-block rounded-full bg-sol-500 px-7 py-3 font-semibold text-white shadow transition hover:bg-sol-600"
          >
            Quero me credenciar como terapeuta
          </Link>
        </div>
      </section>

      {/* Missão, visão e valores */}
      <Secao titulo="Missão, visão e valores">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-alume-100 bg-white p-6 shadow-sm">
            <h3 className="font-display text-xl font-bold text-alume-900">
              Missão
            </h3>
            <p className="mt-2 text-slate-600">{MISSAO}</p>
          </article>
          <article className="rounded-3xl border border-alume-100 bg-white p-6 shadow-sm">
            <h3 className="font-display text-xl font-bold text-alume-900">
              Visão
            </h3>
            <p className="mt-2 text-slate-600">{VISAO}</p>
          </article>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VALORES.map((valor) => (
            <article
              key={valor.titulo}
              className="rounded-3xl border border-alume-100 bg-white p-6 shadow-sm"
            >
              <h3 className="font-semibold text-alume-900">{valor.titulo}</h3>
              <p className="mt-2 text-sm text-slate-600">{valor.texto}</p>
            </article>
          ))}
        </div>
      </Secao>

      {/* FAQ */}
      <div className="bg-white">
        <Secao titulo="Perguntas frequentes">
          <div className="mx-auto max-w-3xl space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.pergunta}
                className="group rounded-2xl border border-alume-100 bg-alume-50/60 px-5 py-4"
              >
                <summary className="cursor-pointer font-semibold text-alume-900">
                  {item.pergunta}
                </summary>
                <p className="mt-2 text-sm text-slate-600">{item.resposta}</p>
              </details>
            ))}
          </div>
        </Secao>
      </div>

      {/* Contato */}
      <Secao
        titulo="Fale com a Alume"
        subtitulo={`${CONTATO.horario} · Atendimento presencial a partir de ${CONTATO.cidadeBase}`}
      >
        <div className="text-center">
          <a
            href={`https://wa.me/${CONTATO.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-full bg-alume-700 px-7 py-3 font-semibold text-white shadow transition hover:bg-alume-800"
          >
            Chamar no WhatsApp {CONTATO.telefoneExibicao}
          </a>
        </div>
      </Secao>
    </>
  )
}
