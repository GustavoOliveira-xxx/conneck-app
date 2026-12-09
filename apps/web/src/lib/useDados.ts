import { useCallback, useEffect, useState } from 'react'
import { api, ApiError } from './api'

export function useDados<T>(url: string | null) {
  const [dados, setDados] = useState<T | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(!!url)
  const recarregar = useCallback(() => {
    if (!url) return
    setCarregando(true)
    setErro(null)
    api
      .get<T>(url)
      .then(setDados)
      .catch((e: ApiError) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [url])
  useEffect(() => {
    recarregar()
  }, [recarregar])
  return { dados, erro, carregando, recarregar, setDados }
}
