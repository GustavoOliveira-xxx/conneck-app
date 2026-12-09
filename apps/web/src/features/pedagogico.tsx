import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, ApiError, Linha, qs } from '../lib/api'
import { fmtDataHora, rotulo } from '../lib/formato'
import { useSessao } from '../lib/sessao'
import { useDados } from '../lib/useDados'
import { Campo, ErroForm, Estado, Modal, Pagina, Selo, Tabela, useFormulario } from '../components/ui'
import { useVinculos } from './comunicacao'

function SeletorTopicos({ valor, mudar }: { valor: string[]; mudar: (v: string[]) => void }) {
  const [busca, setBusca] = useState('')
  const { dados } = useDados<Linha[]>('/conhecimento/topicos' + qs({ busca }))
  return (
    <fieldset className="campo" style={{ border: '1px solid var(--borda)', borderRadius: 11, padding: 12 }}>
      <legend className="pequeno">Tópicos da base de conhecimento ({valor.length} selecionados)</legend>
      <input placeholder="Buscar tópico" aria-label="Buscar tópico" value={busca} onChange={(e) => setBusca(e.target.value)} />
      <div style={{ maxHeight: 200, overflowY: 'auto' }}>
        {dados?.map((t) => (
          <label key={t.id} className="checkbox pequeno">
            <input type="checkbox" checked={valor.includes(t.id)} onChange={(e) => mudar(e.target.checked ? [...valor, t.id] : valor.filter((x) => x !== t.id))} />
            {t.codigo && <code>{t.codigo}</code>} {t.nome} <span className="mudo">· {t.area}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Ptds() {
  const { usuario } = useSessao()
  const [status, setStatus] = useState(usuario?.papel === 'GESTOR' ? 'EM_ANALISE' : '')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/pedagogico/ptds' + qs({ status }))
  const [modal, setModal] = useState<'novo' | 'importar' | null>(null)
  const vinculos = useVinculos()
  const form = useFormulario({ topicos: [] })
  const [arquivo, setArquivo] = useState<File | null>(null)
  const professor = usuario?.papel === 'PROFESSOR'
  return (
    <Pagina titulo="Planejamentos (PTD)" descricao="Planos de Trabalho Docente com versões e validação da coordenação."
      acao={professor && <div className="linha"><button className="botao secundario" onClick={() => { form.redefinir({}); setModal('importar') }}>Importar arquivo</button><button className="botao" onClick={() => { form.redefinir({ topicos: [] }); setModal('novo') }}>Novo PTD</button></div>}>
      <div className="linha" style={{ marginBottom: 12 }}>
        <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: 'auto' }}>
          <option value="">Todos os status</option>
          {['RASCUNHO', 'EM_ANALISE', 'APROVADO', 'DEVOLVIDO', 'SUBSTITUIDO'].map((s) => <option key={s} value={s}>{rotulo(s)}</option>)}
        </select>
      </div>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum PTD encontrado.">
        <Tabela colunas={['PTD', 'Turma e disciplina', 'Versão', 'Tópicos', 'Status', 'Atualizado']}>
          {dados?.map((p) => (
            <tr key={p.id}>
              <td><Link to={`/ptds/${p.id}`}>{p.titulo}</Link><div className="mudo pequeno">{p.autor_nome}</div></td>
              <td>{p.turma_nome} · {p.disciplina_nome}</td>
              <td>v{p.versao}</td>
              <td>{p.topicos}</td>
              <td><Selo valor={p.status} /></td>
              <td className="pequeno">{fmtDataHora(p.analisado_em || p.criado_em)}</td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <Modal titulo={modal === 'importar' ? 'Importar PTD' : 'Novo PTD'} aberto={!!modal} fechar={() => setModal(null)}>
        <form className="pilha" onSubmit={(e) => {
          e.preventDefault()
          form.enviar(async (v) => {
            if (modal === 'importar') {
              if (!arquivo) throw new ApiError(422, 'Selecione o arquivo.')
              const fd = new FormData()
              fd.append('arquivo', arquivo)
              const r = await api.post<Linha>('/pedagogico/ptds/importar' + qs({ turmaDisciplinaId: v.turmaDisciplinaId, titulo: v.titulo }), fd)
              alert(`PTD importado. ${r.topicos_reconhecidos} tópico(s) reconhecido(s) pelos códigos.`)
            } else await api.post('/pedagogico/ptds', v)
            setModal(null)
            recarregar()
          })
        }}>
          <ErroForm form={form} />
          <Campo rotulo="Turma e disciplina" nome="turmaDisciplinaId" form={form} tipo="select" opcoes={vinculos} obrigatorio />
          <Campo rotulo="Título" nome="titulo" form={form} obrigatorio />
          {modal === 'importar' ? (
            <>
              <input type="file" accept=".txt,.md,.csv" aria-label="Arquivo do PTD" onChange={(e) => setArquivo(e.target.files?.[0] || null)} />
              <p className="mudo pequeno">Arquivo de texto (.txt, .md ou .csv). Códigos de tópicos presentes no texto são vinculados automaticamente.</p>
            </>
          ) : (
            <>
              <Campo rotulo="Planejamento" nome="conteudo" form={form} tipo="textarea" rows={8} obrigatorio />
              <SeletorTopicos valor={form.valores.topicos || []} mudar={(t) => form.definir('topicos', t)} />
            </>
          )}
          <button className="botao" disabled={form.enviando}>Salvar rascunho</button>
        </form>
      </Modal>
    </Pagina>
  )
}

export function PtdDetalhe() {
  const { id } = useParams()
  const { usuario } = useSessao()
  const { dados: p, erro, carregando, recarregar } = useDados<Linha>(`/pedagogico/ptds/${id}`)
  const [modal, setModal] = useState<'editar' | 'versao' | 'analise' | null>(null)
  const form = useFormulario({})
  const editavel = usuario?.papel === 'PROFESSOR' && p && ['RASCUNHO', 'DEVOLVIDO'].includes(p.status)
  const abrir = (m: 'editar' | 'versao' | 'analise') => {
    setModal(m)
    form.redefinir(m === 'analise' ? {} : { titulo: p!.titulo, conteudo: p!.conteudo, topicos: p!.topicos.map((t: Linha) => t.id), turmaDisciplinaId: p!.turma_disciplina_id })
  }
  return (
    <Pagina titulo={p ? `${p.titulo} (v${p.versao})` : 'PTD'}
      acao={p && <div className="linha">
        {editavel && <button className="botao secundario" onClick={() => abrir('editar')}>Editar</button>}
        {editavel && <button className="botao" onClick={() => api.post(`/pedagogico/ptds/${id}/enviar`).then(recarregar).catch((e: ApiError) => alert(e.message))}>Enviar para validação</button>}
        {usuario?.papel === 'PROFESSOR' && ['APROVADO', 'SUBSTITUIDO'].includes(p.status) && <button className="botao secundario" onClick={() => abrir('versao')}>Criar nova versão</button>}
        {usuario?.papel === 'GESTOR' && p.status === 'EM_ANALISE' && <button className="botao" onClick={() => abrir('analise')}>Analisar</button>}
      </div>}>
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        {p && (
          <>
            <div className="cartao">
              <div className="linha"><Selo valor={p.status} /><span className="mudo pequeno">{p.autor_nome} · {fmtDataHora(p.criado_em)}</span></div>
              {p.parecer && <div className="alerta mt"><strong>Parecer da coordenação:</strong> <span className="texto-pre">{p.parecer}</span></div>}
              <p className="texto-pre mt">{p.conteudo}</p>
            </div>
            <div className="cartao">
              <h2>Tópicos previstos ({p.topicos.length})</h2>
              <Estado vazio={!p.topicos.length} mensagemVazia="Nenhum tópico vinculado.">
                <ul className="lista">{p.topicos.map((t: Linha) => <li key={t.id}>{t.codigo && <code>{t.codigo} </code>}{t.nome} <span className="mudo pequeno">· {t.area}</span></li>)}</ul>
              </Estado>
            </div>
          </>
        )}
      </Estado>
      <Modal titulo={modal === 'analise' ? 'Analisar PTD' : modal === 'versao' ? 'Nova versão' : 'Editar PTD'} aberto={!!modal} fechar={() => setModal(null)}>
        <form className="pilha" onSubmit={(e) => {
          e.preventDefault()
          form.enviar(async (v) => {
            if (modal === 'editar') await api.put(`/pedagogico/ptds/${id}`, v)
            if (modal === 'versao') {
              const r = await api.post<Linha>('/pedagogico/ptds', v)
              window.location.assign(`/ptds/${r.id}`)
            }
            setModal(null)
            recarregar()
          })
        }}>
          <ErroForm form={form} />
          {modal === 'analise' ? (
            <>
              <Campo rotulo="Parecer" nome="parecer" form={form} tipo="textarea" ajuda="Obrigatório para devolver." />
              <div className="linha">
                <button type="button" className="botao" onClick={() => form.enviar(async (v) => { await api.post(`/pedagogico/ptds/${id}/analise`, { decisao: 'APROVAR', parecer: v.parecer }); setModal(null); recarregar() })}>Aprovar</button>
                <button type="button" className="botao secundario" onClick={() => form.enviar(async (v) => { await api.post(`/pedagogico/ptds/${id}/analise`, { decisao: 'DEVOLVER', parecer: v.parecer }); setModal(null); recarregar() })}>Devolver para ajustes</button>
              </div>
            </>
          ) : (
            <>
              <Campo rotulo="Título" nome="titulo" form={form} obrigatorio />
              <Campo rotulo="Planejamento" nome="conteudo" form={form} tipo="textarea" rows={8} obrigatorio />
              <SeletorTopicos valor={form.valores.topicos || []} mudar={(t) => form.definir('topicos', t)} />
              <button className="botao" disabled={form.enviando}>Salvar</button>
            </>
          )}
        </form>
      </Modal>
    </Pagina>
  )
}

export function ProgressoCurricular() {
  const { usuario } = useSessao()
  const [turma, setTurma] = useState('')
  const { dados: turmas } = useDados<Linha[]>(usuario?.papel !== 'ALUNO' ? '/escola/turmas' : null)
  const url = usuario?.papel === 'ALUNO' ? '/pedagogico/progresso' : turma ? '/pedagogico/progresso' + qs({ turmaId: turma }) : null
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>(url)
  return (
    <Pagina titulo="Progresso curricular" descricao="Tópicos do PTD aprovado já registrados como trabalhados em aula. Ter sido apresentado em aula não significa domínio do conteúdo.">
      {usuario?.papel !== 'ALUNO' && (
        <select aria-label="Turma" value={turma} onChange={(e) => setTurma(e.target.value)} style={{ maxWidth: 320, marginBottom: 16 }}>
          <option value="">Selecione a turma</option>
          {turmas?.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
        </select>
      )}
      {url && (
        <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhuma disciplina encontrada.">
          <div className="grade-2">
            {dados?.map((d) => {
              const pct = d.previstos ? Math.round((100 * d.trabalhados) / d.previstos) : 0
              return (
                <div className="cartao" key={d.turma_disciplina_id}>
                  <h3>{d.disciplina_nome}</h3>
                  {d.ptd_id ? (
                    <>
                      <div className="barra" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% dos tópicos trabalhados`}><span style={{ width: pct + '%' }} /></div>
                      <p className="pequeno mudo mt">{d.trabalhados} de {d.previstos} tópicos do PTD v{d.versao} · {d.aulas_registradas} aula(s) registradas</p>
                    </>
                  ) : <p className="mudo pequeno">Sem PTD aprovado · {d.aulas_registradas} aula(s) registradas</p>}
                </div>
              )
            })}
          </div>
        </Estado>
      )}
    </Pagina>
  )
}
