import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, Linha, qs } from '../lib/api'
import { deInputDataHora, fmtData, fmtDataHora, hojeIso, rotulo } from '../lib/formato'
import { eh, useSessao } from '../lib/sessao'
import { useDados } from '../lib/useDados'
import { Campo, ErroForm, Estado, Modal, opcoesDe, Pagina, Selo, Tabela, useFormulario } from '../components/ui'

const CATEGORIAS = ['GERAL', 'FERIADO', 'SUSPENSAO', 'HORARIO', 'EVENTO', 'REUNIAO', 'ADMINISTRATIVO']

export function useVinculos() {
  const { dados } = useDados<Linha[]>('/escola/vinculos')
  return (dados || []).map((v) => ({ valor: v.id, rotulo: `${v.turma_nome} · ${v.disciplina_nome}` }))
}

function useTurmas(ativo: boolean) {
  const { dados } = useDados<Linha[]>(ativo ? '/escola/turmas' : null)
  return (dados || []).map((t) => ({ valor: t.id, rotulo: t.nome }))
}

export function NovoComunicado({ aberto, fechar, turmaDisciplinaId }: { aberto: boolean; fechar: (ok?: boolean) => void; turmaDisciplinaId?: string }) {
  const { usuario } = useSessao()
  const professor = usuario?.papel === 'PROFESSOR'
  const vinculos = useVinculos()
  const turmas = useTurmas(!professor && aberto)
  const form = useFormulario({ categoria: professor ? 'DISCIPLINA' : 'GERAL', turmaDisciplinaId, exigeCiencia: false })
  return (
    <Modal titulo={professor ? 'Publicar aviso da disciplina' : 'Publicar comunicado'} aberto={aberto} fechar={() => fechar()}>
      <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post('/comunicados', v); form.redefinir(); fechar(true) }) }}>
        <ErroForm form={form} />
        {professor ? (
          <Campo rotulo="Turma e disciplina" nome="turmaDisciplinaId" form={form} tipo="select" opcoes={vinculos} obrigatorio />
        ) : (
          <div className="grade-2">
            <Campo rotulo="Categoria" nome="categoria" form={form} tipo="select" opcoes={opcoesDe(CATEGORIAS)} obrigatorio />
            <Campo rotulo="Turma (vazio para toda a escola)" nome="turmaId" form={form} tipo="select" opcoes={turmas} />
          </div>
        )}
        <Campo rotulo="Título" nome="titulo" form={form} obrigatorio />
        <Campo rotulo="Mensagem" nome="corpo" form={form} tipo="textarea" obrigatorio />
        <Campo rotulo="Exigir confirmação de ciência" nome="exigeCiencia" form={form} tipo="checkbox" />
        <button className="botao" disabled={form.enviando}>Publicar</button>
      </form>
    </Modal>
  )
}

