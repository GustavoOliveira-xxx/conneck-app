import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, Linha } from '../lib/api'
import { fmtData, fmtDataHora, rotulo } from '../lib/formato'
import { aplicarPreferencias, lerPreferencias, Preferencias as Prefs, salvarPreferencias } from '../lib/preferencias'
import { useSessao } from '../lib/sessao'
import { useDados } from '../lib/useDados'
import { Contador } from '../components/efeitos'
import { Icone } from '../components/icones'
import { Aviso, Estado, Fala, Pagina, Selo, Tabela } from '../components/ui'

const ICONE_INDICADOR: Record<string, string> = {
  '/admin/instituicoes': 'predio', '/admin/oportunidades': 'moderacao', '/atividades': 'prancheta', '/comunicados': 'megafone',
  '/calendario': 'calendario', '/objetivos': 'alvo', '/usuarios': 'usuarios', '/turmas': 'turmas', '/ptds': 'documento',
  '/duvidas': 'conversa', '/oportunidades': 'maleta', '/disciplinas': 'livro', '/relatorios': 'relatorio', '/plano-de-estudos': 'plano',
}
function Indicador({ valor, texto, href }: { valor: number; texto: string; href: string }) {
  const matiz = [...texto].reduce((a, c) => a + c.charCodeAt(0), 0) % 4
  return (
    <Link to={href} className={'cartao indicador tilt matiz-' + matiz}>
      <span className="indicador-icone"><Icone nome={ICONE_INDICADOR[href] || 'faisca'} tamanho={22} /></span>
      <strong><Contador valor={Number(valor) || 0} /></strong>
      <span className="mudo">{texto}</span>
      <span className="indicador-seta"><Icone nome="seta" tamanho={18} /></span>
    </Link>
  )
}

const FOCO: Record<string, string> = {
  HABITOS: 'Organize sua rotina, crie hábitos de estudo e descubra do que você gosta.',
  ENSINO_TECNICO: 'Conheça escolas técnicas e Institutos Federais e prepare-se para os processos seletivos.',
  ENSINO_SUPERIOR: 'Acompanhe ENEM, vestibulares, bolsas e oportunidades para o seu futuro.',
}

function dica(d: Linha) {
  if (d.pendentes.length > 0) return `Você tem ${d.pendentes.length} ${d.pendentes.length === 1 ? 'atividade pendente' : 'atividades pendentes'}. Comece pela de prazo mais próximo e siga em frente!`
  if (d.foco === 'HABITOS') return 'Tudo em dia! Um pouco de estudo todo dia vale mais que uma maratona na véspera.'
  if (!d.objetivos) return 'Tudo em dia! Cadastre um objetivo e eu monto recomendações e um plano de estudos para você.'
  return 'Tudo em dia! Confira seu plano de estudos e as revisões de hoje para manter o ritmo.'
}

