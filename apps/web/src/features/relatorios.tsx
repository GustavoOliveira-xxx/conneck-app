import { useState } from 'react'
import { Linha, qs } from '../lib/api'
import { hojeIso } from '../lib/formato'
import { useSessao } from '../lib/sessao'
import { useDados } from '../lib/useDados'
import { Estado, Pagina, Tabela } from '../components/ui'

const TIPOS: Record<string, [string, string[]]> = {
  entregas: ['Atividades e entregas', ['GESTOR', 'SECRETARIA', 'PROFESSOR']],
  engajamento: ['Engajamento estudantil', ['GESTOR', 'SECRETARIA']],
  usuarios: ['Usuários da instituição', ['GESTOR', 'SECRETARIA']],
  instituicoes: ['Instituições', ['ADMIN_CK']],
}

export function Relatorios() {
  const { usuario } = useSessao()
  const disponiveis = Object.entries(TIPOS).filter(([, [, p]]) => usuario && p.includes(usuario.papel))
  const [tipo, setTipo] = useState(disponiveis[0]?.[0] || '')
  const [de, setDe] = useState(hojeIso(-30))
  const [ate, setAte] = useState(hojeIso())
  const filtro = qs({ de, ate })
  const { dados, erro, carregando, recarregar } = useDados<Linha>(tipo ? `/relatorios/${tipo}${filtro}` : null)
  return (
    <Pagina titulo="Relatórios" descricao="Visualize e exporte em PDF, XLSX ou CSV.">
      <div className="cartao linha" style={{ alignItems: 'flex-end' }}>
        <label className="campo"><span>Relatório</span>
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>{disponiveis.map(([k, [r]]) => <option key={k} value={k}>{r}</option>)}</select>
        </label>
        {(tipo === 'entregas' || tipo === 'engajamento') && (
          <>
            <label className="campo"><span>De</span><input type="date" value={de} onChange={(e) => setDe(e.target.value)} /></label>
            <label className="campo"><span>Até</span><input type="date" value={ate} onChange={(e) => setAte(e.target.value)} /></label>
          </>
        )}
        {['pdf', 'xlsx', 'csv'].map((f) => <a key={f} className="botao secundario" href={`/api/relatorios/${tipo}${filtro}&formato=${f}`}>{f.toUpperCase()}</a>)}
      </div>
      <div className="mt">
        <Estado carregando={carregando} erro={erro} tentar={recarregar} vazio={!dados?.linhas.length} mensagemVazia="Sem dados para o período.">
          {dados && (
            <Tabela colunas={dados.colunas}>
              {dados.linhas.map((l: unknown[], i: number) => <tr key={i}>{l.map((c, j) => <td key={j}>{c == null ? '-' : String(c)}</td>)}</tr>)}
            </Tabela>
          )}
        </Estado>
      </div>
    </Pagina>
  )
}