export function ListaComunicados({ turmaDisciplinaId }: { turmaDisciplinaId?: string }) {
  const [categoria, setCategoria] = useState('')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/comunicados' + qs({ categoria, turmaDisciplinaId }))
  return (
    <>
      {!turmaDisciplinaId && (
        <div className="linha" style={{ marginBottom: 12 }}>
          <label htmlFor="cat" className="pequeno">Categoria</label>
          <select id="cat" value={categoria} onChange={(e) => setCategoria(e.target.value)} style={{ width: 'auto' }}>
            <option value="">Todas</option>
            {[...CATEGORIAS, 'DISCIPLINA'].map((c) => <option key={c} value={c}>{rotulo(c)}</option>)}
          </select>
        </div>
      )}
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum comunicado.">
        <div className="pilha">
          {dados?.map((c) => (
            <Link key={c.id} to={`/comunicados/${c.id}`} className="cartao" style={{ textDecoration: 'none', color: 'inherit', fontWeight: c.lido_em ? 400 : 600 }}>
              <div className="linha" style={{ justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>{c.titulo}</h3>
                <div className="linha">
                  <Selo valor={c.categoria} />
                  {!c.lido_em && <Selo valor="ENVIADA" texto="Novo" />}
                  {c.exige_ciencia && !c.ciente_em && <Selo valor="PENDENTE" texto="Ciência pendente" />}
                </div>
              </div>
              <div className="mudo pequeno">{c.autor_nome} · {fmtDataHora(c.publicado_em)}{c.turma_nome && ` · ${c.turma_nome}`}{c.disciplina_nome && ` · ${c.disciplina_nome}`}</div>
            </Link>
          ))}
        </div>
      </Estado>
    </>
  )
}

export function Comunicados() {
  const { usuario } = useSessao()
  const [novo, setNovo] = useState(false)
  const [versao, setVersao] = useState(0)
  return (
    <Pagina titulo="Comunicados" descricao="Avisos oficiais da escola e das disciplinas."
      acao={eh(usuario, 'GESTOR', 'SECRETARIA', 'PROFESSOR') && <button className="botao" onClick={() => setNovo(true)}>Publicar</button>}>
      <ListaComunicados key={versao} />
      <NovoComunicado aberto={novo} fechar={(ok) => { setNovo(false); if (ok) setVersao(versao + 1) }} />
    </Pagina>
  )
}

export function ComunicadoDetalhe() {
  const { id } = useParams()
  const { dados: c, erro, carregando, recarregar } = useDados<Linha>(`/comunicados/${id}`)
  return (
    <Pagina titulo={c?.titulo || 'Comunicado'}>
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        {c && (
          <>
            <div className="cartao">
              <div className="linha"><Selo valor={c.categoria} /><span className="mudo pequeno">{c.autor_nome} · {fmtDataHora(c.publicado_em)}{c.turma_nome && ` · ${c.turma_nome}`}</span></div>
              <p className="texto-pre mt">{c.corpo}</p>
              {c.exige_ciencia && (c.ciente_em
                ? <div className="alerta sucesso">Ciência confirmada em {fmtDataHora(c.ciente_em)}.</div>
                : <button className="botao" onClick={() => api.post(`/comunicados/${id}/ciencia`).then(recarregar)}>Estou ciente</button>)}
            </div>
            {c.leituras && (
              <div className="cartao">
                <h2>Leituras ({c.leituras.length})</h2>
                <Tabela colunas={['Nome', 'Perfil', 'Lido em', 'Ciência']}>
                  {c.leituras.map((l: Linha, i: number) => <tr key={i}><td>{l.nome}</td><td>{rotulo(l.papel)}</td><td>{fmtDataHora(l.lido_em)}</td><td>{c.exige_ciencia ? fmtDataHora(l.ciente_em) : '-'}</td></tr>)}
                </Tabela>
              </div>
            )}
          </>
        )}
      </Estado>
    </Pagina>
  )
}

function inicioMes(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

function iso(d: Date) {
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function Calendario() {
  const { usuario } = useSessao()
  const [mes, setMes] = useState(inicioMes(new Date()))
  const fim = new Date(mes.getFullYear(), mes.getMonth() + 1, 0)
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/calendario' + qs({ de: iso(mes), ate: iso(fim) }))
  const [evento, setEvento] = useState(false)
  const [pessoal, setPessoal] = useState(false)
  const formEvento = useFormulario({ tipo: 'EVENTO' })
  const formPessoal = useFormulario({})
  const turmas = useTurmas(evento)
  const podeEvento = eh(usuario, 'GESTOR', 'SECRETARIA', 'PROFESSOR')
  const dias: Record<string, Linha[]> = {}
  dados?.forEach((i) => {
    const d = new Date(i.inicio)
    const k = i.origem === 'ESTUDO' || i.origem === 'PROCESSO' ? String(i.inicio).slice(0, 10) : iso(d)
    if (k >= iso(mes) && k <= iso(fim)) (dias[k] ||= []).push(i)
  })
  const titulo = mes.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  return (
    <Pagina titulo="Calendário" descricao="Eventos da escola, prazos, estudos e compromissos pessoais."
      acao={<div className="linha">
        <button className="botao secundario" onClick={() => setPessoal(true)}>Compromisso pessoal</button>
        {podeEvento && <button className="botao" onClick={() => setEvento(true)}>{usuario?.papel === 'PROFESSOR' ? 'Agendar prova' : 'Novo evento'}</button>}
      </div>}>
      <div className="linha" style={{ marginBottom: 16 }}>
        <button className="botao secundario pequeno" onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() - 1, 1))}>Mês anterior</button>
        <strong style={{ textTransform: 'capitalize' }}>{titulo}</strong>
        <button className="botao secundario pequeno" onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() + 1, 1))}>Próximo mês</button>
        <button className="botao terciario pequeno" onClick={() => setMes(inicioMes(new Date()))}>Hoje</button>
      </div>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!Object.keys(dias).length} mensagemVazia="Nada agendado neste mês.">
        <div className="pilha">
          {Object.keys(dias).sort().map((k) => (
            <div className="cartao" key={k} style={k === hojeIso() ? { borderColor: 'var(--azul)' } : undefined}>
              <h3>{fmtData(k)}{k === hojeIso() && ' · hoje'}</h3>
              <ul className="lista">
                {dias[k].map((i) => (
                  <li key={i.origem + i.id} className="linha" style={{ justifyContent: 'space-between' }}>
                    <span>
                      <Selo valor={i.origem === 'ATIVIDADE' ? 'PENDENTE' : undefined} texto={{ EVENTO: rotulo(i.tipo), ATIVIDADE: 'Prazo', PESSOAL: 'Pessoal', PROCESSO: 'Processo seletivo', ESTUDO: 'Estudo' }[i.origem as string]} />{' '}
                      {i.link ? <Link to={i.link}>{i.titulo}</Link> : i.titulo}
                      {i.origem !== 'ESTUDO' && i.origem !== 'PROCESSO' && <span className="mudo pequeno"> · {new Date(i.inicio).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>}
                      {i.turma_nome && <span className="mudo pequeno"> · {i.turma_nome}</span>}
                      {i.descricao && <div className="mudo pequeno">{i.descricao}</div>}
                    </span>
                    {i.origem === 'PESSOAL' && (
                      <span className="linha">
                        {i.tipo !== 'CONCLUIDO' && <button className="botao secundario pequeno" onClick={() => api.put(`/agenda/${i.id}`, { titulo: i.titulo, inicio: i.inicio, fim: i.fim, concluido: true }).then(recarregar)}>Concluir</button>}
                        <button className="botao terciario pequeno" onClick={() => api.del(`/agenda/${i.id}`).then(recarregar)}>Excluir</button>
                      </span>
                    )}
                    {i.origem === 'EVENTO' && eh(usuario, 'GESTOR', 'SECRETARIA') && <button className="botao terciario pequeno" onClick={() => confirm('Excluir este evento?') && api.del(`/eventos/${i.id}`).then(recarregar)}>Excluir</button>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Estado>
      <Modal titulo={usuario?.papel === 'PROFESSOR' ? 'Agendar prova' : 'Novo evento'} aberto={evento} fechar={() => setEvento(false)}>
        <form className="pilha" onSubmit={(e) => {
          e.preventDefault()
          formEvento.enviar(async (v) => {
            await api.post('/eventos', { ...v, tipo: usuario?.papel === 'PROFESSOR' ? 'PROVA' : v.tipo, inicio: deInputDataHora(v.inicio), fim: deInputDataHora(v.fim || '') })
            setEvento(false); formEvento.redefinir(); recarregar()
          })
        }}>
          <ErroForm form={formEvento} />
          <Campo rotulo="Título" nome="titulo" form={formEvento} obrigatorio />
          {usuario?.papel !== 'PROFESSOR' && <Campo rotulo="Tipo" nome="tipo" form={formEvento} tipo="select" opcoes={opcoesDe(['EVENTO', 'PROVA', 'FERIADO', 'RECESSO', 'REUNIAO', 'AULA'])} obrigatorio />}
          <Campo rotulo={usuario?.papel === 'PROFESSOR' ? 'Turma' : 'Turma (vazio para toda a escola)'} nome="turmaId" form={formEvento} tipo="select" opcoes={turmas} obrigatorio={usuario?.papel === 'PROFESSOR'} />
          <div className="grade-2">
            <Campo rotulo="Início" nome="inicio" form={formEvento} tipo="datetime-local" obrigatorio />
            <Campo rotulo="Fim" nome="fim" form={formEvento} tipo="datetime-local" />
          </div>
          <Campo rotulo="Descrição" nome="descricao" form={formEvento} tipo="textarea" />
          <button className="botao" disabled={formEvento.enviando}>Salvar</button>
        </form>
      </Modal>
      <Modal titulo="Compromisso pessoal" aberto={pessoal} fechar={() => setPessoal(false)}>
        <form className="pilha" onSubmit={(e) => {
          e.preventDefault()
          formPessoal.enviar(async (v) => {
            await api.post('/agenda', { titulo: v.titulo, inicio: deInputDataHora(v.inicio), fim: deInputDataHora(v.fim || ''), concluido: false })
            setPessoal(false); formPessoal.redefinir(); recarregar()
          })
        }}>
          <ErroForm form={formPessoal} />
          <Campo rotulo="Título" nome="titulo" form={formPessoal} obrigatorio />
          <div className="grade-2">
            <Campo rotulo="Início" nome="inicio" form={formPessoal} tipo="datetime-local" obrigatorio />
            <Campo rotulo="Fim" nome="fim" form={formPessoal} tipo="datetime-local" />
          </div>
          <button className="botao" disabled={formPessoal.enviando}>Salvar</button>
        </form>
      </Modal>
    </Pagina>
  )
}

export function ListaDuvidas({ turmaDisciplinaId }: { turmaDisciplinaId?: string }) {
  const { usuario } = useSessao()
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/duvidas' + qs({ turmaDisciplinaId }))
  const vinculos = useVinculos()
  const form = useFormulario({ turmaDisciplinaId })
  const [respostas, setRespostas] = useState<Record<string, string>>({})
  const aluno = usuario?.papel === 'ALUNO'
  return (
    <div className="pilha">
      {aluno && (
        <form className="cartao pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post('/duvidas', v); form.redefinir({ turmaDisciplinaId }); recarregar() }) }}>
          <h2>Enviar dúvida</h2>
          <ErroForm form={form} />
          {!turmaDisciplinaId && <Campo rotulo="Disciplina" nome="turmaDisciplinaId" form={form} tipo="select" opcoes={vinculos} obrigatorio />}
          <Campo rotulo="Sua dúvida" nome="pergunta" form={form} tipo="textarea" obrigatorio />
          <button className="botao" disabled={form.enviando}>Enviar</button>
        </form>
      )}
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhuma dúvida registrada.">
        {dados?.map((d) => (
          <div className="cartao" key={d.id}>
            <div className="mudo pequeno">{d.turma_nome} · {d.disciplina_nome} · {aluno ? 'você' : d.aluno_nome} · {fmtDataHora(d.criada_em)}</div>
            <p className="texto-pre mt">{d.pergunta}</p>
            {d.resposta ? (
              <div className="alerta"><strong>Resposta de {d.respondida_por_nome}:</strong><p className="texto-pre">{d.resposta}</p></div>
            ) : usuario?.papel === 'PROFESSOR' ? (
              <form className="pilha" onSubmit={(e) => { e.preventDefault(); api.post(`/duvidas/${d.id}/resposta`, { resposta: respostas[d.id] || '' }).then(recarregar).catch((x) => alert(x.message)) }}>
                <label className="pequeno" htmlFor={'r' + d.id}>Resposta</label>
                <textarea id={'r' + d.id} value={respostas[d.id] || ''} onChange={(e) => setRespostas({ ...respostas, [d.id]: e.target.value })} required />
                <button className="botao pequeno">Responder</button>
              </form>
            ) : <Selo valor="PENDENTE" texto="Aguardando resposta" />}
          </div>
        ))}
      </Estado>
    </div>
  )
}

export function Duvidas() {
  return (
    <Pagina titulo="Dúvidas pedagógicas" descricao="Converse com seus professores sobre os conteúdos.">
      <ListaDuvidas />
    </Pagina>
  )
}
