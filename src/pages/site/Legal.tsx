import { CONTATO, CREDENCIAMENTO, REGRAS_CREDITOS } from '../../data/content'

function PaginaLegal({
  titulo,
  children,
}: {
  titulo: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="font-display text-3xl font-bold text-alume-900">{titulo}</h1>
      <p className="mt-4 rounded-2xl border border-sol-300 bg-sol-50 px-4 py-3 text-sm text-sol-700">
        <strong>Rascunho para revisão jurídica.</strong> Este texto-base foi
        preparado para a estrutura inicial da plataforma e deve ser revisado
        por advogado(a) antes do lançamento oficial.
      </p>
      <div className="mt-8 space-y-6 text-slate-700 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-alume-900 [&_p]:mt-2 [&_p]:text-sm [&_p]:leading-relaxed">
        {children}
      </div>
    </div>
  )
}

export function Termos() {
  return (
    <PaginaLegal titulo="Termos de Uso">
      <section>
        <h2>1. O que é a Alume</h2>
        <p>
          A Alume Terapias Acessíveis é uma plataforma que conecta pacientes a
          profissionais credenciados de terapias integrativas, por meio de
          planos mensais com créditos de sessão (guias). A Alume não realiza
          atendimentos: o atendimento acontece diretamente entre paciente e
          profissional, online ou presencial, fora da plataforma.
        </p>
      </section>
      <section>
        <h2>2. Planos e créditos</h2>
        <p>
          Plano 1: R$ 60,00/mês, 1 crédito. Plano 2: R$ 120,00/mês, 2 créditos
          ou 1 sessão de terapia manual ou mais longa, conforme o que o
          terapeuta aceita atender. Plano 3: R$ 240,00/mês, 4 sessões ou 1
          sessão de terapia mais complexa. {REGRAS_CREDITOS.acumulam}
        </p>
        <p>
          Todo mês a plataforma gera a cobrança do plano; com o pagamento
          confirmado (Pix ou cartão), os créditos do mês são liberados. Sem
          pagamento, os créditos não entram.
        </p>
      </section>
      <section>
        <h2>3. Guias, faltas e cancelamentos</h2>
        <p>
          Ao solicitar atendimento, a plataforma gera uma guia e debita o(s)
          crédito(s) correspondente(s). {REGRAS_CREDITOS.falta}
        </p>
        <p>{REGRAS_CREDITOS.cancelamentoPlano}</p>
      </section>
      <section>
        <h2>4. Profissionais credenciados</h2>
        <p>
          O credenciamento de profissionais custa R${' '}
          {CREDENCIAMENTO.mensalidade.toFixed(2).replace('.', ',')} por mês,
          com vencimento todo dia {CREDENCIAMENTO.vencimentoDia}, contrato de{' '}
          {CREDENCIAMENTO.contratoAnos} ano com renovação automática e
          cancelamento solicitado por e-mail. O repasse ao profissional
          corresponde à mensalidade do plano do paciente menos 20%, referentes
          à margem da plataforma.
        </p>
        <p>
          Cada profissional é responsável pela sua qualificação, pelos
          documentos apresentados no credenciamento e pelo atendimento
          prestado, respeitando a ética e os limites da sua abordagem.
        </p>
      </section>
      <section>
        <h2>5. Limites do serviço</h2>
        <p>
          As terapias integrativas oferecidas pela rede não substituem
          acompanhamento médico, psicológico ou psiquiátrico quando necessário,
          nem atendimento de urgência. Em situação de crise ou risco, procure
          ajuda imediata pelos canais oficiais (CVV 188, SAMU 192).
        </p>
      </section>
      <section>
        <h2>6. Contato</h2>
        <p>
          WhatsApp {CONTATO.telefoneExibicao} ({CONTATO.horario}). O e-mail
          oficial da Alume será divulgado nesta página assim que criado.
        </p>
      </section>
    </PaginaLegal>
  )
}

export function Privacidade() {
  return (
    <PaginaLegal titulo="Política de Privacidade">
      <section>
        <h2>1. Dados que coletamos</h2>
        <p>
          Para funcionar, a plataforma coleta dados de cadastro (nome, e-mail,
          telefone, cidade), dados do plano e pagamentos, guias de sessão e,
          para profissionais, documentos de credenciamento e dados de
          recebimento (Pix/bancários). Dados de saúde compartilhados entre
          paciente e profissional durante o atendimento não passam pela
          plataforma.
        </p>
      </section>
      <section>
        <h2>2. Para que usamos</h2>
        <p>
          Os dados são usados para gerenciar planos, créditos e guias,
          viabilizar o contato entre paciente e profissional, processar
          pagamentos e repasses, enviar avisos (guia gerada, pagamento
          confirmado, vencimento) e cumprir obrigações legais, conforme a Lei
          Geral de Proteção de Dados (LGPD).
        </p>
      </section>
      <section>
        <h2>3. Compartilhamento</h2>
        <p>
          Compartilhamos apenas o necessário: com o profissional escolhido
          pelo paciente (dados da guia), com o meio de pagamento e com
          prestadores de infraestrutura. Não vendemos dados pessoais.
        </p>
      </section>
      <section>
        <h2>4. Seus direitos</h2>
        <p>
          Você pode solicitar acesso, correção ou exclusão dos seus dados, e
          informações sobre o tratamento, pelos canais de contato da Alume.
          Documentos de credenciamento ficam restritos à administração da
          plataforma.
        </p>
      </section>
      <section>
        <h2>5. Contato</h2>
        <p>
          WhatsApp {CONTATO.telefoneExibicao} ({CONTATO.horario}). O e-mail
          oficial da Alume e o encarregado de dados (DPO) serão divulgados
          nesta página assim que definidos.
        </p>
      </section>
    </PaginaLegal>
  )
}