export function Inicio() {
  const { usuario } = useSessao()
  const { dados: d, erro, carregando, recarregar } = useDados<Linha>('/inicio')
  return (
    <Pagina titulo={`Olá, ${usuario?.nome.replace('[DEMO] ', '').split(' ')[0]}`} descricao={d?.foco ? FOCO[d.foco] : 'Veja o que precisa da sua atenção.'}>
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        {d && d.papel === 'ADMIN_CK' && (
          <div className="grade-4">
            <Indicador valor={d.instituicoes_pendentes} texto="Instituições aguardando análise" href="/admin/instituicoes" />
            <Indicador valor={d.instituicoes_ativas} texto="Instituições ativas" href="/admin/instituicoes" />
            <Indicador valor={d.oportunidades_em_analise} texto="Oportunidades para moderar" href="/admin/oportunidades" />
            <Indicador valor={d.mapeamentos_propostos} texto="Mapeamentos para validar" href="/admin/conhecimento" />
          </div>
        )}
        {d && d.papel === 'ADMIN_CK' && <PainelAdmin />}
        {d && (d.papel === 'GESTOR' || d.papel === 'SECRETARIA') && (
          <>
            <div className="grade-4">
              <Indicador valor={d.alunos} texto="Alunos ativos" href="/usuarios" />
              <Indicador valor={d.professores} texto="Professores ativos" href="/usuarios" />
              <Indicador valor={d.contas_pendentes} texto="Contas ainda não ativadas" href="/usuarios" />
              <Indicador valor={d.ptds_em_analise} texto="PTDs aguardando validação" href="/ptds" />
            </div>
            {d.turmas_sem_professor > 0 && <div className="alerta aviso mt">{d.turmas_sem_professor} disciplina(s) de turma sem professor vinculado. <Link to="/turmas">Ver turmas</Link></div>}
            <div className="cartao mt">
              <h2>Comunicados recentes</h2>
              <Estado vazio={!d.comunicados_recentes.length} mensagemVazia="Nenhum comunicado publicado." acaoVazia={<Link to="/comunicados" className="botao pequeno">Publicar comunicado</Link>}>
                <ul className="lista">{d.comunicados_recentes.map((c: Linha) => <li key={c.id}><Link to={`/comunicados/${c.id}`}>{c.titulo}</Link> <span className="mudo pequeno">· {fmtDataHora(c.publicado_em)}</span></li>)}</ul>
              </Estado>
            </div>
          </>
        )}
        {d && d.papel === 'PROFESSOR' && (
          <>
            <div className="grade-3">
              <Indicador valor={d.a_corrigir} texto="Entregas para corrigir" href="/atividades" />
              <Indicador valor={d.duvidas_abertas} texto="Dúvidas sem resposta" href="/duvidas" />
              <Indicador valor={d.turmas} texto="Turmas" href="/disciplinas" />
            </div>
            <div className="cartao mt">
              <h2>Próximos prazos</h2>
              <Estado vazio={!d.proximos_prazos.length} mensagemVazia="Nenhuma atividade com prazo futuro." acaoVazia={<Link to="/disciplinas" className="botao pequeno">Publicar atividade</Link>}>
                <ul className="lista">{d.proximos_prazos.map((a: Linha) => <li key={a.id}><Link to={`/atividades/${a.id}`}>{a.titulo}</Link> <span className="mudo pequeno">· {fmtDataHora(a.prazo)}</span></li>)}</ul>
              </Estado>
            </div>
          </>
        )}
        {d && d.papel === 'ALUNO' && (
          <>
            <Fala>{dica(d)}</Fala>
            <div className="grade-3">
              <Indicador valor={d.pendentes.length} texto="Atividades pendentes" href="/atividades" />
              <Indicador valor={d.comunicados_nao_lidos} texto="Comunicados não lidos" href="/comunicados" />
              {d.foco === 'HABITOS' ? <Indicador valor={d.estudo_hoje.length} texto="Estudos de hoje" href="/calendario" /> : <Indicador valor={d.objetivos} texto="Objetivos acadêmicos" href="/objetivos" />}
            </div>
            <div className="grade-2 mt">
              <div className="cartao">
                <h2>Atividades pendentes</h2>
                <Estado vazio={!d.pendentes.length} mensagemVazia="Tudo em dia por aqui.">
                  <ul className="lista">{d.pendentes.map((a: Linha) => <li key={a.id}><Link to={`/atividades/${a.id}`}>{a.titulo}</Link><div className="mudo pequeno">{a.disciplina_nome} · prazo {fmtDataHora(a.prazo)}</div></li>)}</ul>
                </Estado>
              </div>
              <div className="cartao">
                <h2>Estudar hoje</h2>
                <Estado vazio={!d.estudo_hoje.length} mensagemVazia={d.foco === 'HABITOS' ? 'Use a agenda pessoal para organizar seus estudos.' : 'Nenhum estudo planejado para hoje.'}
                  acaoVazia={<Link to={d.foco === 'HABITOS' ? '/calendario' : '/plano-de-estudos'} className="botao pequeno">{d.foco === 'HABITOS' ? 'Abrir agenda' : 'Montar plano de estudos'}</Link>}>
                  <ul className="lista">{d.estudo_hoje.map((p: Linha) => <li key={p.id}>{p.topico_nome} · {p.minutos} min <Selo valor={p.status} /></li>)}</ul>
                </Estado>
              </div>
            </div>
          </>
        )}
      </Estado>
    </Pagina>
  )
}

function PainelAdmin() {
  const { dados } = useDados<Linha>('/admin/indicadores')
  if (!dados) return null
  return (
    <div className="grade-2 mt">
      <div className="cartao">
        <h2>Instituições por status</h2>
        <Tabela colunas={['Status', 'Total']}>{dados.instituicoes_por_status.map((r: Linha) => <tr key={r.status}><td><Selo valor={r.status} /></td><td>{r.total}</td></tr>)}</Tabela>
      </div>
      <div className="cartao">
        <h2>Uso da plataforma</h2>
        <Tabela colunas={['Perfil', 'Total', 'Ativos']}>{dados.usuarios_por_papel.map((r: Linha) => <tr key={r.papel}><td>{rotulo(r.papel)}</td><td>{r.total}</td><td>{r.ativos}</td></tr>)}</Tabela>
        <p className="mt mudo pequeno">Acessos nos últimos 7 dias: {dados.acessos_7_dias} · Entregas em 30 dias: {dados.entregas_30_dias} · Oportunidades publicadas: {dados.oportunidades_publicadas}</p>
      </div>
    </div>
  )
}

export function Notificacoes() {
  const navegar = useNavigate()
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/notificacoes')
  const abrir = async (n: Linha) => {
    if (!n.lida_em) await api.post(`/notificacoes/${n.id}/lida`)
    if (n.link) navegar(n.link)
    else recarregar()
  }
  return (
    <Pagina titulo="Notificações" acao={<button className="botao secundario" onClick={() => api.post('/notificacoes/lidas').then(recarregar)}>Marcar todas como lidas</button>}>
      <PushConfig />
      <div className="cartao">
        <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Você não tem notificações.">
          <ul className="lista">
            {dados?.map((n) => (
              <li key={n.id}>
                <button className="botao terciario" style={{ fontWeight: n.lida_em ? 400 : 700, textAlign: 'left' }} onClick={() => abrir(n)}>{n.titulo}</button>
                <div className="mudo pequeno">{fmtDataHora(n.criada_em)}{!n.lida_em && ' · não lida'}</div>
              </li>
            ))}
          </ul>
        </Estado>
      </div>
    </Pagina>
  )
}

