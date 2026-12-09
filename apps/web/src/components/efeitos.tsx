import { useEffect, useRef, useState } from 'react'

export function movimentoReduzido() {
  return document.documentElement.dataset.movimento === 'reduzido' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function temaClaro() {
  return document.documentElement.dataset.tema === 'claro'
}

type No = { x: number; y: number; vx: number; vy: number; r: number; fase: number }

export function FundoVivo() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    let w = 0, h = 0, dpr = 1, raf = 0
    let nos: No[] = []
    const mouse = { x: -9999, y: -9999 }
    const criar = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      cv.width = w * dpr
      cv.height = h * dpr
      cv.style.width = w + 'px'
      cv.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(90, Math.round((w * h) / 17000))
      nos = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        fase: Math.random() * Math.PI * 2,
      }))
    }
    const desenhar = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const claro = temaClaro()
      const cor = claro ? '2, 132, 199' : '56, 189, 248'
      const lim = 140
      for (const n of nos) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 22000) {
          const f = (22000 - d2) / 22000
          n.vx += (dx / Math.sqrt(d2 + 1)) * f * 0.06
          n.vy += (dy / Math.sqrt(d2 + 1)) * f * 0.06
        }
        n.vx *= 0.985
        n.vy *= 0.985
        if (Math.abs(n.vx) < 0.05) n.vx += (Math.random() - 0.5) * 0.04
        if (Math.abs(n.vy) < 0.05) n.vy += (Math.random() - 0.5) * 0.04
        n.x += n.vx
        n.y += n.vy
        if (n.x < -20) n.x = w + 20
        if (n.x > w + 20) n.x = -20
        if (n.y < -20) n.y = h + 20
        if (n.y > h + 20) n.y = -20
      }
      for (let i = 0; i < nos.length; i++) {
        const a = nos[i]
        for (let j = i + 1; j < nos.length; j++) {
          const b = nos[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < lim) {
            ctx.strokeStyle = `rgba(${cor}, ${(1 - d / lim) * (claro ? 0.22 : 0.28)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      for (const n of nos) {
        const brilho = 0.55 + Math.sin(t / 900 + n.fase) * 0.35
        ctx.fillStyle = `rgba(${cor}, ${brilho})`
        ctx.shadowColor = `rgba(${cor}, 0.9)`
        ctx.shadowBlur = claro ? 0 : 8
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.shadowBlur = 0
    }
    const laco = (t: number) => {
      desenhar(t)
      raf = requestAnimationFrame(laco)
    }
    const iniciar = () => {
      cancelAnimationFrame(raf)
      if (movimentoReduzido()) desenhar(0)
      else raf = requestAnimationFrame(laco)
    }
    const mover = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const visivel = () => (document.hidden ? cancelAnimationFrame(raf) : iniciar())
    criar()
    iniciar()
    const redimensionar = () => {
      criar()
      iniciar()
    }
    window.addEventListener('resize', redimensionar)
    window.addEventListener('pointermove', mover, { passive: true })
    document.addEventListener('visibilitychange', visivel)
    const obs = new MutationObserver(iniciar)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-movimento', 'data-tema'] })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', redimensionar)
      window.removeEventListener('pointermove', mover)
      document.removeEventListener('visibilitychange', visivel)
      obs.disconnect()
    }
  }, [])
  return (
    <div className="fundo-vivo" aria-hidden="true">
      <div className="aurora a1" />
      <div className="aurora a2" />
      <div className="aurora a3" />
      <canvas ref={ref} />
      <div className="grade-luz" />
    </div>
  )
}

export function Contador({ valor, duracao = 1100 }: { valor: number; duracao?: number }) {
  const [v, setV] = useState(movimentoReduzido() ? valor : 0)
  useEffect(() => {
    if (movimentoReduzido()) {
      setV(valor)
      return
    }
    let raf = 0
    const inicio = performance.now()
    const passo = (t: number) => {
      const p = Math.min(1, (t - inicio) / duracao)
      const e = 1 - Math.pow(1 - p, 4)
      setV(Math.round(valor * e))
      if (p < 1) raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [valor, duracao])
  return <>{v}</>
}

export function confete(origem?: { x: number; y: number }) {
  if (movimentoReduzido()) return
  const cv = document.createElement('canvas')
  cv.className = 'confete'
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = window.innerWidth, h = window.innerHeight
  cv.width = w * dpr
  cv.height = h * dpr
  document.body.appendChild(cv)
  const ctx = cv.getContext('2d')!
  ctx.scale(dpr, dpr)
  const cores = ['#079fe8', '#38bdf8', '#85e5ff', '#ffffff', '#16fea9', '#6366f1', '#fbbf24']
  const ox = origem?.x ?? w / 2, oy = origem?.y ?? h * 0.42
  const pecas = Array.from({ length: 160 }, () => {
    const ang = Math.random() * Math.PI * 2
    const vel = Math.random() * 11 + 4
    return {
      x: ox, y: oy,
      vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - 7,
      g: 0.28 + Math.random() * 0.12,
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      t: Math.random() * 8 + 5, cor: cores[(Math.random() * cores.length) | 0],
      forma: Math.random() < 0.3 ? 1 : 0,
    }
  })
  const inicio = performance.now()
  const passo = (t: number) => {
    const dt = t - inicio
    ctx.clearRect(0, 0, w, h)
    for (const p of pecas) {
      p.vx *= 0.985
      p.vy = p.vy * 0.985 + p.g
      p.x += p.vx
      p.y += p.vy
      p.rot += p.vr
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.globalAlpha = Math.max(0, 1 - dt / 2600)
      ctx.fillStyle = p.cor
      if (p.forma) {
        ctx.beginPath()
        ctx.arc(0, 0, p.t / 2.4, 0, Math.PI * 2)
        ctx.fill()
      } else ctx.fillRect(-p.t / 2, -p.t / 4, p.t, p.t / 2)
      ctx.restore()
    }
    if (dt < 2700) requestAnimationFrame(passo)
    else cv.remove()
  }
  requestAnimationFrame(passo)
}

export function comemorar(texto: string) {
  confete()
  const el = document.createElement('div')
  el.className = 'comemoracao'
  el.setAttribute('role', 'status')
  const img = document.createElement('img')
  img.src = '/personagem/mascote-comemorando.webp'
  img.alt = ''
  const balao = document.createElement('div')
  balao.className = 'comemoracao-balao'
  balao.textContent = texto
  el.append(img, balao)
  document.body.appendChild(el)
  setTimeout(() => el.classList.add('saindo'), 2600)
  setTimeout(() => el.remove(), 3200)
}

export function instalarInteracoes() {
  let tiltAtual: HTMLElement | null = null
  const soltar = () => {
    if (tiltAtual) {
      tiltAtual.style.removeProperty('--rx')
      tiltAtual.style.removeProperty('--ry')
      tiltAtual.classList.remove('inclinando')
      tiltAtual = null
    }
  }
  document.addEventListener('pointermove', (e) => {
    const alvo = e.target as HTMLElement | null
    if (!alvo || !alvo.closest) return
    const luz = alvo.closest<HTMLElement>('.cartao, .botao, .item, .heroi')
    if (luz) {
      const r = luz.getBoundingClientRect()
      luz.style.setProperty('--mx', `${e.clientX - r.left}px`)
      luz.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    const t = alvo.closest<HTMLElement>('.tilt')
    if (t !== tiltAtual) soltar()
    if (t && !movimentoReduzido() && e.pointerType === 'mouse') {
      const r = t.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      t.style.setProperty('--rx', `${(-py * 10).toFixed(2)}deg`)
      t.style.setProperty('--ry', `${(px * 12).toFixed(2)}deg`)
      t.classList.add('inclinando')
      tiltAtual = t
    }
  }, { passive: true })
  document.addEventListener('pointerleave', soltar)
  document.addEventListener('pointerdown', (e) => {
    const b = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('.botao')
    if (!b || movimentoReduzido()) return
    const r = b.getBoundingClientRect()
    const s = document.createElement('span')
    s.className = 'onda'
    const tam = Math.max(r.width, r.height) * 2.2
    s.style.width = s.style.height = tam + 'px'
    s.style.left = e.clientX - r.left - tam / 2 + 'px'
    s.style.top = e.clientY - r.top - tam / 2 + 'px'
    b.appendChild(s)
    setTimeout(() => s.remove(), 650)
  })
}
