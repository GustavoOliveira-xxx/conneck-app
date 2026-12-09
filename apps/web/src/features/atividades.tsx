import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, ApiError, Linha, qs } from '../lib/api'
import { bytes, deInputDataHora, fmtData, fmtDataHora, hojeIso, paraInputDataHora, rotulo } from '../lib/formato'
import { lerRascunho, salvarRascunho } from '../lib/rascunhos'
import { useSessao } from '../lib/sessao'
import { useDados } from '../lib/useDados'
import { Abas, Aviso, Campo, ErroForm, Estado, Modal, opcoesDe, Pagina, Selo, Tabela, useFormulario } from '../components/ui'
import { comemorar } from '../components/efeitos'
import { ListaComunicados, ListaDuvidas, NovoComunicado, useVinculos } from './comunicacao'

export function Anexos({ tipo, donoId, editavel }: { tipo: string; donoId: string; editavel: boolean }) {
  const { dados, recarregar } = useDados<Linha[]>(`/anexos${qs({ tipo, donoId })}`)
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const enviar = async (f: File) => {
    const fd = new FormData()
    fd.append('arquivo', f)
    setEnviando(true)
    setErro(null)
    try {
      await api.post(`/anexos${qs({ tipo, donoId })}`, fd)
      recarregar()
    } catch (e) {
      setErro((e as ApiError).message)
    } finally {
      setEnviando(false)
    }
  }
  return (
    <div className="pilha">
      {dados && dados.length > 0 && (
        <ul className="lista">
          {dados.map((a) => (
            <li key={a.id} className="linha" style={{ justifyContent: 'space-between' }}>
              <a href={`/api/anexos/${a.id}`}>{a.nome}</a>
              <span className="linha mudo pequeno">{bytes(a.tamanho)}{editavel && <button className="botao terciario pequeno" onClick={() => api.del(`/anexos/${a.id}`).then(recarregar)}>Remover</button>}</span>
            </li>
          ))}
        </ul>
      )}
      {erro && <div className="alerta erro">{erro}</div>}
      {editavel && (
        <label className="campo">
          <span className="pequeno">{enviando ? 'Enviando...' : 'Anexar arquivo (PDF, imagem, documento ou planilha, até 10 MB)'}</span>
          <input type="file" disabled={enviando} onChange={(e) => { const f = e.target.files?.[0]; if (f) enviar(f); e.target.value = '' }} />
        </label>
      )}
    </div>
  )
}

export function NovaAtividade({ aberto, fechar, turmaDisciplinaId }: { aberto: boolean; fechar: (ok?: boolean) => void; turmaDisciplinaId?: string }) {
  const vinculos = useVinculos()
  const form = useFormulario({ tipo: 'ATIVIDADE', notaMaxima: 10, turmaDisciplinaId, aceitaAtraso: false })
  return (
    <Modal titulo="Publicar atividade" aberto={aberto} fechar={() => fechar()}>
      <form className="pilha" onSubmit={(e) => {
        e.preventDefault()
        form.enviar(async (v) => {
          await api.post('/atividades', { ...v, prazo: deInputDataHora(v.prazo || ''), notaMaxima: Number(v.notaMaxima) })
          form.redefinir()
          fechar(true)
        })
      }}>
        <ErroForm form={form} />
        <Campo rotulo="Turma e disciplina" nome="turmaDisciplinaId" form={form} tipo="select" opcoes={vinculos} obrigatorio />
        <div className="grade-2">
          <Campo rotulo="Tipo" nome="tipo" form={form} tipo="select" opcoes={opcoesDe(['ATIVIDADE', 'TRABALHO', 'AVALIACAO'])} obrigatorio />
          <Campo rotulo="Nota máxima" nome="notaMaxima" form={form} tipo="number" step="0.5" min="0.5" obrigatorio />
        </div>
        <Campo rotulo="Título" nome="titulo" form={form} obrigatorio />
        <Campo rotulo="Orientações" nome="descricao" form={form} tipo="textarea" />
        <Campo rotulo="Prazo de entrega" nome="prazo" form={form} tipo="datetime-local" />
        <Campo rotulo="Aceitar entregas após o prazo (marcadas como atrasadas)" nome="aceitaAtraso" form={form} tipo="checkbox" />
        <p className="mudo pequeno">Após publicar, abra a atividade para anexar arquivos.</p>
        <button className="botao" disabled={form.enviando}>Publicar</button>
      </form>
    </Modal>
  )
}

