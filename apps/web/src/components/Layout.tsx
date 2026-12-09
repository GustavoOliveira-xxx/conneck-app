import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { rotulo } from '../lib/formato'
import { Papel, useSessao } from '../lib/sessao'

type Item = [string, string, Papel[]]
const GESTAO: Papel[] = ['GESTOR', 'SECRETARIA']
const ESCOLA: Papel[] = ['GESTOR', 'SECRETARIA', 'PROFESSOR', 'ALUNO']
const TODOS: Papel[] = ['ADMIN_CK', ...ESCOLA]

const MENU: [string, Item[]][] = [
  ['Geral', [
    ['/', 'Início', TODOS],
    ['/calendario', 'Calendário', TODOS],
    ['/notificacoes', 'Notificações', TODOS],
  ]],
  ['Comunicação', [
    ['/comunicados', 'Comunicados', ESCOLA],
    ['/duvidas', 'Dúvidas pedagógicas', ['PROFESSOR', 'ALUNO']],
  ]],
  ['Atividades', [
    ['/disciplinas', 'Minhas disciplinas', ['PROFESSOR', 'ALUNO']],
    ['/atividades', 'Atividades', ESCOLA],
    ['/historico', 'Histórico de entregas', ['ALUNO']],
    ['/ptds', 'Planejamentos (PTD)', ['GESTOR', 'SECRETARIA', 'PROFESSOR']],
  ]],
  ['Acompanhamento', [
    ['/objetivos', 'Objetivos e recomendações', ['ALUNO']],
    ['/plano-de-estudos', 'Plano de estudos', ['ALUNO']],
    ['/oportunidades-academicas', 'Oportunidades acadêmicas', TODOS],
    ['/oportunidades', 'Oportunidades profissionais', TODOS],
    ['/progresso-curricular', 'Progresso curricular', ESCOLA],
    ['/relatorios', 'Relatórios', ['ADMIN_CK', 'GESTOR', 'SECRETARIA', 'PROFESSOR']],
  ]],
  ['Escola e turmas', [
    ['/usuarios', 'Usuários', GESTAO],
    ['/turmas', 'Turmas', GESTAO],
    ['/estrutura', 'Séries, cursos e disciplinas', GESTAO],
    ['/auditoria', 'Auditoria', ['ADMIN_CK', 'GESTOR']],
  ]],
  ['Administração CK', [
    ['/admin/instituicoes', 'Instituições', ['ADMIN_CK']],
    ['/admin/conhecimento', 'Base de conhecimento', ['ADMIN_CK']],
    ['/admin/oportunidades', 'Moderação de oportunidades', ['ADMIN_CK']],
  ]],
]

export function Layout() {
  const { usuario, sair } = useSessao()
  const [aberto, setAberto] = useState(false)
  const [naoLidas, setNaoLidas] = useState(0)
  const local = useLocation()
  const navegar = useNavigate()
  useEffect(() => setAberto(false), [local.pathname])
  useEffect(() => {
    const buscar = () => api.get<{ nao_lidas: number }>('/notificacoes/resumo').then((r) => setNaoLidas(r.nao_lidas)).catch(() => undefined)
    buscar()
    const t = setInterval(buscar, 60000)
    return () => clearInterval(t)
  }, [local.pathname])
  if (!usuario) return null
  return (
    <div className="app">
      <a href="#conteudo" className="pular">Pular para o conteúdo</a>
      <nav className={'lateral' + (aberto ? ' aberta' : '')} aria-label="Menu principal">
        <Link to="/" className="marca">
          <img src="/logo.png" alt="" />
          ConneCK
        </Link>
        {MENU.map(([grupo, itens]) => {
          const visiveis = itens.filter((i) => i[2].includes(usuario.papel))
          if (!visiveis.length) return null
          return (
            <div key={grupo}>
              <div className="grupo">{grupo}</div>
              {visiveis.map(([href, texto]) => (
                <NavLink key={href} to={href} end={href === '/'} className="item">{texto}</NavLink>
              ))}
            </div>
          )
        })}
      </nav>
      <div className="principal">
        <header className="topo">
          <button className="botao secundario pequeno menu-movel" onClick={() => setAberto(!aberto)} aria-expanded={aberto}>Menu</button>
          <div className="espaco mudo pequeno">{usuario.escola_nome || 'Conscious Knowledge'}</div>
          <Link to="/notificacoes" className="botao secundario pequeno sino" aria-label={`Notificações, ${naoLidas} não lidas`}>
            Notificações{naoLidas > 0 && <span className="contador">{naoLidas}</span>}
          </Link>
          <details style={{ position: 'relative' }}>
            <summary className="botao secundario pequeno" style={{ listStyle: 'none' }}>{usuario.nome.split(' ').slice(0, 2).join(' ')}</summary>
            <div className="cartao" style={{ position: 'absolute', right: 0, top: 48, minWidth: 220, zIndex: 10, padding: 12 }}>
              <div className="pequeno mudo">{rotulo(usuario.papel)}</div>
              <div className="pilha mt">
                <Link to="/preferencias">Preferências e acessibilidade</Link>
                <Link to="/sessoes">Sessões e segurança</Link>
                <button className="botao secundario pequeno" onClick={() => sair().then(() => navegar('/entrar'))}>Sair</button>
              </div>
            </div>
          </details>
        </header>
        <main className="conteudo" id="conteudo" tabIndex={-1}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
