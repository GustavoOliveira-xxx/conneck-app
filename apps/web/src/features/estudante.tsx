import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, ApiError, Linha } from '../lib/api'
import { DIAS, fmtData, hojeIso, NIVEIS, rotulo } from '../lib/formato'
import { useDados } from '../lib/useDados'
import { Aviso, Estado, Pagina, Selo, Tabela } from '../components/ui'
import { comemorar } from '../components/efeitos'

export function Objetivos() {
  const rec = useDados<Linha>('/estudante/recomendacoes')
  const obj = useDados<Linha[]>('/estudante/objetivos')
  const [aberto, setAberto] = useState<Linha | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const recarregar = () => { rec.recarregar(); obj.recarregar() }
  const definir = (processoId: string) => api.post('/estudante/objetivos', { processoId }).then(() => { setMsg('Objetivo definido. Faça o diagnóstico para personalizar seu plano.'); comemorar('Objetivo definido! Rumo à aprovação!'); recarregar() }).catch((e: ApiError) => setMsg(e.message))
  return (
    <Pagina titulo="Objetivos e recomendações" descricao="Escolha aonde quer chegar e veja o que precisa estudar.">
      <Aviso texto={msg} fechar={() => setMsg(null)} />
      <h2>Meus objetivos</h2>
      <Estado carregando={obj.carregando} erro={obj.erro} tentar={obj.recarregar} vazio={!obj.dados?.length} mensagemVazia="Você ainda não definiu objetivos acadêmicos.">
        <div className="grade-2">
          {obj.dados?.map((o) => {
            const pct = o.total_topicos ? Math.round((100 * o.dominados) / o.total_topicos) : 0
            return (
              <div className="cartao" key={o.id}>
                <h3>{o.nome}</h3>
                <div className="mudo pequeno">{rotulo(o.tipo)} · inscrições até {fmtData(o.inscricao_fim)} · prova {fmtData(o.prova_data)}</div>
                <div className="barra mt" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Conteúdos dominados"><span style={{ width: pct + '%' }} /></div>
                <p className="pequeno mudo">{o.dominados} de {o.total_topicos} conteúdos dominados</p>
                <div className="linha">
                  <button className="botao pequeno" onClick={() => setAberto(o)}>Conhecimentos e diagnóstico</button>
                  <a className="botao secundario pequeno" href={o.site_oficial} target="_blank" rel="noopener noreferrer">Site oficial</a>
                  <button className="botao terciario pequeno" onClick={() => confirm('Remover este objetivo?') && api.del(`/estudante/objetivos/${o.id}`).then(recarregar)}>Remover</button>
                </div>
              </div>
            )
          })}
        </div>
      </Estado>
      {aberto && <Conhecimentos objetivo={aberto} fechar={() => { setAberto(null); obj.recarregar() }} />}
      <h2 className="mt">Recomendados para você</h2>
      <Estado carregando={rec.carregando} erro={rec.erro} tentar={rec.recarregar}>
        {rec.dados?.foco === 'HABITOS' ? (
          <div className="cartao">
            <p>Nesta etapa, o mais importante é criar hábitos de estudo, organizar sua rotina e descobrir o que você gosta.</p>
            <div className="linha"><Link className="botao" to="/calendario">Organizar minha agenda</Link><Link className="botao secundario" to="/atividades">Ver atividades</Link></div>
          </div>
        ) : (
          <Estado vazio={!rec.dados?.processos.length} mensagemVazia="Nenhuma nova recomendação no momento." acaoVazia={<Link to="/oportunidades-academicas" className="botao pequeno">Explorar oportunidades acadêmicas</Link>}>
            <div className="grade-2">
              {rec.dados?.processos.map((p: Linha) => (
                <div className="cartao" key={p.id}>
                  <div className="linha" style={{ justifyContent: 'space-between' }}><h3 style={{ margin: 0 }}>{p.nome}</h3><Selo valor="ENVIADA" texto={rotulo(p.tipo)} /></div>
                  <ul className="pequeno">{p.motivos.map((m: string) => <li key={m}>{m}</li>)}</ul>
                  <div className="linha">
                    <button className="botao pequeno" onClick={() => definir(p.id)}>Definir como objetivo</button>
                    <Link className="botao secundario pequeno" to={`/oportunidades-academicas/${p.id}`}>Saiba mais</Link>
                  </div>
                </div>
              ))}
            </div>
          </Estado>
        )}
      </Estado>
    </Pagina>
  )
}