function ListaAtividades({ turmaDisciplinaId }: { turmaDisciplinaId?: string }) {
  const { usuario } = useSessao()
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/atividades' + qs({ turmaDisciplinaId }))
  const [nova, setNova] = useState(false)
  const professor = usuario?.papel === 'PROFESSOR'
  return (
    <>
      {professor && <button className="botao" style={{ marginBottom: 12 }} onClick={() => setNova(true)}>Publicar atividade</button>}
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhuma atividade publicada.">
        <Tabela colunas={['Atividade', 'Turma', 'Prazo', usuario?.papel === 'ALUNO' ? 'Situação' : 'Entregas']}>
          {dados?.map((a) => (
            <tr key={a.id}>
              <td><Link to={`/atividades/${a.id}`}>{a.titulo}</Link><div className="mudo pequeno">{rotulo(a.tipo)} · {a.disciplina_nome}</div></td>
              <td>{a.turma_nome}</td>
              <td>{fmtDataHora(a.prazo)}</td>
              <td>
                {usuario?.papel === 'ALUNO'
                  ? a.entrega_status && a.entrega_status !== 'RASCUNHO' ? <><Selo valor={a.entrega_status} />{a.nota != null && <span className="pequeno"> nota {a.nota}</span>}</> : <Selo valor="PENDENTE" texto={a.prazo && new Date(a.prazo) < new Date() ? 'Prazo encerrado' : 'Pendente'} />
                  : <>{a.entregas}{professor && a.a_corrigir > 0 && <> · <Selo valor="PENDENTE" texto={`${a.a_corrigir} a corrigir`} /></>}</>}
              </td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <NovaAtividade aberto={nova} turmaDisciplinaId={turmaDisciplinaId} fechar={(ok) => { setNova(false); if (ok) recarregar() }} />
    </>
  )
}

export function Atividades() {
  return (
    <Pagina titulo="Atividades" descricao="Atividades, trabalhos e avaliações.">
      <ListaAtividades />
    </Pagina>
  )
}

export function Disciplinas() {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/escola/vinculos')
  return (
    <Pagina titulo="Minhas disciplinas">
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Você ainda não está vinculado a nenhuma disciplina. Procure a secretaria.">
        <div className="grade-3">
          {dados?.map((v) => (
            <Link key={v.id} to={`/disciplinas/${v.id}`} className="cartao indicador">
              <h3>{v.disciplina_nome}</h3>
              <span className="mudo">{v.turma_nome}{v.professor_nome && ` · ${v.professor_nome}`}</span>
            </Link>
          ))}
        </div>
      </Estado>
    </Pagina>
  )
}

export function DisciplinaDetalhe() {
  const { id = '' } = useParams()
  const { usuario } = useSessao()
  const { dados: vinculos } = useDados<Linha[]>('/escola/vinculos')
  const v = vinculos?.find((x) => x.id === id)
  const [aba, setAba] = useState('atividades')
  const [aviso, setAviso] = useState(false)
  const [versaoAvisos, setVersaoAvisos] = useState(0)
  const professor = usuario?.papel === 'PROFESSOR'
  return (
    <Pagina titulo={v ? v.disciplina_nome : 'Disciplina'} descricao={v ? `${v.turma_nome}${v.professor_nome ? ' · ' + v.professor_nome : ''}` : undefined}>
      <Abas abas={[['atividades', 'Atividades'], ['materiais', 'Materiais'], ['avisos', 'Avisos'], ['conteudos', 'Conteúdos trabalhados'], ['duvidas', 'Dúvidas']]} atual={aba} mudar={setAba} />
      {aba === 'atividades' && <ListaAtividades turmaDisciplinaId={id} />}
      {aba === 'materiais' && <Materiais turmaDisciplinaId={id} editavel={professor} />}
      {aba === 'avisos' && (
        <>
          {professor && <button className="botao" style={{ marginBottom: 12 }} onClick={() => setAviso(true)}>Publicar aviso</button>}
          <ListaComunicados key={versaoAvisos} turmaDisciplinaId={id} />
          <NovoComunicado aberto={aviso} turmaDisciplinaId={id} fechar={(ok) => { setAviso(false); if (ok) setVersaoAvisos(versaoAvisos + 1) }} />
        </>
      )}
      {aba === 'conteudos' && <Conteudos turmaDisciplinaId={id} editavel={professor} />}
      {aba === 'duvidas' && <ListaDuvidas turmaDisciplinaId={id} />}
    </Pagina>
  )
}

function Materiais({ turmaDisciplinaId, editavel }: { turmaDisciplinaId: string; editavel: boolean }) {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/materiais' + qs({ turmaDisciplinaId }))
  const [novo, setNovo] = useState(false)
  const form = useFormulario({ turmaDisciplinaId })
  return (
    <>
      {editavel && <button className="botao" style={{ marginBottom: 12 }} onClick={() => setNovo(true)}>Publicar material</button>}
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum material publicado.">
        <div className="pilha">
          {dados?.map((m) => (
            <div className="cartao" key={m.id}>
              <div className="linha" style={{ justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>{m.titulo}</h3>
                {editavel && <button className="botao terciario pequeno" onClick={() => confirm('Excluir o material?') && api.del(`/materiais/${m.id}`).then(recarregar)}>Excluir</button>}
              </div>
              <div className="mudo pequeno">{m.autor_nome} · {fmtDataHora(m.criado_em)}</div>
              {m.descricao && <p className="texto-pre mt">{m.descricao}</p>}
              {m.link && <p><a href={m.link} target="_blank" rel="noopener noreferrer">{m.link}</a></p>}
              <Anexos tipo="MATERIAL" donoId={m.id} editavel={editavel} />
            </div>
          ))}
        </div>
      </Estado>
      <Modal titulo="Publicar material" aberto={novo} fechar={() => setNovo(false)}>
        <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post('/materiais', v); setNovo(false); form.redefinir({ turmaDisciplinaId }); recarregar() }) }}>
          <ErroForm form={form} />
          <Campo rotulo="Título" nome="titulo" form={form} obrigatorio />
          <Campo rotulo="Descrição" nome="descricao" form={form} tipo="textarea" />
          <Campo rotulo="Link externo" nome="link" form={form} tipo="url" placeholder="https://" />
          <p className="mudo pequeno">Depois de publicar, anexe arquivos no próprio material.</p>
          <button className="botao" disabled={form.enviando}>Publicar</button>
        </form>
      </Modal>
    </>
  )
}

function Conteudos({ turmaDisciplinaId, editavel }: { turmaDisciplinaId: string; editavel: boolean }) {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/pedagogico/conteudos' + qs({ turmaDisciplinaId }))
  const { dados: topicos } = useDados<Linha[]>(editavel ? '/conhecimento/topicos' : null)
  const form = useFormulario({ turmaDisciplinaId, data: hojeIso() })
  return (
    <div className="pilha">
      {editavel && (
        <form className="cartao pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post('/pedagogico/conteudos', { ...v, topicoId: v.topicoId || null }); form.redefinir({ turmaDisciplinaId, data: hojeIso() }); recarregar() }) }}>
          <h2>Registrar conteúdo trabalhado</h2>
          <ErroForm form={form} />
          <div className="grade-2">
            <Campo rotulo="Data da aula" nome="data" form={form} tipo="date" max={hojeIso()} obrigatorio />
            <Campo rotulo="Tópico da base de conhecimento" nome="topicoId" form={form} tipo="select" opcoes={(topicos || []).map((t) => ({ valor: t.id, rotulo: `${t.codigo ? t.codigo + ' · ' : ''}${t.nome}` }))} ajuda="Relacionar ao tópico permite conectar a aula aos objetivos dos alunos." />
          </div>
          <Campo rotulo="Descrição" nome="descricao" form={form} tipo="textarea" obrigatorio />
          <button className="botao" disabled={form.enviando}>Registrar</button>
        </form>
      )}
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum conteúdo registrado.">
        <Tabela colunas={['Data', 'Conteúdo', 'Tópico', ...(editavel ? [''] : [])]}>
          {dados?.map((c) => (
            <tr key={c.id}>
              <td>{fmtData(c.data)}</td>
              <td className="texto-pre">{c.descricao}</td>
              <td>{c.topico_nome || '-'}</td>
              {editavel && <td><button className="botao terciario pequeno" onClick={() => api.del(`/pedagogico/conteudos/${c.id}`).then(recarregar)}>Excluir</button></td>}
            </tr>
          ))}
        </Tabela>
      </Estado>
    </div>
  )
}

export function AtividadeDetalhe() {
  const { id = '' } = useParams()
  const { usuario } = useSessao()
  const { dados: a, erro, carregando, recarregar } = useDados<Linha>(`/atividades/${id}`)
  const professor = usuario?.papel === 'PROFESSOR'
  const [prazo, setPrazo] = useState(false)
  const formPrazo = useFormulario({})
  return (
    <Pagina titulo={a?.titulo || 'Atividade'} descricao={a ? `${rotulo(a.tipo)} · ${a.turma_nome} · ${a.disciplina_nome} · ${a.professor_nome}` : undefined}
      acao={professor && a && <button className="botao secundario" onClick={() => { formPrazo.redefinir({ prazo: paraInputDataHora(a.prazo), aceitaAtraso: a.aceita_atraso }); setPrazo(true) }}>Alterar prazo</button>}>
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        {a && (
          <>
            <div className="cartao">
              <div className="linha"><Selo valor="ENVIADA" texto={`Prazo: ${fmtDataHora(a.prazo)}`} /><span className="mudo pequeno">Nota máxima {a.nota_maxima}{a.aceita_atraso && ' · aceita entregas atrasadas'}</span></div>
              {a.descricao && <p className="texto-pre mt">{a.descricao}</p>}
              <Anexos tipo="ATIVIDADE" donoId={id} editavel={professor} />
            </div>
            {usuario?.papel === 'ALUNO' && <MinhaEntrega atividade={a} recarregar={recarregar} />}
            {a.entregas && <Entregas atividade={a} recarregar={recarregar} />}
          </>
        )}
      </Estado>
      <Modal titulo="Alterar prazo" aberto={prazo} fechar={() => setPrazo(false)}>
        <form className="pilha" onSubmit={(e) => { e.preventDefault(); formPrazo.enviar(async (v) => { await api.put(`/atividades/${id}/prazo`, { prazo: deInputDataHora(v.prazo || ''), aceitaAtraso: !!v.aceitaAtraso }); setPrazo(false); recarregar() }) }}>
          <ErroForm form={formPrazo} />
          <Campo rotulo="Novo prazo" nome="prazo" form={formPrazo} tipo="datetime-local" />
          <Campo rotulo="Aceitar entregas atrasadas" nome="aceitaAtraso" form={formPrazo} tipo="checkbox" />
          <button className="botao" disabled={formPrazo.enviando}>Salvar e avisar a turma</button>
        </form>
      </Modal>
    </Pagina>
  )
}

function MinhaEntrega({ atividade: a, recarregar }: { atividade: Linha; recarregar: () => void }) {
  const e = a.minha_entrega as Linha | null
  const aberta = !e || e.status === 'RASCUNHO' || e.status === 'REENVIO_SOLICITADO'
  const encerrada = a.prazo && new Date(a.prazo) < new Date() && !a.aceita_atraso && e?.status !== 'REENVIO_SOLICITADO'
  const chave = `entrega.${a.id}`
  const [texto, setTexto] = useState(() => lerRascunho(chave) || e?.texto || '')
  const [online, setOnline] = useState(navigator.onLine)
  const [msg, setMsg] = useState<string | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [rascunhoId, setRascunhoId] = useState<string | null>(e?.id || null)
  useEffect(() => {
    const on = () => setOnline(true)
    const off = () => setOnline(false)
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])
  useEffect(() => {
    if (aberta) salvarRascunho(chave, texto)
  }, [texto, chave, aberta])
  const enviar = async () => {
    setEnviando(true)
    setErro(null)
    try {
      await api.post(`/atividades/${a.id}/entrega`, { texto })
      salvarRascunho(chave, '')
      setMsg('Entrega enviada.')
      comemorar('Entrega enviada! Mandou bem!')
      recarregar()
    } catch (x) {
      setErro((x as ApiError).message)
    } finally {
      setEnviando(false)
    }
  }
  return (
    <div className="cartao">
      <h2>Minha entrega</h2>
      <Aviso texto={msg} fechar={() => setMsg(null)} />
      {e && e.status !== 'RASCUNHO' && (
        <div className="pilha" style={{ marginBottom: 12 }}>
          <div className="linha"><Selo valor={e.status} /><span className="mudo pequeno">Enviada em {fmtDataHora(e.enviada_em)} · tentativa {e.tentativas}</span></div>
          {e.nota != null && <p><strong>Nota: {e.nota}</strong> de {a.nota_maxima}</p>}
          {e.devolutiva && <div className="alerta"><strong>Devolutiva:</strong><p className="texto-pre">{e.devolutiva}</p></div>}
          {!aberta && e.texto && <p className="texto-pre">{e.texto}</p>}
        </div>
      )}
      {!aberta && e && <Anexos tipo="ENTREGA" donoId={e.id} editavel={false} />}
      {aberta && encerrada && <div className="alerta aviso">O prazo desta atividade terminou.</div>}
      {aberta && !encerrada && (
        <div className="pilha">
          {!online && <div className="alerta aviso">Você está sem conexão. O texto fica salvo neste dispositivo e poderá ser enviado quando a conexão voltar.</div>}
          <label htmlFor="resposta">Resposta</label>
          <textarea id="resposta" value={texto} onChange={(x) => setTexto(x.target.value)} rows={8} />
          <span className="mudo pequeno">Rascunho salvo automaticamente neste dispositivo.</span>
          {rascunhoId ? <Anexos tipo="ENTREGA" donoId={rascunhoId} editavel={online} />
            : <button className="botao secundario pequeno" disabled={!online} onClick={() => api.post<Linha>(`/atividades/${a.id}/rascunho`).then((r) => setRascunhoId(r.id)).catch((x: ApiError) => setErro(x.message))}>Anexar arquivos</button>}
          {erro && <div className="alerta erro">{erro}</div>}
          <button className="botao" disabled={!online || enviando} onClick={enviar}>{enviando ? 'Enviando...' : 'Enviar entrega'}</button>
        </div>
      )}
    </div>
  )
}

function Entregas({ atividade: a, recarregar }: { atividade: Linha; recarregar: () => void }) {
  const { usuario } = useSessao()
  const [sel, setSel] = useState<Linha | null>(null)
  const form = useFormulario({})
  const professor = usuario?.papel === 'PROFESSOR'
  const entregues = a.entregas.filter((x: Linha) => x.enviada_em).length
  return (
    <div className="cartao">
      <h2>Entregas ({entregues} de {a.entregas.length})</h2>
      <Tabela colunas={['Aluno', 'Situação', 'Enviada em', 'Nota', '']}>
        {a.entregas.map((x: Linha) => (
          <tr key={x.aluno_id}>
            <td>{x.aluno_nome}</td>
            <td>{x.enviada_em ? <Selo valor={x.status} /> : <Selo valor="RASCUNHO" texto="Não entregue" />}</td>
            <td>{fmtDataHora(x.enviada_em)}</td>
            <td>{x.nota ?? '-'}</td>
            <td>{x.enviada_em && professor && <button className="botao secundario pequeno" onClick={() => { setSel(x); form.redefinir({ nota: x.nota ?? '', devolutiva: x.devolutiva ?? '' }) }}>Corrigir</button>}</td>
          </tr>
        ))}
      </Tabela>
      <Modal titulo={`Correção: ${sel?.aluno_nome || ''}`} aberto={!!sel} fechar={() => setSel(null)}>
        {sel && (
          <div className="pilha">
            <div className="mudo pequeno">Tentativa {sel.tentativas} · {fmtDataHora(sel.enviada_em)}</div>
            {sel.texto ? <p className="texto-pre cartao">{sel.texto}</p> : <p className="mudo">Sem texto.</p>}
            <Anexos tipo="ENTREGA" donoId={sel.id} editavel={false} />
            <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.put(`/atividades/entregas/${sel.id}/correcao`, { nota: Number(v.nota), devolutiva: v.devolutiva }); setSel(null); recarregar() }) }}>
              <ErroForm form={form} />
              <Campo rotulo={`Nota (máximo ${a.nota_maxima})`} nome="nota" form={form} tipo="number" step="0.1" min="0" max={a.nota_maxima} obrigatorio />
              <Campo rotulo="Devolutiva" nome="devolutiva" form={form} tipo="textarea" />
              <div className="linha">
                <button className="botao" disabled={form.enviando}>Salvar correção</button>
                <button type="button" className="botao secundario" disabled={form.enviando} onClick={() => form.enviar(async (v) => { await api.post(`/atividades/entregas/${sel.id}/reenvio`, { devolutiva: v.devolutiva }); setSel(null); recarregar() })}>Solicitar reenvio</button>
              </div>
            </form>
          </div>
        )}
      </Modal>
    </div>
  )
}

export function Historico() {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/atividades/historico')
  return (
    <Pagina titulo="Histórico de entregas e avaliações">
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhuma entrega ainda.">
        <Tabela colunas={['Atividade', 'Disciplina', 'Enviada em', 'Situação', 'Nota']}>
          {dados?.map((e) => (
            <tr key={e.id}>
              <td><Link to={`/atividades/${e.atividade_id}`}>{e.titulo}</Link></td>
              <td>{e.disciplina_nome}</td>
              <td>{fmtDataHora(e.enviada_em)}</td>
              <td><Selo valor={e.status} /></td>
              <td>{e.nota != null ? `${e.nota} / ${e.nota_maxima}` : '-'}</td>
            </tr>
          ))}
        </Tabela>
      </Estado>
    </Pagina>
  )
}
