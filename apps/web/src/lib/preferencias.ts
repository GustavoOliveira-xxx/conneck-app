export type Preferencias = { tema: 'escuro' | 'claro'; fonte: number; contraste: boolean; reduzirMovimento: boolean }

const CHAVE = 'conneck.preferencias'
const PADRAO: Preferencias = { tema: 'escuro', fonte: 100, contraste: false, reduzirMovimento: false }

export function lerPreferencias(): Preferencias {
  try {
    return { ...PADRAO, ...JSON.parse(localStorage.getItem(CHAVE) || '{}') }
  } catch {
    return PADRAO
  }
}

export function aplicarPreferencias(p: Preferencias) {
  const r = document.documentElement
  r.dataset.tema = p.tema
  r.dataset.contraste = p.contraste ? 'alto' : 'normal'
  r.dataset.movimento = p.reduzirMovimento ? 'reduzido' : 'normal'
  r.style.fontSize = p.fonte + '%'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', p.tema === 'claro' ? '#F8FAFC' : '#080808')
}

export function salvarPreferencias(p: Preferencias) {
  localStorage.setItem(CHAVE, JSON.stringify(p))
  aplicarPreferencias(p)
}