function base64ParaUint8(b64: string) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4)
  const bin = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'))
  return Uint8Array.from(bin, (c) => c.charCodeAt(0))
}

function PushConfig() {
  const { dados } = useDados<{ ativo: boolean; chave_publica: string }>('/notificacoes/push')
  const [estado, setEstado] = useState<string | null>(null)
  const [inscrito, setInscrito] = useState(false)
  useEffect(() => {
    navigator.serviceWorker?.ready.then((r) => r.pushManager.getSubscription()).then((s) => setInscrito(!!s)).catch(() => undefined)
  }, [])
  if (!dados?.ativo || !('serviceWorker' in navigator) || !('PushManager' in window)) return null
  const ativar = async () => {
    try {
      if ((await Notification.requestPermission()) !== 'granted') return setEstado('Permissão de notificações negada no navegador.')
      const reg = await navigator.serviceWorker.ready
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64ParaUint8(dados.chave_publica) })
      const j = sub.toJSON()
      await api.post('/notificacoes/push', { endpoint: j.endpoint, p256dh: j.keys?.p256dh, auth: j.keys?.auth })
      setInscrito(true)
      setEstado('Notificações neste dispositivo ativadas.')
    } catch {
      setEstado('Não foi possível ativar as notificações neste dispositivo.')
    }
  }
  const desativar = async () => {
    const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription()
    if (sub) {
      await api.del('/notificacoes/push?endpoint=' + encodeURIComponent(sub.endpoint))
      await sub.unsubscribe()
    }
    setInscrito(false)
    setEstado('Notificações neste dispositivo desativadas.')
  }
  return (
    <div className="cartao" style={{ marginBottom: 16 }}>
      <Aviso texto={estado} tipo="sucesso" fechar={() => setEstado(null)} />
      <div className="linha" style={{ justifyContent: 'space-between' }}>
        <span>Receba avisos mesmo com o ConneCK fechado.</span>
        {inscrito ? <button className="botao secundario pequeno" onClick={desativar}>Desativar neste dispositivo</button> : <button className="botao pequeno" onClick={ativar}>Ativar notificações</button>}
      </div>
    </div>
  )
}

export function Preferencias() {
  const [p, setP] = useState<Prefs>(lerPreferencias())
  const mudar = (n: Partial<Prefs>) => {
    const novo = { ...p, ...n }
    setP(novo)
    salvarPreferencias(novo)
  }
  useEffect(() => aplicarPreferencias(p), [p])
  return (
    <Pagina titulo="Preferências e acessibilidade" descricao="As preferências ficam salvas neste dispositivo.">
      <div className="cartao pilha">
        <div className="campo">
          <label htmlFor="tema">Tema</label>
          <select id="tema" value={p.tema} onChange={(e) => mudar({ tema: e.target.value as Prefs['tema'] })}>
            <option value="escuro">Escuro</option>
            <option value="claro">Claro</option>
          </select>
        </div>
        <div className="campo">
          <label htmlFor="fonte">Tamanho do texto: {p.fonte}%</label>
          <input id="fonte" type="range" min={90} max={150} step={10} value={p.fonte} onChange={(e) => mudar({ fonte: Number(e.target.value) })} />
        </div>
        <label className="checkbox"><input type="checkbox" checked={p.contraste} onChange={(e) => mudar({ contraste: e.target.checked })} /> Alto contraste</label>
        <label className="checkbox"><input type="checkbox" checked={p.reduzirMovimento} onChange={(e) => mudar({ reduzirMovimento: e.target.checked })} /> Reduzir animações</label>
      </div>
    </Pagina>
  )
}

export function Sessoes() {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/sessoes')
  return (
    <Pagina titulo="Sessões e segurança" descricao="Dispositivos com acesso à sua conta." acao={<button className="botao secundario" onClick={() => api.del('/sessoes').then(recarregar)}>Encerrar as outras sessões</button>}>
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        <Tabela colunas={['Dispositivo', 'Início', 'Último acesso', '']}>
          {dados?.map((s) => (
            <tr key={s.id}>
              <td className="pequeno">{s.agente}{s.atual && <> <Selo valor="ATIVA" texto="Esta sessão" /></>}</td>
              <td>{fmtDataHora(s.criada_em)}</td>
              <td>{fmtDataHora(s.ultimo_acesso)}</td>
              <td>{!s.atual && <button className="botao secundario pequeno" onClick={() => api.del('/sessoes/' + s.id).then(recarregar)}>Encerrar</button>}</td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <p className="mt mudo pequeno">Para trocar sua senha, use a opção "Esqueci minha senha" na tela de entrada. Data de referência: {fmtData(new Date().toISOString())}.</p>
    </Pagina>
  )
}
