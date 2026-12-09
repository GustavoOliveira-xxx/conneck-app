import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, ApiError, Linha, qs } from '../lib/api'
import { fmtData, fmtDataHora, rotulo } from '../lib/formato'
import { useSessao } from '../lib/sessao'
import { useDados } from '../lib/useDados'
import { Abas, Aviso, Campo, ErroForm, Estado, Modal, opcoesDe, Pagina, Selo, Tabela, useFormulario } from '../components/ui'

const TIPOS_PROCESSO = ['ETEC', 'INSTITUTO_FEDERAL', 'ENEM', 'VESTIBULAR', 'BOLSA', 'OUTRO']
const TIPOS_OP = ['ESTAGIO', 'APRENDIZ', 'CURSO', 'EVENTO', 'OUTRO']

export function OportunidadesAcademicas() {
  const { usuario } = useSessao()
  const [etapa, setEtapa] = useState(usuario?.papel === 'ALUNO' && usuario.etapa !== 'FUNDAMENTAL_I' ? usuario.etapa || '' : '')
  const [tipo, setTipo] = useState('')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/conhecimento/processos' + qs({ etapa, tipo }))
  return (
    <Pagina titulo="Oportunidades acadêmicas" descricao="Escolas técnicas, Institutos Federais, ENEM, vestibulares e bolsas. Confira sempre o site oficial.">
      <div className="linha" style={{ marginBottom: 12 }}>
        <select aria-label="Etapa" value={etapa} onChange={(e) => setEtapa(e.target.value)} style={{ width: 'auto' }}>
          <option value="">Todas as etapas</option>
          {['FUNDAMENTAL_II', 'MEDIO'].map((x) => <option key={x} value={x}>{rotulo(x)}</option>)}
        </select>
        <select aria-label="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} style={{ width: 'auto' }}>
          <option value="">Todos os tipos</option>
          {TIPOS_PROCESSO.map((x) => <option key={x} value={x}>{rotulo(x)}</option>)}
        </select>
      </div>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum processo seletivo cadastrado para estes filtros.">
        <div className="grade-2">
          {dados?.map((p) => (
            <Link key={p.id} to={`/oportunidades-academicas/${p.id}`} className="cartao indicador">
              <div className="linha" style={{ justifyContent: 'space-between' }}><h3 style={{ margin: 0 }}>{p.nome}</h3><Selo valor={p.ativo ? 'ENVIADA' : 'ENCERRADA'} texto={rotulo(p.tipo)} /></div>
              <p className="mudo pequeno">{rotulo(p.etapa_alvo)} · inscrições {fmtData(p.inscricao_inicio)} a {fmtData(p.inscricao_fim)} · prova {fmtData(p.prova_data)}</p>
            </Link>
          ))}
        </div>
      </Estado>
    </Pagina>
  )
}

export function ProcessoDetalhe() {
  const { id } = useParams()
  const { usuario } = useSessao()
  const { dados: p, erro, carregando, recarregar } = useDados<Linha>(`/conhecimento/processos/${id}`)
  const [msg, setMsg] = useState<string | null>(null)
  return (
    <Pagina titulo={p?.nome || 'Processo seletivo'} descricao={p ? `${rotulo(p.tipo)} · ${rotulo(p.etapa_alvo)}` : undefined}
      acao={p && <div className="linha">
        <a className="botao secundario" href={p.site_oficial} target="_blank" rel="noopener noreferrer">Site oficial</a>
        {usuario?.papel === 'ALUNO' && <button className="botao" onClick={() => api.post('/estudante/objetivos', { processoId: id }).then(() => setMsg('Adicionado aos seus objetivos.')).catch((e: ApiError) => setMsg(e.message))}>Definir como objetivo</button>}
      </div>}>
      <Aviso texto={msg} fechar={() => setMsg(null)} />
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        {p && (
          <div className="grade-2">
            <div className="cartao">
              <h2>Como funciona</h2>
              <p className="texto-pre">{p.descricao}</p>
              {p.requisitos && <><h3>Requisitos</h3><p className="texto-pre">{p.requisitos}</p></>}
              {p.etapas && <><h3>Etapas</h3><p className="texto-pre">{p.etapas}</p></>}
              <h3>Datas</h3>
              <p>Inscrições: {fmtData(p.inscricao_inicio)} a {fmtData(p.inscricao_fim)}<br />Prova: {fmtData(p.prova_data)}</p>
              <p className="mudo pequeno">Informações atualizadas em {fmtDataHora(p.atualizado_em)}. Datas e regras podem mudar: confirme no site oficial.</p>
            </div>
            <div className="cartao">
              <h2>Conteúdos exigidos</h2>
              <Estado vazio={!p.topicos.length} mensagemVazia="Conteúdos ainda não mapeados.">
                <ul className="lista">{p.topicos.map((t: Linha) => <li key={t.id}>{t.nome} <span className="mudo pequeno">· {t.area} · peso {t.peso}</span>{t.status !== 'VALIDADO' && <> <Selo valor={t.status} /></>}</li>)}</ul>
              </Estado>
            </div>
          </div>
        )}
      </Estado>
    </Pagina>
  )
}

