const PREFIXO = 'conneck.rascunho.'

export function lerRascunho(chave: string) {
  return localStorage.getItem(PREFIXO + chave) || ''
}

export function salvarRascunho(chave: string, texto: string) {
  if (texto) localStorage.setItem(PREFIXO + chave, texto)
  else localStorage.removeItem(PREFIXO + chave)
}

export function pendentesDeSincronizar(): string[] {
  const r: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k?.startsWith(PREFIXO)) r.push(k.slice(PREFIXO.length))
  }
  return r
}
