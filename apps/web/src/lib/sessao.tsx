import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react'
import { api } from './api'

export type Papel = 'ADMIN_CK' | 'GESTOR' | 'SECRETARIA' | 'PROFESSOR' | 'ALUNO'
export type Usuario = { id: string; nome: string; email: string; papel: Papel; etapa: string | null; escola_id: string | null; escola_nome: string | null }

type Ctx = { usuario: Usuario | null; carregando: boolean; definir: (u: Usuario | null) => void; sair: () => Promise<void>; recarregar: () => void }

const SessaoCtx = createContext<Ctx>(null as unknown as Ctx)

export function SessaoProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [carregando, setCarregando] = useState(true)
  const recarregar = useCallback(() => {
    api
      .get<Usuario>('/auth/eu')
      .then(setUsuario)
      .catch(() => setUsuario(null))
      .finally(() => setCarregando(false))
  }, [])
  useEffect(() => {
    recarregar()
    const expirar = () => setUsuario(null)
    window.addEventListener('conneck:sessao-expirada', expirar)
    return () => window.removeEventListener('conneck:sessao-expirada', expirar)
  }, [recarregar])
  // Marca no aparelho que há sessão aberta: a página de apresentação (public/inicio/sessao.js)
  // só consulta o servidor, e leva direto ao painel, quando a marca existe.
  useEffect(() => {
    if (carregando) return
    try {
      if (usuario) localStorage.setItem('conneck.sessao', '1')
      else localStorage.removeItem('conneck.sessao')
    } catch {
      /* sem armazenamento local */
    }
  }, [usuario, carregando])
  const sair = async () => {
    await api.post('/auth/sair').catch(() => undefined)
    setUsuario(null)
  }
  return <SessaoCtx.Provider value={{ usuario, carregando, definir: setUsuario, sair, recarregar }}>{children}</SessaoCtx.Provider>
}

export const useSessao = () => useContext(SessaoCtx)

export function eh(u: Usuario | null, ...papeis: Papel[]) {
  return !!u && papeis.includes(u.papel)
}
