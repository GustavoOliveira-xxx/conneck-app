import { useState } from 'react'
import { api, ApiError, Linha, qs } from '../lib/api'
import { bytes, fmtData, fmtDataHora, rotulo } from '../lib/formato'
import { useDados } from '../lib/useDados'
import { Abas, Aviso, Campo, Copiavel, ErroForm, Estado, Modal, opcoesDe, Pagina, Selo, Tabela, useFormulario } from '../components/ui'

const ETAPAS = ['FUNDAMENTAL_I', 'FUNDAMENTAL_II', 'MEDIO']

export function Instituicoes() {
  const [status, setStatus] = useState('PENDENTE')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/admin/instituicoes' + qs({ status }))
  const [sel, setSel] = useState<Linha | null>(null)
  const [link, setLink] = useState<string | null>(null)
  const form = useFormulario({})
  const limites = useFormulario({})
  const abrir = (e: Linha) => {
    setSel(e)
    form.redefinir({})
    limites.redefinir({ limiteUsuarios: e.limite_usuarios, limiteArmazenamentoMb: e.limite_armazenamento_mb })
  }
  const concluir = () => { setSel(null); recarregar() }
  return (
    <Pagina titulo="Instituições" descricao="Solicitações de ingresso, status e limites operacionais.">
      {link && <div className="alerta sucesso"><p>Instituição aprovada. Link de ativação da conta de gestão (também enviado por e-mail, se configurado):</p><Copiavel texto={link} /><button className="botao terciario pequeno mt" onClick={() => setLink(null)}>Ok</button></div>}
      <Abas abas={[['PENDENTE', 'Pendentes'], ['APROVADA', 'Aprovadas'], ['SUSPENSA', 'Suspensas'], ['REJEITADA', 'Rejeitadas'], ['ENCERRADA', 'Encerradas'], ['', 'Todas']]} atual={status} mudar={setStatus} />
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhuma instituição nesta situação.">
        <Tabela colunas={['Instituição', 'Local', 'Representante', 'Uso', 'Status', '']}>
          {dados?.map((e) => (
            <tr key={e.id}>
              <td>{e.nome}<div className="mudo pequeno">CNPJ {e.cnpj} · {fmtData(e.criado_em)}</div></td>
              <td>{e.cidade}/{e.uf}</td>
              <td>{e.representante_nome}<div className="mudo pequeno">{e.representante_cargo} · {e.representante_email}</div></td>
              <td className="pequeno">{e.usuarios}/{e.limite_usuarios} usuários<br />{bytes(Number(e.armazenamento_bytes))} de {e.limite_armazenamento_mb} MB</td>
              <td><Selo valor={e.status} /></td>
              <td><button className="botao secundario pequeno" onClick={() => abrir(e)}>Abrir</button></td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <Modal titulo={sel?.nome || ''} aberto={!!sel} fechar={() => setSel(null)}>
        {sel && (
          <div className="pilha">
            <div className="pequeno">
              <p>CNPJ {sel.cnpj} · {sel.email}{sel.telefone && ` · ${sel.telefone}`}<br />{sel.cidade}/{sel.uf}</p>
              <p>Representante: {sel.representante_nome} ({sel.representante_cargo}) · {sel.representante_email}</p>
              {sel.documento_descricao && <p className="texto-pre">Documentação: {sel.documento_descricao}</p>}
              {sel.motivo && <p>Motivo registrado: {sel.motivo}</p>}
              {sel.analisado_em && <p className="mudo">Analisada em {fmtDataHora(sel.analisado_em)}</p>}
            </div>
            <ErroForm form={form} />
            {sel.status === 'PENDENTE' && (
              <>
                <Campo rotulo="Motivo (obrigatório para rejeitar)" nome="motivo" form={form} tipo="textarea" />
                <div className="linha">
                  <button className="botao" onClick={() => form.enviar(async () => { const r = await api.post<Linha>(`/admin/instituicoes/${sel.id}/analise`, { decisao: 'APROVAR' }); setLink(r.link_ativacao); concluir() })}>Aprovar</button>
                  <button className="botao secundario" onClick={() => form.enviar(async (v) => { await api.post(`/admin/instituicoes/${sel.id}/analise`, { decisao: 'REJEITAR', motivo: v.motivo }); concluir() })}>Rejeitar</button>
                </div>
              </>
            )}
            {(sel.status === 'APROVADA' || sel.status === 'SUSPENSA') && (
              <>
                <Campo rotulo="Motivo da mudança de status" nome="motivo" form={form} tipo="textarea" />
                <div className="linha">
                  {sel.status === 'APROVADA' && <button className="botao secundario" onClick={() => form.enviar(async (v) => { await api.post(`/admin/instituicoes/${sel.id}/status`, { status: 'SUSPENSA', motivo: v.motivo }); concluir() })}>Suspender</button>}
                  {sel.status === 'SUSPENSA' && <button className="botao" onClick={() => form.enviar(async (v) => { await api.post(`/admin/instituicoes/${sel.id}/status`, { status: 'APROVADA', motivo: v.motivo }); concluir() })}>Reativar</button>}
                  <button className="botao perigo" onClick={() => confirm('Encerrar a instituição? Os acessos serão bloqueados.') && form.enviar(async (v) => { await api.post(`/admin/instituicoes/${sel.id}/status`, { status: 'ENCERRADA', motivo: v.motivo }); concluir() })}>Encerrar</button>
                </div>
                <h3 className="mt">Limites operacionais</h3>
                <form className="pilha" onSubmit={(e) => { e.preventDefault(); limites.enviar(async (v) => { await api.put(`/admin/instituicoes/${sel.id}/limites`, { limiteUsuarios: Number(v.limiteUsuarios), limiteArmazenamentoMb: Number(v.limiteArmazenamentoMb) }); concluir() }) }}>
                  <ErroForm form={limites} />
                  <div className="grade-2">
                    <Campo rotulo="Usuários" nome="limiteUsuarios" form={limites} tipo="number" min={1} obrigatorio />
                    <Campo rotulo="Armazenamento (MB)" nome="limiteArmazenamentoMb" form={limites} tipo="number" min={10} obrigatorio />
                  </div>
                  <button className="botao secundario">Salvar limites</button>
                </form>
              </>
            )}
          </div>
        )}
      </Modal>
    </Pagina>
  )
}

export function Conhecimento() {
  const [aba, setAba] = useState('processos')
  return (
    <Pagina titulo="Base de conhecimento" descricao="Conteúdos, processos seletivos, mapeamentos e recursos educacionais validados.">
      <Abas abas={[['processos', 'Processos seletivos'], ['topicos', 'Conteúdos e competências'], ['recursos', 'Recursos educacionais']]} atual={aba} mudar={setAba} />
      {aba === 'processos' && <Processos />}
      {aba === 'topicos' && <Topicos />}
      {aba === 'recursos' && <Recursos />}
    </Pagina>
  )
}

function Topicos() {
  const [busca, setBusca] = useState('')
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/conhecimento/topicos' + qs({ busca }))
  const [sel, setSel] = useState<Linha | 'novo' | null>(null)
  const form = useFormulario({})
  return (
    <>
      <div className="linha" style={{ marginBottom: 12, justifyContent: 'space-between' }}>
        <input placeholder="Buscar por nome, código ou área" aria-label="Buscar" value={busca} onChange={(e) => setBusca(e.target.value)} style={{ maxWidth: 360 }} />
        <button className="botao" onClick={() => { setSel('novo'); form.redefinir({ etapa: 'MEDIO' }) }}>Novo conteúdo</button>
      </div>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum conteúdo cadastrado.">
        <Tabela colunas={['Código', 'Conteúdo', 'Área', 'Etapa', '']}>
          {dados?.map((t) => (
            <tr key={t.id}>
              <td><code>{t.codigo || '-'}</code></td><td>{t.nome}</td><td>{t.area}</td><td>{rotulo(t.etapa)}</td>
              <td><button className="botao secundario pequeno" onClick={() => { setSel(t); form.redefinir({ codigo: t.codigo, nome: t.nome, area: t.area, etapa: t.etapa, descricao: t.descricao }) }}>Editar</button></td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <Modal titulo={sel === 'novo' ? 'Novo conteúdo' : 'Editar conteúdo'} aberto={!!sel} fechar={() => setSel(null)}>
        <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { if (sel === 'novo') await api.post('/conhecimento/topicos', v); else if (sel) await api.put(`/conhecimento/topicos/${sel.id}`, v); setSel(null); recarregar() }) }}>
          <ErroForm form={form} />
          <div className="grade-2">
            <Campo rotulo="Código (ex.: BNCC)" nome="codigo" form={form} />
            <Campo rotulo="Etapa" nome="etapa" form={form} tipo="select" opcoes={opcoesDe(ETAPAS)} obrigatorio />
          </div>
          <Campo rotulo="Nome" nome="nome" form={form} obrigatorio />
          <Campo rotulo="Área do conhecimento" nome="area" form={form} obrigatorio />
          <Campo rotulo="Descrição e habilidades" nome="descricao" form={form} tipo="textarea" />
          <button className="botao" disabled={form.enviando}>Salvar</button>
        </form>
      </Modal>
    </>
  )
}

function Processos() {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/conhecimento/processos')
  const [sel, setSel] = useState<Linha | 'novo' | null>(null)
  const [mapa, setMapa] = useState<string | null>(null)
  const form = useFormulario({})
  return (
    <>
      <button className="botao" style={{ marginBottom: 12 }} onClick={() => { setSel('novo'); form.redefinir({ tipo: 'ENEM', etapaAlvo: 'MEDIO', ativo: true }) }}>Novo processo seletivo</button>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum processo seletivo cadastrado.">
        <Tabela colunas={['Processo', 'Etapa', 'Inscrições', 'Conteúdos validados', 'Situação', '']}>
          {dados?.map((p) => (
            <tr key={p.id}>
              <td>{p.nome}<div className="mudo pequeno">{rotulo(p.tipo)}</div></td>
              <td>{rotulo(p.etapa_alvo)}</td>
              <td className="pequeno">{fmtData(p.inscricao_inicio)} a {fmtData(p.inscricao_fim)}</td>
              <td>{p.topicos_validados}</td>
              <td>{p.ativo ? <Selo valor="ATIVA" texto="Ativo" /> : <Selo valor="ENCERRADA" texto="Inativo" />}</td>
              <td className="linha">
                <button className="botao secundario pequeno" onClick={() => { setSel(p); form.redefinir({ nome: p.nome, tipo: p.tipo, etapaAlvo: p.etapa_alvo, descricao: p.descricao, requisitos: p.requisitos, etapas: p.etapas, inscricaoInicio: p.inscricao_inicio, inscricaoFim: p.inscricao_fim, provaData: p.prova_data, siteOficial: p.site_oficial, ativo: p.ativo }) }}>Editar</button>
                <button className="botao pequeno" onClick={() => setMapa(p.id)}>Mapeamento</button>
              </td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      {mapa && <Mapeamento processoId={mapa} fechar={() => { setMapa(null); recarregar() }} />}
      <Modal titulo={sel === 'novo' ? 'Novo processo seletivo' : 'Editar processo seletivo'} aberto={!!sel} fechar={() => setSel(null)}>
        <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { const c = { ...v, ativo: !!v.ativo, inscricaoInicio: v.inscricaoInicio || null, inscricaoFim: v.inscricaoFim || null, provaData: v.provaData || null }; if (sel === 'novo') await api.post('/conhecimento/processos', c); else if (sel) await api.put(`/conhecimento/processos/${sel.id}`, c); setSel(null); recarregar() }) }}>
          <ErroForm form={form} />
          <Campo rotulo="Nome" nome="nome" form={form} obrigatorio />
          <div className="grade-2">
            <Campo rotulo="Tipo" nome="tipo" form={form} tipo="select" opcoes={opcoesDe(['ETEC', 'INSTITUTO_FEDERAL', 'ENEM', 'VESTIBULAR', 'BOLSA', 'OUTRO'])} obrigatorio />
            <Campo rotulo="Etapa do público" nome="etapaAlvo" form={form} tipo="select" opcoes={opcoesDe(ETAPAS)} obrigatorio />
            <Campo rotulo="Início das inscrições" nome="inscricaoInicio" form={form} tipo="date" />
            <Campo rotulo="Fim das inscrições" nome="inscricaoFim" form={form} tipo="date" />
            <Campo rotulo="Data da prova" nome="provaData" form={form} tipo="date" />
            <Campo rotulo="Site oficial" nome="siteOficial" form={form} tipo="url" obrigatorio />
          </div>
          <Campo rotulo="Como funciona" nome="descricao" form={form} tipo="textarea" obrigatorio />
          <Campo rotulo="Requisitos" nome="requisitos" form={form} tipo="textarea" />
          <Campo rotulo="Etapas" nome="etapas" form={form} tipo="textarea" />
          <Campo rotulo="Ativo (visível aos estudantes)" nome="ativo" form={form} tipo="checkbox" />
          <button className="botao" disabled={form.enviando}>Salvar</button>
        </form>
      </Modal>
    </>
  )
}

function Mapeamento({ processoId, fechar }: { processoId: string; fechar: () => void }) {
  const { dados: p, recarregar } = useDados<Linha>(`/conhecimento/processos/${processoId}`)
  const { dados: topicos } = useDados<Linha[]>('/conhecimento/topicos')
  const form = useFormulario({ peso: 3 })
  const [msg, setMsg] = useState<string | null>(null)
  const validar = (t: Linha, decisao: string) => api.post(`/conhecimento/processos/${processoId}/topicos/${t.id}/validacao`, { decisao }).then(recarregar).catch((e: ApiError) => setMsg(e.message))
  return (
    <div className="cartao mt">
      <div className="linha" style={{ justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0 }}>Mapeamento: {p?.nome}</h2>
        <button className="botao terciario" onClick={fechar}>Fechar</button>
      </div>
      <p className="mudo pequeno">Somente mapeamentos validados são usados pelo motor de recomendações.</p>
      <Aviso texto={msg} tipo="erro" fechar={() => setMsg(null)} />
      <form className="linha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post(`/conhecimento/processos/${processoId}/topicos`, { topicoId: v.topicoId, peso: Number(v.peso) }); recarregar() }) }}>
        <div style={{ flex: 2, minWidth: 220 }}><Campo rotulo="Conteúdo" nome="topicoId" form={form} tipo="select" opcoes={(topicos || []).map((t) => ({ valor: t.id, rotulo: `${t.codigo ? t.codigo + ' · ' : ''}${t.nome}` }))} obrigatorio /></div>
        <div style={{ flex: 1, minWidth: 120 }}><Campo rotulo="Peso (1 a 5)" nome="peso" form={form} tipo="number" min={1} max={5} obrigatorio /></div>
        <button className="botao" style={{ alignSelf: 'flex-end' }} disabled={form.enviando}>Propor</button>
      </form>
      <ErroForm form={form} />
      {p && (
        <Tabela colunas={['Conteúdo', 'Peso', 'Status', '']}>
          {p.topicos.map((t: Linha) => (
            <tr key={t.id}>
              <td>{t.nome}<div className="mudo pequeno">{t.area}</div></td>
              <td>{t.peso}</td>
              <td><Selo valor={t.status} /></td>
              <td className="linha">
                {t.status !== 'VALIDADO' && <button className="botao pequeno" onClick={() => validar(t, 'VALIDAR')}>Validar</button>}
                {t.status !== 'REJEITADO' && <button className="botao secundario pequeno" onClick={() => validar(t, 'REJEITAR')}>Rejeitar</button>}
                <button className="botao terciario pequeno" onClick={() => api.del(`/conhecimento/processos/${processoId}/topicos/${t.id}`).then(recarregar)}>Remover</button>
              </td>
            </tr>
          ))}
        </Tabela>
      )}
    </div>
  )
}

function Recursos() {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>('/conhecimento/recursos')
  const { dados: topicos } = useDados<Linha[]>('/conhecimento/topicos')
  const [sel, setSel] = useState<Linha | 'novo' | null>(null)
  const form = useFormulario({})
  return (
    <>
      <button className="botao" style={{ marginBottom: 12 }} onClick={() => { setSel('novo'); form.redefinir({ tipo: 'VIDEO', validado: false }) }}>Novo recurso</button>
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Nenhum recurso cadastrado.">
        <Tabela colunas={['Recurso', 'Conteúdo', 'Tipo', 'Validação', '']}>
          {dados?.map((r) => (
            <tr key={r.id}>
              <td><a href={r.url} target="_blank" rel="noopener noreferrer">{r.titulo}</a><div className="mudo pequeno">{r.fonte}</div></td>
              <td>{r.topico_nome}</td>
              <td>{rotulo(r.tipo)}</td>
              <td>{r.validado ? <Selo valor="VALIDADO" /> : <Selo valor="PROPOSTO" texto="Não validado" />}</td>
              <td className="linha">
                <button className="botao secundario pequeno" onClick={() => { setSel(r); form.redefinir({ topicoId: r.topico_id, titulo: r.titulo, url: r.url, tipo: r.tipo, fonte: r.fonte, validado: r.validado }) }}>Editar</button>
                <button className="botao terciario pequeno" onClick={() => confirm('Excluir?') && api.del(`/conhecimento/recursos/${r.id}`).then(recarregar)}>Excluir</button>
              </td>
            </tr>
          ))}
        </Tabela>
      </Estado>
      <Modal titulo={sel === 'novo' ? 'Novo recurso' : 'Editar recurso'} aberto={!!sel} fechar={() => setSel(null)}>
        <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { const c = { ...v, validado: !!v.validado }; if (sel === 'novo') await api.post('/conhecimento/recursos', c); else if (sel) await api.put(`/conhecimento/recursos/${sel.id}`, c); setSel(null); recarregar() }) }}>
          <ErroForm form={form} />
          <Campo rotulo="Conteúdo" nome="topicoId" form={form} tipo="select" opcoes={(topicos || []).map((t) => ({ valor: t.id, rotulo: t.nome }))} obrigatorio />
          <Campo rotulo="Título" nome="titulo" form={form} obrigatorio />
          <Campo rotulo="Link" nome="url" form={form} tipo="url" obrigatorio />
          <div className="grade-2">
            <Campo rotulo="Tipo" nome="tipo" form={form} tipo="select" opcoes={opcoesDe(['VIDEO', 'TEXTO', 'EXERCICIO', 'CURSO'])} obrigatorio />
            <Campo rotulo="Fonte" nome="fonte" form={form} obrigatorio />
          </div>
          <Campo rotulo="Recurso gratuito, confiável e validado pela equipe CK" nome="validado" form={form} tipo="checkbox" />
          <button className="botao" disabled={form.enviando}>Salvar</button>
        </form>
      </Modal>
    </>
  )
}