function FormOportunidade({ aberto, fechar }: { aberto: boolean; fechar: (ok?: boolean) => void }) {
  const { usuario } = useSessao()
  const form = useFormulario({ modalidade: 'PRESENCIAL', tipo: 'ESTAGIO', somenteMinhaEscola: false })
  return (
    <Modal titulo="Divulgar oportunidade" aberto={aberto} fechar={() => fechar()}>
      <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post('/oportunidades', v); form.redefinir(); fechar(true) }) }}>
        <ErroForm form={form} />
        {usuario?.papel !== 'ADMIN_CK' && <p className="mudo pequeno">A oportunidade será publicada após a validação da equipe CK.</p>}
        <Campo rotulo="Título" nome="titulo" form={form} obrigatorio />
        <div className="grade-2">
          <Campo rotulo="Empresa ou instituição responsável" nome="organizacao" form={form} obrigatorio />
          <Campo rotulo="Tipo" nome="tipo" form={form} tipo="select" opcoes={opcoesDe(TIPOS_OP)} obrigatorio />
          <Campo rotulo="Modalidade" nome="modalidade" form={form} tipo="select" opcoes={opcoesDe(['PRESENCIAL', 'REMOTO', 'HIBRIDO'])} obrigatorio />
          <Campo rotulo="Localização" nome="local" form={form} />
          <Campo rotulo="Etapa mínima" nome="etapaMinima" form={form} tipo="select" opcoes={opcoesDe(['FUNDAMENTAL_I', 'FUNDAMENTAL_II', 'MEDIO'])} />
          <Campo rotulo="Inscrições até" nome="inscricaoAte" form={form} tipo="date" obrigatorio />
        </div>
        <Campo rotulo="Endereço oficial para candidatura" nome="linkOficial" form={form} tipo="url" placeholder="https://" obrigatorio />
        <Campo rotulo="Descrição" nome="descricao" form={form} tipo="textarea" obrigatorio />
        <Campo rotulo="Requisitos" nome="requisitos" form={form} tipo="textarea" />
        {usuario?.papel !== 'ADMIN_CK' && <Campo rotulo="Exibir apenas para alunos da minha escola" nome="somenteMinhaEscola" form={form} tipo="checkbox" />}
        <button className="botao" disabled={form.enviando}>Enviar</button>
      </form>
    </Modal>
  )
}