function Conhecimentos({ objetivo, fechar }: { objetivo: Linha; fechar: () => void }) {
  const { dados, erro, carregando, recarregar } = useDados<Linha[]>(`/estudante/objetivos/processo/${objetivo.processo_id}/conhecimentos`)
  const [niveis, setNiveis] = useState<Record<string, number>>({})
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    if (dados) setNiveis(Object.fromEntries(dados.filter((t) => t.nivel != null).map((t) => [t.id, t.nivel])))
  }, [dados])
  const salvar = () => {
    const respostas = Object.entries(niveis).map(([topicoId, nivel]) => ({ topicoId, nivel }))
    api.post('/estudante/diagnostico', { respostas }).then(() => { setMsg('Diagnóstico salvo.'); recarregar() }).catch((e: ApiError) => setMsg(e.message))
  }
  return (
    <div className="cartao mt">
      <div className="linha" style={{ justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0 }}>Conhecimentos para {objetivo.nome}</h2>
        <button className="botao terciario" onClick={fechar}>Fechar</button>
      </div>
      <p className="mudo pequeno">Indique com sinceridade quanto você domina cada conteúdo. Ter visto o assunto na escola não significa dominá-lo.</p>
      <Aviso texto={msg} fechar={() => setMsg(null)} />
      <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.length} mensagemVazia="Os conteúdos deste processo ainda estão sendo mapeados pela equipe CK.">
        <Tabela colunas={['Conteúdo', 'Peso', 'Na escola', 'Situação', 'Quanto você domina?']}>
          {dados?.map((t) => (
            <tr key={t.id}>
              <td>{t.nome}<div className="mudo pequeno">{t.area}{t.recursos > 0 && ` · ${t.recursos} recurso(s) recomendados`}</div></td>
              <td>{t.peso}</td>
              <td>{t.trabalhado_na_escola ? <Selo valor="APROVADO" texto="Trabalhado" /> : '-'}</td>
              <td><Selo valor={t.situacao} /></td>
              <td>
                <select aria-label={`Nível em ${t.nome}`} value={niveis[t.id] ?? ''} onChange={(e) => setNiveis({ ...niveis, [t.id]: Number(e.target.value) })}>
                  <option value="" disabled>Selecione</option>
                  {NIVEIS.map((n, i) => <option key={i} value={i}>{n}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </Tabela>
        <button className="botao mt" onClick={salvar} disabled={!Object.keys(niveis).length}>Salvar diagnóstico</button>
      </Estado>
    </div>
  )
}

export function PlanoEstudos() {
  const disp = useDados<Linha[]>('/estudante/disponibilidade')
  const plano = useDados<Linha[]>('/estudante/plano?de=' + hojeIso(-7))
  const revisao = useDados<Linha[]>('/estudante/revisao')
  const [minutos, setMinutos] = useState<Record<number, number>>({})
  const [dias, setDias] = useState(14)
  const [msg, setMsg] = useState<{ t: string; tipo: string } | null>(null)
  const [nivel, setNivel] = useState<Record<string, number>>({})
  useEffect(() => {
    if (disp.dados) setMinutos(Object.fromEntries(disp.dados.map((d) => [d.dia_semana, d.minutos])))
  }, [disp.dados])
  const salvarDisp = () => api.put('/estudante/disponibilidade', [1, 2, 3, 4, 5, 6, 7].map((d) => ({ diaSemana: d, minutos: minutos[d] || 0 })))
    .then(() => setMsg({ t: 'Disponibilidade salva.', tipo: 'sucesso' })).catch((e: ApiError) => setMsg({ t: e.message, tipo: 'erro' }))
  const gerar = () => api.put('/estudante/disponibilidade', [1, 2, 3, 4, 5, 6, 7].map((d) => ({ diaSemana: d, minutos: minutos[d] || 0 })))
    .then(() => api.post<Linha>(`/estudante/plano/gerar?dias=${dias}`))
    .then((r) => { setMsg({ t: `Plano reorganizado com ${r.itens} sessões de estudo. Estudos já concluídos foram mantidos.`, tipo: 'sucesso' }); comemorar('Plano de estudos pronto!'); plano.recarregar() })
    .catch((e: ApiError) => setMsg({ t: e.message, tipo: 'erro' }))
  const marcar = (i: Linha, status: string) => api.put(`/estudante/plano/${i.id}`, { status, nivel: status === 'CONCLUIDO' ? nivel[i.id] ?? null : null }).then(() => { plano.recarregar(); revisao.recarregar() })
  const porDia: Record<string, Linha[]> = {}
  plano.dados?.forEach((i) => (porDia[String(i.data)] ||= []).push(i))
  const total = plano.dados?.length || 0
  const feitos = plano.dados?.filter((i) => i.status === 'CONCLUIDO').length || 0
  return (
    <Pagina titulo="Plano de estudos" descricao="Gerado a partir dos seus objetivos, diagnóstico, conteúdos da escola e disponibilidade.">
      {msg && <Aviso texto={msg.t} tipo={msg.tipo} fechar={() => setMsg(null)} />}
      <div className="grade-2">
        <div className="cartao">
          <h2>Disponibilidade semanal</h2>
          <Estado carregando={disp.carregando} erro={disp.erro} tentar={disp.recarregar}>
            <div className="pilha">
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <label key={d} className="linha" style={{ justifyContent: 'space-between' }}>
                  <span>{DIAS[d]}</span>
                  <span className="linha"><input type="number" min={0} max={600} step={10} value={minutos[d] ?? 0} onChange={(e) => setMinutos({ ...minutos, [d]: Number(e.target.value) })} style={{ width: 100 }} aria-label={`Minutos na ${DIAS[d]}`} /> min</span>
                </label>
              ))}
              <button className="botao secundario" onClick={salvarDisp}>Salvar disponibilidade</button>
            </div>
          </Estado>
        </div>
        <div className="cartao">
          <h2>Gerar ou reorganizar</h2>
          <p className="mudo pequeno">O motor de recomendações prioriza conteúdos de maior peso, com prova próxima, ainda não dominados e os que precisam de revisão.</p>
          <label className="campo"><span>Período</span>
            <select value={dias} onChange={(e) => setDias(Number(e.target.value))}>{[7, 14, 21, 28].map((d) => <option key={d} value={d}>{d} dias</option>)}</select>
          </label>
          <button className="botao mt" onClick={gerar}>Gerar plano</button>
          {total > 0 && <p className="mt pequeno">{feitos} de {total} sessões concluídas desde a semana passada.</p>}
          <h3 className="mt">Para revisar</h3>
          <Estado carregando={revisao.carregando} vazio={!revisao.dados?.length} mensagemVazia="Nenhum conteúdo para revisar agora.">
            <ul className="lista">{revisao.dados?.map((r) => <li key={r.id}>{r.nome} <span className="mudo pequeno">· {NIVEIS[r.nivel]} · revisar até {fmtData(r.revisar_em)}</span></li>)}</ul>
          </Estado>
        </div>
      </div>
      <h2 className="mt">Sessões de estudo</h2>
      <Estado carregando={plano.carregando} erro={plano.erro} tentar={plano.recarregar} vazio={!total} mensagemVazia="Defina objetivos, preencha a disponibilidade e gere seu plano." acaoVazia={<Link className="botao pequeno" to="/objetivos">Definir objetivos</Link>}>
        <div className="pilha">
          {Object.keys(porDia).sort().map((d) => (
            <div className="cartao" key={d} style={d === hojeIso() ? { borderColor: 'var(--azul)' } : undefined}>
              <h3>{fmtData(d)}{d === hojeIso() && ' · hoje'}</h3>
              <ul className="lista">
                {porDia[d].map((i) => {
                  const recursos: Linha[] = i.recursos ? JSON.parse(i.recursos) : []
                  return (
                    <li key={i.id}>
                      <div className="linha" style={{ justifyContent: 'space-between' }}>
                        <span><strong>{i.topico_nome}</strong> <span className="mudo pequeno">· {i.minutos} min · {i.area}{i.processo_nome && ` · ${i.processo_nome}`}</span> <Selo valor={i.motivo === 'REVISAO' ? 'EM_ANALISE' : undefined} texto={rotulo(i.motivo)} /></span>
                        {i.status === 'PENDENTE' ? (
                          <span className="linha">
                            <select aria-label="Como foi?" value={nivel[i.id] ?? ''} onChange={(e) => setNivel({ ...nivel, [i.id]: Number(e.target.value) })} style={{ width: 'auto' }}>
                              <option value="">Como foi?</option>
                              {NIVEIS.map((n, k) => <option key={k} value={k}>{n}</option>)}
                            </select>
                            <button className="botao pequeno" onClick={() => marcar(i, 'CONCLUIDO')}>Concluir</button>
                            <button className="botao terciario pequeno" onClick={() => marcar(i, 'PULADO')}>Pular</button>
                          </span>
                        ) : <span className="linha"><Selo valor={i.status} /><button className="botao terciario pequeno" onClick={() => marcar(i, 'PENDENTE')}>Desfazer</button></span>}
                      </div>
                      {recursos.length > 0 && <div className="pequeno mt">{recursos.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" style={{ marginRight: 12 }}>{r.titulo} ({r.fonte})</a>)}</div>}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </Estado>
    </Pagina>
  )
}
