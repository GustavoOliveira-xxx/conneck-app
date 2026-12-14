import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Papel } from '../lib/sessao'
import { movimentoReduzido } from './efeitos'
import { Icone } from './icones'

const GRUPOS: [string, string[], number][] = [
  ['cabeca', ['head'], 0],
  ['cabelo', ['hair'], 16],
  ['olhos', ['eye_left', 'eye_right'], 24],
  ['boca', ['mouth'], 26],
  ['sobrancelhas', ['eyebrow_left', 'eyebrow_right'], 30],
  ['nariz', ['nose'], 38],
]

let cache: Record<string, string> | null = null
let promessa: Promise<Record<string, string>> | null = null

function carregar() {
  if (!promessa)
    promessa = fetch('/mascote.svg')
      .then((r) => r.text())
      .then((txt) => {
        const doc = new DOMParser().parseFromString(txt, 'image/svg+xml')
        const vb = doc.documentElement.getAttribute('viewBox') || '0 0 1254 1254'
        const out: Record<string, string> = {}
        for (const [nome, ids] of GRUPOS) {
          const corpo = ids.map((id) => doc.getElementById(id)?.outerHTML || '').join('').replace(/ id="/g, ' data-id="')
          out[nome] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">${corpo}</svg>`
        }
        cache = out
        return out
      })
  return promessa
}

const ORBES = ['maleta', 'capelo', 'livro', 'lampada']

export function MascoteVivo({ tamanho = 160, falando = false, orbita = false, seguir = true, humor = 'feliz', className = '' }: {
  tamanho?: number
  falando?: boolean
  orbita?: boolean
  seguir?: boolean
  humor?: 'feliz' | 'pensando' | 'surpreso'
  className?: string
}) {
  const [camadas, setCamadas] = useState(cache)
  const [piscando, setPiscando] = useState(false)
  const [reagindo, setReagindo] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!camadas) carregar().then(setCamadas).catch(() => undefined)
  }, [camadas])
  useEffect(() => {
    if (movimentoReduzido()) return
    let t = 0
    const timers: number[] = []
    const piscar = (ms: number) => {
      setPiscando(true)
      timers.push(window.setTimeout(() => setPiscando(false), ms))
    }
    const agendar = () => {
      t = window.setTimeout(() => {
        piscar(140)
        if (Math.random() < 0.3) timers.push(window.setTimeout(() => piscar(120), 320))
        agendar()
      }, 2000 + Math.random() * 3500)
    }
    agendar()
    return () => {
      clearTimeout(t)
      timers.forEach(clearTimeout)
    }
  }, [])
  useEffect(() => {
    const el = ref.current
    if (!seguir || !el) return
    let raf = 0
    const mover = (e: PointerEvent) => {
      if (movimentoReduzido()) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.45)))
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.45)))
        el.style.setProperty('--vx', dx.toFixed(3))
        el.style.setProperty('--vy', dy.toFixed(3))
      })
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', mover)
    }
  }, [seguir])
  const reagir = () => {
    if (movimentoReduzido() || reagindo) return
    setReagindo(true)
    setTimeout(() => setReagindo(false), 900)
  }
  const escala = tamanho / 200
  const persp = tamanho * 4
  const classes = ['mv', className, piscando && 'mv-piscando', falando && 'mv-falando', reagindo && 'mv-reagindo', 'mv-' + humor, orbita && 'mv-com-orbita'].filter(Boolean).join(' ')
  return (
    <div ref={ref} className={classes} style={{ '--t': tamanho + 'px', '--p': persp + 'px' } as CSSProperties} onPointerEnter={reagir} aria-hidden="true">
      <div className="mv-aura" />
      <div className="mv-flutua">
        <div className="mv-cena">
          {camadas ? (
            GRUPOS.map(([nome, , z]) => {
              const zz = z * escala
              return (
                <div key={nome} className={'mv-camada mv-' + nome} style={{ '--z': zz + 'px', '--s': ((persp - zz) / persp).toFixed(4) } as CSSProperties}
                  dangerouslySetInnerHTML={{ __html: camadas[nome] }} />
              )
            })
          ) : (
            <img className="mv-camada" src="/mascote.svg" alt="" />
          )}
          {orbita && (
            <div className="mv-orbita">
              <div className="mv-orbita-gira">
                {ORBES.map((n, i) => (
                  <div key={n} className="mv-orbe" style={{ '--a': i * 90 + 'deg' } as CSSProperties}>
                    <div className="mv-orbe-face"><Icone nome={n} tamanho={Math.max(14, tamanho * 0.11)} /></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="mv-sombra" />
    </div>
  )
}

export function useDigitar(texto: string | null, velocidade = 22) {
  const [n, setN] = useState(() => (texto && !movimentoReduzido() ? 0 : Number.MAX_SAFE_INTEGER))
  useEffect(() => {
    if (!texto || movimentoReduzido()) {
      setN(Number.MAX_SAFE_INTEGER)
      return
    }
    setN(0)
    let i = 0
    const t = setInterval(() => {
      i += 1
      setN(i)
      if (i >= texto.length) clearInterval(t)
    }, velocidade)
    return () => clearInterval(t)
  }, [texto, velocidade])
  const digitando = !!texto && n < texto.length
  return { visivel: texto ? texto.slice(0, n) : '', digitando }
}

export function Fala({ children, tamanho = 84 }: { children: ReactNode; tamanho?: number }) {
  const texto = typeof children === 'string' ? children : null
  const { visivel, digitando } = useDigitar(texto)
  return (
    <div className="fala">
      <MascoteVivo tamanho={tamanho} falando={digitando} />
      <div className="balao">
        {texto ? (
          <>
            <span className="so-leitor">{texto}</span>
            <span aria-hidden="true">{visivel}{digitando && <span className="cursor-digita" />}</span>
          </>
        ) : children}
      </div>
    </div>
  )
}

const DICAS: Record<string, string[]> = {
  '/painel': ['Bem-vindo! Use o menu ao lado para navegar. Eu fico aqui com dicas para cada tela.', 'Os cartões do início levam direto para o que precisa da sua atenção.'],
  '/atividades': ['Seu rascunho fica salvo enquanto você escreve. Pode fechar e voltar depois sem perder nada.', 'Atividades atrasadas ainda podem ser entregues, mas ficam marcadas como atrasadas.'],
  '/calendario': ['No calendário aparecem provas, prazos de atividades e até os seus estudos planejados.'],
  '/plano-de-estudos': ['Informe quando você tem tempo livre e eu organizo sessões de 40 minutos para você.', 'Marque as sessões concluídas: as revisões são reagendadas automaticamente.'],
  '/objetivos': ['Escolha um processo seletivo como objetivo e faça o diagnóstico para receber recomendações sob medida.'],
  '/oportunidades': ['A candidatura acontece no site da organização. Favorite as vagas para acompanhar os prazos.'],
  '/oportunidades-academicas': ['Confira sempre o edital oficial. As datas podem mudar!'],
  '/comunicados': ['Alguns comunicados pedem confirmação de ciência. Não esqueça de confirmar!'],
  '/duvidas': ['Pergunte sem medo: seus professores respondem por aqui.'],
  '/historico': ['Aqui ficam todas as suas entregas, notas e comentários dos professores.'],
  '/disciplinas': ['Abra uma disciplina para ver materiais, conteúdos das aulas e atividades.'],
  '/ptds': ['Envie o PTD para análise da coordenação. Cada alteração gera uma nova versão.'],
  '/usuarios': ['Dá para importar vários usuários de uma vez por CSV. Use a simulação antes para conferir.'],
  '/turmas': ['Abra uma turma para vincular professores, disciplinas e matricular alunos.'],
  '/relatorios': ['Todo relatório pode ser exportado em PDF, XLSX ou CSV.'],
  '/admin/instituicoes': ['Ao aprovar uma instituição, o link de ativação do gestor aparece para você copiar.'],
  '/preferencias': ['Prefere menos animação? Ative o movimento reduzido aqui. Também dá para trocar o tema.'],
}

const GERAIS = [
  'Clique em mim sempre que quiser uma dica!',
  'Você pode trocar entre tema claro e escuro em Preferências e acessibilidade.',
  'Os dados de cada escola ficam protegidos e separados das demais.',
]

export function Assistente({ papel }: { papel: Papel }) {
  const { pathname } = useLocation()
  const [aberto, setAberto] = useState(false)
  const [i, setI] = useState(0)
  const lista = [...(DICAS[pathname] || []), ...GERAIS]
  const texto = aberto ? lista[i % lista.length] : null
  const { visivel, digitando } = useDigitar(texto, 20)
  useEffect(() => setI(0), [pathname])
  return (
    <div className={'assistente' + (aberto ? ' aberto' : '')} data-papel={papel}>
      {aberto && (
        <div className="assistente-painel" role="dialog" aria-label="Dicas do Senhor ConneCK">
          <div className="assistente-topo">
            <strong>Senhor ConneCK</strong>
            <button className="botao terciario pequeno" onClick={() => setAberto(false)} aria-label="Fechar dicas"><Icone nome="fechar" tamanho={18} /></button>
          </div>
          <p aria-live="polite"><span className="so-leitor">{texto}</span><span aria-hidden="true">{visivel}{digitando && <span className="cursor-digita" />}</span></p>
          <button className="botao secundario pequeno" onClick={() => setI(i + 1)}><Icone nome="lampada" tamanho={16} /> Outra dica</button>
        </div>
      )}
      <button className="assistente-botao" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label={aberto ? 'Fechar dicas do Senhor ConneCK' : 'Abrir dicas do Senhor ConneCK'}>
        <MascoteVivo tamanho={70} falando={digitando} />
      </button>
    </div>
  )
}