export function Oportunidades() {
  const { usuario } = useSessao()
  const aluno = usuario?.papel === 'ALUNO'
  const [aba, setAba] = useState('mural')
  const [tipo, setTipo] = useState('')
  const [modalidade, setModalidade] = useState('')
  const [elegiveis, setElegiveis] = useState(true)
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>(aba === 'minhas' ? '/oportunidades/gestao' : '/oportunidades' + qs({ tipo, modalidade, favoritas: aba === 'favoritas', elegiveis }))
  const [nova, setNova] = useState(false)
  const favoritar = (o: Linha) => (o.favorita ? api.del(`/oportunidades/${o.id}/favorito`) : api.post(`/oportunidades/${o.id}/favorito`)).then(recarregar)
  return (
    <Pagina titulo="Oportunidades profissionais" descricao="Estágios, aprendizagem, cursos gratuitos e eventos. A candidatura é feita no site oficial."
      acao={!aluno && <button className="botao" onClick={() => setNova(true)}>Divulgar oportunidade</button>}>
      <Abas abas={[['mural', 'Mural'], ['favoritas', 'Favoritas'], ...(!aluno ? [['minhas', 'Minhas publicações'] as [string, string]] : [])]} atual={aba} mudar={setAba} />
      {aba !== 'minhas' && (
        <div className="linha" style={{ marginBottom: 12 }}>
          <select aria-label="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} style={{ width: 'auto' }}>
            <option value="">Todos os tipos</option>
            {TIPOS_OP.map((x) => <option key={x} value={x}>{rotulo(x)}</option>)}
          </select>
          <select aria-label="Modalidade" value={modalidade} onChange={(e) => setModalidade(e.target.value)} style={{ width: 'auto' }}>
            <option value="">Todas as modalidades</option>
            {['PRESENCIAL', 'REMOTO', 'HIBRIDO'].map((x) => <option key={x} value={x}>{rotulo(x)}</option>)}
          </select>
          {aluno && <label className="checkbox pequeno"><input type="checkbox" checked={elegiveis} onChange={(e) => setElegiveis(e.target.checked)} /> Somente compatíveis com minha etapa</label>}
        </div>
      )}
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia={aba === 'favoritas' ? 'Você ainda não salvou oportunidades.' : 'Nenhuma oportunidade no momento.'}>
        {aba === 'minhas' ? (
          <Tabela colunas={['Oportunidade', 'Inscrições até', 'Status', '']}>
            {dados?.map((o) => (
              <tr key={o.id}>
                <td><Link to={`/oportunidades/${o.id}`}>{o.titulo}</Link><div className="mudo pequeno">{o.organizacao} · {o.criado_por_nome}</div>{o.motivo && <div className="pequeno">Motivo: {o.motivo}</div>}</td>
                <td>{fmtData(o.inscricao_ate)}</td>
                <td><Selo valor={o.status} /></td>
                <td>{['PUBLICADA', 'EM_ANALISE'].includes(o.status) && <button className="botao terciario pequeno" onClick={() => confirm('Encerrar esta oportunidade?') && api.post(`/oportunidades/${o.id}/encerrar`).then(recarregar)}>Encerrar</button>}</td>
              </tr>
            ))}
          </Tabela>
        ) : (
          <div className="grade-2">
            {dados?.map((o) => (
              <div className="cartao" key={o.id}>
                <div className="linha" style={{ justifyContent: 'space-between' }}>
                  <h3 style={{ margin: 0 }}><Link to={`/oportunidades/${o.id}`}>{o.titulo}</Link></h3>
                  <button className="botao terciario pequeno" aria-pressed={o.favorita} onClick={() => favoritar(o)}>{o.favorita ? 'Remover dos favoritos' : 'Favoritar'}</button>
                </div>
                <div className="mudo pequeno">{o.organizacao} · {rotulo(o.tipo)} · {rotulo(o.modalidade)}{o.local && ` · ${o.local}`}</div>
                <p className="pequeno mt">Inscrições até <strong>{fmtData(o.inscricao_ate)}</strong>{o.escola_nome && ` · exclusiva de ${o.escola_nome}`}</p>
              </div>
            ))}
          </div>
        )}
      </Estado>
      <FormOportunidade aberto={nova} fechar={(ok) => { setNova(false); if (ok) { setAba('minhas'); recarregar() } }} />
    </Pagina>
  )
}

