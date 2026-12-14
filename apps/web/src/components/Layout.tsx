import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { rotulo } from '../lib/formato'
import { Papel, useSessao } from '../lib/sessao'
import { FundoVivo } from './efeitos'
import { Icone } from './icones'
import { Assistente } from './mascote'

type Item = [string, string, Papel[]]

const ICONES: Record<string, string> = {
  '/painel': 'inicio', '/calendario': 'calendario', '/notificacoes': 'sino', '/comunicados': 'megafone', '/duvidas': 'conversa',
  '/disciplinas': 'livro', '/atividades': 'prancheta', '/historico': 'historico', '/ptds': 'documento', '/objetivos': 'alvo',
  '/plano-de-estudos': 'plano', '/oportunidades-academicas': 'capelo', '/oportunidades': 'maleta', '/progresso-curricular': 'grafico',
  '/relatorios': 'relatorio', '/usuarios': 'usuarios', '/turmas': 'turmas', '/estrutura': 'camadas', '/auditoria': 'escudo',
  '/admin/instituicoes': 'predio', '/admin/conhecimento': 'atomo', '/admin/oportunidades': 'moderacao',
}

function iniciais(nome: string) {
  return nome.replace('[DEMO] ', '').split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
}
const GESTAO: Papel[] = ['GESTOR', 'SECRETARIA']
const ESCOLA: Papel[] = ['GESTOR', 'SECRETARIA', 'PROFESSOR', 'ALUNO']
const TODOS: Papel[] = ['ADMIN_CK', ...ESCOLA]

const MENU: [string, Item[]][] = [
  ['Geral', [
    ['/painel', 'Início', TODOS],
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
  const menuRef = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    setAberto(false)
    menuRef.current?.removeAttribute('open')
  }, [local.pathname])
  useEffect(() => {
    const buscar = () => api.get<{ nao_lidas: number }>('/notificacoes/resumo').then((r) => setNaoLidas(r.nao_lidas)).catch(() => undefined)
    buscar()
    const t = setInterval(buscar, 60000)
    return () => clearInterval(t)
  }, [local.pathname])
  if (!usuario) return null
  const nomeCurto = usuario.nome.replace('[DEMO] ', '').split(' ').slice(0, 2).join(' ')
  return (
    <div className="app">
      <FundoVivo />
      <a href="#conteudo" className="pular">Pular para o conteúdo</a>
      <div className={'veu' + (aberto ? ' visivel' : '')} onClick={() => setAberto(false)} aria-hidden="true" />
      <nav className={'lateral' + (aberto ? ' aberta' : '')} aria-label="Menu principal">
        <Link to="/painel" className="marca">
          <span className="marca-logo"><img src="/marca/logo-mini.webp" alt="" /></span>
          <span className="marca-nome">Conne<b>CK</b></span>
        </Link>
        <div className="lateral-rolagem">
          {MENU.map(([grupo, itens]) => {
            const visiveis = itens.filter((i) => i[2].includes(usuario.papel))
            if (!visiveis.length) return null
            return (
              <div key={grupo} className="grupo-menu">
                <div className="grupo">{grupo}</div>
                {visiveis.map(([href, texto], k) => (
                  <NavLink key={href} to={href} end={href === '/painel'} className="item" style={{ animationDelay: k * 40 + 'ms' }}>
                    <span className="item-icone"><Icone nome={ICONES[href]} tamanho={19} /></span>
                    <span className="item-texto">{texto}</span>
                  </NavLink>
                ))}
              </div>
            )
          })}
        </div>
        <div className="lateral-perfil">
          <span className="avatar">{iniciais(usuario.nome)}</span>
          <span className="perfil-texto"><strong>{nomeCurto}</strong><small>{rotulo(usuario.papel)}</small></span>
        </div>
      </nav>
      <div className="principal">
        <header className="topo">
          <button className="botao-icone menu-movel" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label="Abrir menu"><Icone nome="menu" /></button>
          <div className="espaco topo-escola"><Icone nome="predio" tamanho={16} /> <span>{usuario.escola_nome || 'Conscious Knowledge'}</span></div>
          <Link to="/notificacoes" className={'botao-icone sino' + (naoLidas > 0 ? ' tocando' : '')} aria-label={`Notificações, ${naoLidas} não lidas`}>
            <Icone nome="sino" />{naoLidas > 0 && <span className="contador">{naoLidas}</span>}
          </Link>
          <details className="menu-usuario" ref={menuRef}>
            <summary className="usuario-botao"><span className="avatar pequeno">{iniciais(usuario.nome)}</span><span className="usuario-nome">{nomeCurto}</span></summary>
            <div className="menu-flutuante">
              <div className="pequeno mudo">{rotulo(usuario.papel)}</div>
              <Link to="/preferencias"><Icone nome="engrenagem" tamanho={18} /> Preferências e acessibilidade</Link>
              <Link to="/sessoes"><Icone nome="cadeado" tamanho={18} /> Sessões e segurança</Link>
              <button className="botao secundario pequeno" onClick={() => sair().then(() => navegar('/entrar'))}><Icone nome="sair" tamanho={18} /> Sair</button>
            </div>
          </details>
        </header>
        <main className="conteudo" id="conteudo" tabIndex={-1}>
          <div className="transicao" key={local.pathname}>
            <Outlet />
          </div>
        </main>
      </div>
      <Assistente papel={usuario.papel} />
    </div>
  )
}
