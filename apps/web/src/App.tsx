import { ReactNode, useEffect } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Fala, Pagina } from './components/ui'
import { Papel, SessaoProvider, useSessao } from './lib/sessao'
import { Conhecimento, Instituicoes } from './features/admin'
import { AtividadeDetalhe, Atividades, DisciplinaDetalhe, Disciplinas, Historico } from './features/atividades'
import { Calendario, ComunicadoDetalhe, Comunicados, Duvidas } from './features/comunicacao'
import { Auditoria, Estrutura, TurmaDetalhe, Turmas, Usuarios } from './features/escola'
import { Objetivos, PlanoEstudos } from './features/estudante'
import { Inicio, Notificacoes, Preferencias, Sessoes } from './features/inicio'
import { ModeracaoOportunidades, OportunidadeDetalhe, Oportunidades, OportunidadesAcademicas, ProcessoDetalhe } from './features/oportunidades'
import { ProgressoCurricular, PtdDetalhe, Ptds } from './features/pedagogico'
import { Ativar, Entrar, RecuperarSenha, RedefinirSenha, SolicitarIngresso } from './features/publico'
import { Relatorios } from './features/relatorios'

function Carregando() {
  return (
    <div className="carregando-app" aria-busy="true">
      <div className="carregando-app-logo">
        <span className="anel a" /><span className="anel b" /><span className="anel c" />
        <img src="/marca/logo-transparente.webp" alt="Carregando ConneCK" />
      </div>
      <p>Conectando<span className="pontos"><i>.</i><i>.</i><i>.</i></span></p>
    </div>
  )
}

function Protegida() {
  const { usuario, carregando } = useSessao()
  if (carregando) return <Carregando />
  if (!usuario) return <Navigate to="/entrar" replace />
  return <Layout />
}

// A raiz é a página de apresentação estática (public/inicio), entregue pelo servidor.
// Se o app abriu direto na raiz, o servidor não a entregou (ou está sem conexão): vale o comportamento antigo.
const abriuNaRaiz = typeof window !== 'undefined' && window.location.pathname === '/'

function Raiz() {
  const { usuario, carregando } = useSessao()
  const recarregar = !abriuNaRaiz && !carregando && !usuario
  useEffect(() => {
    if (recarregar) window.location.replace('/')
  }, [recarregar])
  if (carregando || recarregar) return <Carregando />
  if (usuario) return <Navigate to="/painel" replace />
  return <Navigate to="/entrar" replace />
}

function Perfis({ p, children }: { p: Papel[]; children: ReactNode }) {
  const { usuario } = useSessao()
  if (!usuario || !p.includes(usuario.papel)) return <NaoEncontrada />
  return <>{children}</>
}

function NaoEncontrada() {
  return (
    <Pagina titulo="Página não encontrada">
      <div className="nao-encontrada cartao">
        <img src="/personagem/mascote-lupa.webp" alt="" />
        <div>
          <span className="codigo-404">404</span>
          <Fala>Procurei por todo canto e não achei esse endereço. Talvez ele não exista ou você não tenha acesso. Que tal voltar ao início?</Fala>
          <Link to="/painel" className="botao">Voltar ao início</Link>
        </div>
      </div>
    </Pagina>
  )
}

const G: Papel[] = ['GESTOR', 'SECRETARIA']
const E: Papel[] = ['GESTOR', 'SECRETARIA', 'PROFESSOR', 'ALUNO']

export default function App() {
  return (
    <SessaoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Raiz />} />
          <Route path="/entrar" element={<Entrar />} />
          <Route path="/recuperar-senha" element={<RecuperarSenha />} />
          <Route path="/redefinir-senha/:token" element={<RedefinirSenha />} />
          <Route path="/ativar/:token" element={<Ativar />} />
          <Route path="/solicitar-ingresso" element={<SolicitarIngresso />} />
          <Route element={<Protegida />}>
            <Route path="/painel" element={<Inicio />} />
            <Route path="/notificacoes" element={<Notificacoes />} />
            <Route path="/calendario" element={<Calendario />} />
            <Route path="/preferencias" element={<Preferencias />} />
            <Route path="/sessoes" element={<Sessoes />} />
            <Route path="/comunicados" element={<Perfis p={E}><Comunicados /></Perfis>} />
            <Route path="/comunicados/:id" element={<Perfis p={E}><ComunicadoDetalhe /></Perfis>} />
            <Route path="/duvidas" element={<Perfis p={['PROFESSOR', 'ALUNO']}><Duvidas /></Perfis>} />
            <Route path="/disciplinas" element={<Perfis p={['PROFESSOR', 'ALUNO']}><Disciplinas /></Perfis>} />
            <Route path="/disciplinas/:id" element={<Perfis p={['PROFESSOR', 'ALUNO']}><DisciplinaDetalhe /></Perfis>} />
            <Route path="/atividades" element={<Perfis p={E}><Atividades /></Perfis>} />
            <Route path="/atividades/:id" element={<Perfis p={E}><AtividadeDetalhe /></Perfis>} />
            <Route path="/historico" element={<Perfis p={['ALUNO']}><Historico /></Perfis>} />
            <Route path="/ptds" element={<Perfis p={['GESTOR', 'SECRETARIA', 'PROFESSOR']}><Ptds /></Perfis>} />
            <Route path="/ptds/:id" element={<Perfis p={['GESTOR', 'SECRETARIA', 'PROFESSOR']}><PtdDetalhe /></Perfis>} />
            <Route path="/progresso-curricular" element={<Perfis p={E}><ProgressoCurricular /></Perfis>} />
            <Route path="/objetivos" element={<Perfis p={['ALUNO']}><Objetivos /></Perfis>} />
            <Route path="/plano-de-estudos" element={<Perfis p={['ALUNO']}><PlanoEstudos /></Perfis>} />
            <Route path="/oportunidades-academicas" element={<OportunidadesAcademicas />} />
            <Route path="/oportunidades-academicas/:id" element={<ProcessoDetalhe />} />
            <Route path="/oportunidades" element={<Oportunidades />} />
            <Route path="/oportunidades/:id" element={<OportunidadeDetalhe />} />
            <Route path="/relatorios" element={<Perfis p={['ADMIN_CK', 'GESTOR', 'SECRETARIA', 'PROFESSOR']}><Relatorios /></Perfis>} />
            <Route path="/usuarios" element={<Perfis p={G}><Usuarios /></Perfis>} />
            <Route path="/turmas" element={<Perfis p={G}><Turmas /></Perfis>} />
            <Route path="/turmas/:id" element={<Perfis p={G}><TurmaDetalhe /></Perfis>} />
            <Route path="/estrutura" element={<Perfis p={G}><Estrutura /></Perfis>} />
            <Route path="/auditoria" element={<Perfis p={['ADMIN_CK', 'GESTOR']}><Auditoria /></Perfis>} />
            <Route path="/admin/instituicoes" element={<Perfis p={['ADMIN_CK']}><Instituicoes /></Perfis>} />
            <Route path="/admin/conhecimento" element={<Perfis p={['ADMIN_CK']}><Conhecimento /></Perfis>} />
            <Route path="/admin/oportunidades" element={<Perfis p={['ADMIN_CK']}><ModeracaoOportunidades /></Perfis>} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SessaoProvider>
  )
}