export function OportunidadeDetalhe() {
  const { id } = useParams()
  const { dados: o, erro, carregando, recarregar } = useDados<Linha>(`/oportunidades/${id}`)
  return (
    <Pagina titulo={o?.titulo || 'Oportunidade'} descricao={o ? `${o.organizacao} · ${rotulo(o.tipo)}` : undefined}
      acao={o && o.status === 'PUBLICADA' && <div className="linha">
        <button className="botao secundario" onClick={() => (o.favorita ? api.del(`/oportunidades/${id}/favorito`) : api.post(`/oportunidades/${id}/favorito`)).then(recarregar)}>{o.favorita ? 'Remover dos favoritos' : 'Favoritar'}</button>
        <a className="botao" href={o.link_oficial} target="_blank" rel="noopener noreferrer">Candidatar-se no site oficial</a>
      </div>}>
      <Estado carregando={carregando} erro={erro} tentar={recarregar}>
        {o && (
          <div className="cartao">
            <div className="linha"><Selo valor={o.status} /><span className="mudo pequeno">{rotulo(o.modalidade)}{o.local && ` · ${o.local}`} · inscrições até {fmtData(o.inscricao_ate)}{o.etapa_minima && ` · a partir de ${rotulo(o.etapa_minima)}`}</span></div>
            <p className="texto-pre mt">{o.descricao}</p>
            {o.requisitos && <><h3>Requisitos</h3><p className="texto-pre">{o.requisitos}</p></>}
            <p className="mudo pequeno">O ConneCK apenas divulga a oportunidade. O processo seletivo é conduzido pela organização responsável.</p>
          </div>
        )}
      </Estado>
    </Pagina>
  )
}

export function ModeracaoOportunidades() {
  const [status, setStatus] = useState('EM_ANALISE')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/oportunidades/gestao' + qs({ status }))
  const [nova, setNova] = useState(false)
  const moderar = (o: Linha, decisao: string) => {
    const motivo = decisao === 'REJEITAR' ? prompt('Motivo da rejeição') : null
    if (decisao === 'REJEITAR' && !motivo) return
    api.post(`/oportunidades/${o.id}/moderacao`, { decisao, motivo }).then(recarregar).catch((e: ApiError) => alert(e.message))
  }
  return (
    <Pagina titulo="Moderação de oportunidades" descricao="Valide as oportunidades enviadas pelas escolas antes da publicação." acao={<button className="botao" onClick={() => setNova(true)}>Publicar oportunidade</button>}>
      <select aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)} style={{ maxWidth: 240, marginBottom: 12 }}>
        <option value="">Todos</option>
        {['EM_ANALISE', 'PUBLICADA', 'REJEITADA', 'EXPIRADA', 'ENCERRADA'].map((s) => <option key={s} value={s}>{rotulo(s)}</option>)}
      </select>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nada para moderar.">
        <Tabela colunas={['Oportunidade', 'Origem', 'Inscrições até', 'Status', '']}>
          {dados?.map((o) => (
            <tr key={o.id}>
              <td><Link to={`/oportunidades/${o.id}`}>{o.titulo}</Link><div className="mudo pequeno">{o.organizacao} · <a href={o.link_oficial} target="_blank" rel="noopener noreferrer">link oficial</a></div></td>
              <td>{o.escola_nome || 'Global'}<div className="mudo pequeno">{o.criado_por_nome}</div></td>
              <td>{fmtData(o.inscricao_ate)}</td>
              <td><Selo valor={o.status} /></td>
              <td className="linha">
                {o.status === 'EM_ANALISE' && <><button className="botao pequeno" onClick={() => moderar(o, 'PUBLICAR')}>Publicar</button><button className="botao secundario pequeno" onClick={() => moderar(o, 'REJEITAR')}>Rejeitar</button></>}
                {o.status === 'PUBLICADA' && <button className="botao terciario pequeno" onClick={() => confirm('Encerrar?') && api.post(`/oportunidades/${o.id}/encerrar`).then(recarregar)}>Encerrar</button>}
              </td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <FormOportunidade aberto={nova} fechar={(ok) => { setNova(false); if (ok) recarregar() }} />
    </Pagina>
  )
}

