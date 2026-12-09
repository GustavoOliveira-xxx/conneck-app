import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, ApiError, Linha, qs } from '../lib/api'
import { fmtData, fmtDataHora, rotulo } from '../lib/formato'
import { eh, useSessao } from '../lib/sessao'
import { useDados } from '../lib/useDados'
import { Abas, Aviso, Campo, Copiavel, ErroForm, Estado, Modal, opcoesDe, Pagina, Selo, Tabela, useFormulario } from '../components/ui'

const ETAPAS = ['FUNDAMENTAL_I', 'FUNDAMENTAL_II', 'MEDIO']

function LinkGerado({ link, fechar }: { link: string | null; fechar: () => void }) {
  if (!link) return null
  return (
    <div className="alerta sucesso">
      <p>Link de ativação gerado (válido por 7 dias, uso único). Se o e-mail não estiver configurado, entregue-o pessoalmente ao usuário:</p>
      <Copiavel texto={link} />
      <button className="botao terciario pequeno mt" onClick={fechar}>Ok</button>
    </div>
  )
}

export function Usuarios() {
  const { usuario } = useSessao()
  const [papel, setPapel] = useState('')
  const [busca, setBusca] = useState('')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/usuarios' + qs({ papel, busca }))
  const { dados: turmas } = useDados<Linha[]>('/escola/turmas')
  const [modal, setModal] = useState<'novo' | 'importar' | Linha | null>(null)
  const [link, setLink] = useState<string | null>(null)
  const form = useFormulario({})
  const papeis = usuario?.papel === 'GESTOR' ? ['ALUNO', 'PROFESSOR', 'SECRETARIA', 'GESTOR'] : ['ALUNO', 'PROFESSOR', 'SECRETARIA']
  const abrir = (u: Linha | 'novo') => {
    setModal(u)
    form.redefinir(u === 'novo' ? { papel: 'ALUNO' } : { nome: u.nome, papel: u.papel, etapa: u.etapa, identificador: u.identificador, ativo: u.ativo })
  }
  const editando = modal && typeof modal === 'object' ? modal : null
  return (
    <Pagina titulo="Usuários" descricao="Alunos, professores e equipe da escola."
      acao={<div className="linha"><button className="botao secundario" onClick={() => setModal('importar')}>Importar planilha</button><button className="botao" onClick={() => abrir('novo')}>Novo usuário</button></div>}>
      <LinkGerado link={link} fechar={() => setLink(null)} />
      <div className="linha" style={{ marginBottom: 12 }}>
        <input placeholder="Buscar por nome, e-mail ou identificador" aria-label="Buscar" value={busca} onChange={(e) => setBusca(e.target.value)} style={{ maxWidth: 360 }} />
        <select aria-label="Perfil" value={papel} onChange={(e) => setPapel(e.target.value)} style={{ width: 'auto' }}>
          <option value="">Todos os perfis</option>
          {['ALUNO', 'PROFESSOR', 'SECRETARIA', 'GESTOR'].map((p) => <option key={p} value={p}>{rotulo(p)}</option>)}
        </select>
      </div>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum usuário encontrado.">
        <Tabela colunas={['Nome', 'Perfil', 'Turma', 'Situação', 'Último acesso', '']}>
          {dados?.map((u) => (
            <tr key={u.id}>
              <td>{u.nome}<div className="mudo pequeno">{u.email}{u.identificador && ` · ${u.identificador}`}</div></td>
              <td>{rotulo(u.papel)}{u.etapa && <div className="mudo pequeno">{rotulo(u.etapa)}</div>}</td>
              <td>{u.turma_nome || '-'}</td>
              <td>{!u.ativada ? <Selo valor="PENDENTE" texto="Aguardando ativação" /> : u.ativo ? <Selo valor="ATIVA" texto="Ativo" /> : <Selo valor="ENCERRADA" texto="Inativo" />}</td>
              <td>{fmtDataHora(u.ultimo_acesso)}</td>
              <td className="linha">
                <button className="botao secundario pequeno" onClick={() => abrir(u)}>Editar</button>
                <button className="botao terciario pequeno" onClick={() => confirm('Gerar novo link de acesso? A senha atual deixará de valer.') && api.post<Linha>(`/usuarios/${u.id}/convite`).then((r) => { setLink(r.link_ativacao); recarregar() }).catch((e: ApiError) => alert(e.message))}>Novo acesso</button>
              </td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <Modal titulo={editando ? 'Editar usuário' : 'Novo usuário'} aberto={modal === 'novo' || !!editando} fechar={() => setModal(null)}>
        <form className="pilha" onSubmit={(e) => {
          e.preventDefault()
          form.enviar(async (v) => {
            if (editando) await api.put(`/usuarios/${editando.id}`, { ...v, ativo: !!v.ativo })
            else setLink((await api.post<Linha>('/usuarios', v)).link_ativacao)
            setModal(null)
            recarregar()
          })
        }}>
          <ErroForm form={form} />
          <Campo rotulo="Nome completo" nome="nome" form={form} obrigatorio />
          {!editando && <Campo rotulo="E-mail" nome="email" form={form} tipo="email" obrigatorio />}
          <div className="grade-2">
            <Campo rotulo="Perfil" nome="papel" form={form} tipo="select" opcoes={opcoesDe(papeis)} obrigatorio />
            <Campo rotulo="Identificador institucional (RA, matrícula)" nome="identificador" form={form} />
          </div>
          {form.valores.papel === 'ALUNO' && <Campo rotulo="Etapa escolar" nome="etapa" form={form} tipo="select" opcoes={opcoesDe(ETAPAS)} obrigatorio />}
          {!editando && form.valores.papel === 'ALUNO' && <Campo rotulo="Turma" nome="turmaId" form={form} tipo="select" opcoes={(turmas || []).filter((t) => t.ativa).map((t) => ({ valor: t.id, rotulo: t.nome }))} />}
          {editando && <Campo rotulo="Conta ativa" nome="ativo" form={form} tipo="checkbox" />}
          <button className="botao" disabled={form.enviando}>Salvar</button>
        </form>
      </Modal>
      <Importar aberto={modal === 'importar'} fechar={() => { setModal(null); recarregar() }} />
    </Pagina>
  )
}

function Importar({ aberto, fechar }: { aberto: boolean; fechar: () => void }) {
  const [arquivo, setArquivo] = useState<File | null>(null)
  const [resultado, setResultado] = useState<Linha | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const enviar = async (simular: boolean) => {
    if (!arquivo) return
    const fd = new FormData()
    fd.append('arquivo', arquivo)
    setEnviando(true)
    setErro(null)
    try {
      setResultado(await api.post<Linha>('/usuarios/importar?simular=' + simular, fd))
    } catch (e) {
      setErro((e as ApiError).message)
    } finally {
      setEnviando(false)
    }
  }
  return (
    <Modal titulo="Importar usuários" aberto={aberto} fechar={() => { setResultado(null); setArquivo(null); fechar() }}>
      <div className="pilha">
        <p className="mudo pequeno">Envie um arquivo CSV (separado por ponto e vírgula ou vírgula, UTF-8) com as colunas: <code>nome;email;perfil;identificador;etapa;turma</code>. Perfis: ALUNO, PROFESSOR, SECRETARIA. Etapas: FUNDAMENTAL_I, FUNDAMENTAL_II, MEDIO. A turma deve ter o mesmo nome cadastrado.</p>
        <input type="file" accept=".csv,text/csv" aria-label="Arquivo CSV" onChange={(e) => { setArquivo(e.target.files?.[0] || null); setResultado(null) }} />
        {erro && <div className="alerta erro">{erro}</div>}
        {resultado && (
          <div className={'alerta ' + (resultado.erros.length ? 'aviso' : 'sucesso')}>
            {resultado.importado ? `${resultado.validos} usuário(s) importado(s). Os links de ativação foram enviados por e-mail; use "Novo acesso" para gerar um link manualmente.` : `${resultado.validos} linha(s) válida(s).`}
            {resultado.erros.length > 0 && <ul>{resultado.erros.map((e: Linha) => <li key={e.linha}>Linha {e.linha}: {e.problemas}</li>)}</ul>}
            {resultado.erros.length > 0 && <p>Corrija o arquivo e envie novamente. Nada foi importado.</p>}
          </div>
        )}
        <div className="linha">
          <button className="botao secundario" disabled={!arquivo || enviando} onClick={() => enviar(true)}>Validar</button>
          <button className="botao" disabled={!arquivo || enviando || !resultado || resultado.erros.length > 0 || resultado.importado} onClick={() => enviar(false)}>Importar</button>
        </div>
      </div>
    </Modal>
  )
}

export function Turmas() {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/escola/turmas')
  const { dados: cursos } = useDados<Linha[]>('/escola/cursos')
  const { dados: periodos } = useDados<Linha[]>('/escola/periodos')
  const [aberto, setAberto] = useState<Linha | 'nova' | null>(null)
  const form = useFormulario({})
  const abrir = (t: Linha | 'nova') => {
    setAberto(t)
    form.redefinir(t === 'nova' ? { anoLetivo: new Date().getFullYear() } : { nome: t.nome, serie: t.serie, anoLetivo: t.ano_letivo, cursoId: t.curso_id, periodoId: t.periodo_id, ativa: t.ativa })
  }
  const semBase = !cursos?.length || !periodos?.length
  return (
    <Pagina titulo="Turmas" descricao="Organize alunos e professores em turmas." acao={<button className="botao" onClick={() => abrir('nova')} disabled={semBase}>Nova turma</button>}>
      {semBase && <div className="alerta aviso">Cadastre ao menos um curso e um período letivo em <Link to="/estrutura">Séries, cursos e disciplinas</Link> antes de criar turmas.</div>}
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhuma turma cadastrada.">
        <Tabela colunas={['Turma', 'Curso', 'Período', 'Alunos', 'Situação', '']}>
          {dados?.map((t) => (
            <tr key={t.id}>
              <td><Link to={`/turmas/${t.id}`}>{t.nome}</Link><div className="mudo pequeno">{t.serie} · {t.ano_letivo}</div></td>
              <td>{t.curso_nome}</td>
              <td>{t.periodo_nome}</td>
              <td>{t.alunos}</td>
              <td>{t.ativa ? <Selo valor="ATIVA" /> : <Selo valor="ENCERRADA" texto="Inativa" />}</td>
              <td><button className="botao secundario pequeno" onClick={() => abrir(t)}>Editar</button></td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <Modal titulo={aberto === 'nova' ? 'Nova turma' : 'Editar turma'} aberto={!!aberto} fechar={() => setAberto(null)}>
        <form className="pilha" onSubmit={(e) => {
          e.preventDefault()
          form.enviar(async (v) => {
            if (aberto === 'nova') await api.post('/escola/turmas', v)
            else if (aberto) await api.put(`/escola/turmas/${aberto.id}`, { ...v, ativa: !!v.ativa })
            setAberto(null)
            recarregar()
          })
        }}>
          <ErroForm form={form} />
          <div className="grade-2">
            <Campo rotulo="Nome" nome="nome" form={form} placeholder="Ex.: 2º A" obrigatorio />
            <Campo rotulo="Série" nome="serie" form={form} placeholder="Ex.: 2ª série" obrigatorio />
            <Campo rotulo="Curso" nome="cursoId" form={form} tipo="select" opcoes={(cursos || []).map((c) => ({ valor: c.id, rotulo: c.nome }))} obrigatorio />
            <Campo rotulo="Período letivo" nome="periodoId" form={form} tipo="select" opcoes={(periodos || []).map((p) => ({ valor: p.id, rotulo: p.nome }))} obrigatorio />
            <Campo rotulo="Ano letivo" nome="anoLetivo" form={form} tipo="number" obrigatorio />
          </div>
          {aberto !== 'nova' && <Campo rotulo="Turma ativa" nome="ativa" form={form} tipo="checkbox" />}
          <button className="botao" disabled={form.enviando}>Salvar</button>
        </form>
      </Modal>
    </Pagina>
  )
}

export function TurmaDetalhe() {
  const { id } = useParams()
  const { dados: t, erro, carregando, recarregar } = useDados<Linha>(`/escola/turmas/${id}`)
  const { dados: disciplinas } = useDados<Linha[]>('/escola/disciplinas')
  const { dados: professores } = useDados<Linha[]>('/usuarios?papel=PROFESSOR')
  const { dados: alunos } = useDados<Linha[]>('/usuarios?papel=ALUNO')
  const { dados: turmas } = useDados<Linha[]>('/escola/turmas')
  const [aba, setAba] = useState('disciplinas')
  const [modal, setModal] = useState<string | null>(null)
  const [alvo, setAlvo] = useState<Linha | null>(null)
  const form = useFormulario({})
  const [msg, setMsg] = useState<string | null>(null)
  const optProf = (professores || []).filter((p) => p.ativo || !p.ativada).map((p) => ({ valor: p.id, rotulo: p.nome }))
  const acao = (m: string, a?: Linha) => {
    setModal(m)
    setAlvo(a || null)
    form.redefinir(a && m === 'professor' ? { professorId: a.professor_id } : {})
  }
  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    form.enviar(async (v) => {
      if (modal === 'disciplina') await api.post(`/escola/turmas/${id}/disciplinas`, v)
      if (modal === 'professor') await api.put(`/escola/vinculos/${alvo!.id}`, { professorId: v.professorId || null })
      if (modal === 'matricula') await api.post('/escola/matriculas', { alunoId: v.alunoId, turmaId: id })
      if (modal === 'transferir') await api.post(`/escola/matriculas/${alvo!.matricula_id}/transferir`, v)
      if (modal === 'desligar') await api.post(`/escola/matriculas/${alvo!.matricula_id}/desligar`, { ...v, desativarConta: !!v.desativarConta })
      setMsg({ disciplina: 'Disciplina vinculada.', professor: 'Professor atualizado.', matricula: 'Aluno matriculado.', transferir: 'Aluno transferido.', desligar: 'Desligamento registrado.' }[modal!]!)
      setModal(null)
      recarregar()
    })
  }
  const semTurma = (alunos || []).filter((a) => !a.turma_id && a.ativo !== false)
  return (
    <Pagina titulo={t ? `Turma ${t.nome}` : 'Turma'} descricao={t ? `${t.curso_nome} · ${t.serie} · ${t.periodo_nome}` : undefined}>
      <Aviso texto={msg} fechar={() => setMsg(null)} />
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        <Abas abas={[['disciplinas', 'Disciplinas e professores'], ['alunos', `Alunos (${t?.alunos?.length || 0})`]]} atual={aba} mudar={setAba} />
        {aba === 'disciplinas' && (
          <>
            <button className="botao" style={{ marginBottom: 12 }} onClick={() => acao('disciplina')}>Vincular disciplina</button>
            <Estado vazio={!t?.disciplinas.length} mensagemVazia="Nenhuma disciplina vinculada.">
              <Tabela colunas={['Disciplina', 'Professor', '']}>
                {t?.disciplinas.map((d: Linha) => (
                  <tr key={d.id}>
                    <td>{d.disciplina_nome}</td>
                    <td>{d.professor_nome || <Selo valor="PENDENTE" texto="Sem professor" />}</td>
                    <td className="linha">
                      <button className="botao secundario pequeno" onClick={() => acao('professor', d)}>Definir professor</button>
                      <button className="botao terciario pequeno" onClick={() => confirm('Remover esta disciplina da turma?') && api.del(`/escola/vinculos/${d.id}`).then(recarregar).catch((e: ApiError) => alert(e.message))}>Remover</button>
                    </td>
                  </tr>
                ))}
              </Tabela>
            </Estado>
          </>
        )}
        {aba === 'alunos' && (
          <>
            <button className="botao" style={{ marginBottom: 12 }} onClick={() => acao('matricula')}>Matricular aluno</button>
            <Estado vazio={!t?.alunos?.length} mensagemVazia="Nenhum aluno matriculado.">
              <Tabela colunas={['Aluno', 'Desde', '']}>
                {t?.alunos?.map((a: Linha) => (
                  <tr key={a.id}>
                    <td>{a.nome}<div className="mudo pequeno">{a.email}</div></td>
                    <td>{fmtData(a.inicio)}</td>
                    <td className="linha">
                      <button className="botao secundario pequeno" onClick={() => acao('transferir', a)}>Transferir</button>
                      <button className="botao terciario pequeno" onClick={() => acao('desligar', a)}>Desligar</button>
                    </td>
                  </tr>
                ))}
              </Tabela>
            </Estado>
          </>
        )}
      </Estado>
      <Modal titulo={{ disciplina: 'Vincular disciplina', professor: 'Definir professor', matricula: 'Matricular aluno', transferir: 'Transferir aluno', desligar: 'Desligar aluno' }[modal || 'disciplina']!} aberto={!!modal} fechar={() => setModal(null)}>
        <form className="pilha" onSubmit={enviar}>
          <ErroForm form={form} />
          {modal === 'disciplina' && (
            <>
              <Campo rotulo="Disciplina" nome="disciplinaId" form={form} tipo="select" opcoes={(disciplinas || []).map((d) => ({ valor: d.id, rotulo: d.nome }))} obrigatorio />
              <Campo rotulo="Professor" nome="professorId" form={form} tipo="select" opcoes={optProf} />
            </>
          )}
          {modal === 'professor' && <Campo rotulo="Professor" nome="professorId" form={form} tipo="select" opcoes={optProf} />}
          {modal === 'matricula' && <Campo rotulo="Aluno sem turma" nome="alunoId" form={form} tipo="select" opcoes={semTurma.map((a) => ({ valor: a.id, rotulo: a.nome }))} ajuda={semTurma.length ? undefined : 'Todos os alunos já possuem turma. Use a transferência.'} obrigatorio />}
          {modal === 'transferir' && (
            <>
              <p>{alvo?.nome}</p>
              <Campo rotulo="Turma de destino" nome="turmaId" form={form} tipo="select" opcoes={(turmas || []).filter((x) => x.id !== id && x.ativa).map((x) => ({ valor: x.id, rotulo: x.nome }))} obrigatorio />
              <Campo rotulo="Motivo" nome="motivo" form={form} />
            </>
          )}
          {modal === 'desligar' && (
            <>
              <p>{alvo?.nome}</p>
              <Campo rotulo="Motivo" nome="motivo" form={form} tipo="textarea" obrigatorio />
              <Campo rotulo="Desativar também o acesso do aluno" nome="desativarConta" form={form} tipo="checkbox" />
            </>
          )}
          <button className="botao" disabled={form.enviando}>Confirmar</button>
        </form>
      </Modal>
    </Pagina>
  )
}

type Recurso = { url: string; titulo: string; campos: [string, string, string?, string[]?][]; colunas: [string, (l: Linha) => React.ReactNode][] }

const RECURSOS: Record<string, Recurso> = {
  periodos: { url: '/escola/periodos', titulo: 'período letivo', campos: [['nome', 'Nome'], ['inicio', 'Início', 'date'], ['fim', 'Fim', 'date']], colunas: [['Nome', (l) => l.nome], ['Início', (l) => fmtData(l.inicio)], ['Fim', (l) => fmtData(l.fim)]] },
  cursos: { url: '/escola/cursos', titulo: 'curso ou série', campos: [['nome', 'Nome'], ['etapa', 'Etapa', 'select', ETAPAS]], colunas: [['Nome', (l) => l.nome], ['Etapa', (l) => rotulo(l.etapa)]] },
  disciplinas: { url: '/escola/disciplinas', titulo: 'disciplina', campos: [['nome', 'Nome'], ['area', 'Área do conhecimento']], colunas: [['Nome', (l) => l.nome], ['Área', (l) => l.area || '-']] },
}

export function Estrutura() {
  const [aba, setAba] = useState('periodos')
  const r = RECURSOS[aba]
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>(r.url)
  const [editando, setEditando] = useState<Linha | 'novo' | null>(null)
  const form = useFormulario({})
  const abrir = (l: Linha | 'novo') => {
    setEditando(l)
    form.redefinir(l === 'novo' ? {} : Object.fromEntries(r.campos.map(([k]) => [k, l[k]])))
  }
  return (
    <Pagina titulo="Séries, cursos e disciplinas" descricao="Estrutura acadêmica da escola." acao={<button className="botao" onClick={() => abrir('novo')}>Novo {r.titulo}</button>}>
      <Abas abas={[['periodos', 'Períodos letivos'], ['cursos', 'Cursos e séries'], ['disciplinas', 'Disciplinas']]} atual={aba} mudar={setAba} />
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia={`Nenhum ${r.titulo} cadastrado.`}>
        <Tabela colunas={[...r.colunas.map((c) => c[0]), '']}>
          {dados?.map((l) => (
            <tr key={l.id}>
              {r.colunas.map(([c, f]) => <td key={c}>{f(l)}</td>)}
              <td className="linha">
                <button className="botao secundario pequeno" onClick={() => abrir(l)}>Editar</button>
                <button className="botao terciario pequeno" onClick={() => confirm('Excluir?') && api.del(`${r.url}/${l.id}`).then(recarregar).catch((e: ApiError) => alert(e.message))}>Excluir</button>
              </td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <Modal titulo={(editando === 'novo' ? 'Novo ' : 'Editar ') + r.titulo} aberto={!!editando} fechar={() => setEditando(null)}>
        <form className="pilha" onSubmit={(e) => {
          e.preventDefault()
          form.enviar(async (v) => {
            if (editando === 'novo') await api.post(r.url, v)
            else if (editando) await api.put(`${r.url}/${editando.id}`, v)
            setEditando(null)
            recarregar()
          })
        }}>
          <ErroForm form={form} />
          {r.campos.map(([k, rot, tipo, ops]) => <Campo key={k} rotulo={rot} nome={k} form={form} tipo={tipo || 'text'} opcoes={ops ? opcoesDe(ops) : undefined} obrigatorio={k !== 'area'} />)}
          <button className="botao" disabled={form.enviando}>Salvar</button>
        </form>
      </Modal>
    </Pagina>
  )
}

export function Auditoria() {
  const { usuario } = useSessao()
  const [acao, setAcao] = useState('')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/auditoria' + qs({ acao }))
  return (
    <Pagina titulo="Auditoria" descricao="Histórico das operações relevantes (últimos 500 registros).">
      <input placeholder="Filtrar por ação exata (ex.: CRIAR_USUARIO)" aria-label="Ação" value={acao} onChange={(e) => setAcao(e.target.value.toUpperCase())} style={{ maxWidth: 360, marginBottom: 12 }} />
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum registro.">
        <Tabela colunas={['Data', 'Usuário', 'Ação', 'Entidade', 'Detalhe', ...(eh(usuario, 'ADMIN_CK') ? ['Instituição'] : [])]}>
          {dados?.map((a) => (
            <tr key={a.id}>
              <td className="pequeno">{fmtDataHora(a.criado_em)}</td>
              <td>{a.usuario_nome || 'Sistema'}</td>
              <td><code className="pequeno">{a.acao}</code></td>
              <td className="pequeno">{a.entidade}</td>
              <td className="pequeno">{a.detalhe || '-'}</td>
              {eh(usuario, 'ADMIN_CK') && <td className="pequeno">{a.escola_nome || '-'}</td>}
            </tr>
          ))}
        </Tabela>
      </Estado>
    </Pagina>
  )
}
