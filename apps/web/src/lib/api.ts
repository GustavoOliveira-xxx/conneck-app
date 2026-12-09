export class ApiError extends Error {
  status: number
  campos: Record<string, string>
  constructor(status: number, mensagem: string, campos: Record<string, string> = {}) {
    super(mensagem)
    this.status = status
    this.campos = campos
  }
}

type Corpo = Record<string, unknown> | unknown[] | FormData | undefined

async function requisicao<T>(metodo: string, url: string, corpo?: Corpo): Promise<T> {
  const init: RequestInit = { method: metodo, credentials: 'same-origin', headers: { Accept: 'application/json' } }
  if (corpo instanceof FormData) init.body = corpo
  else if (corpo !== undefined) {
    init.body = JSON.stringify(corpo)
    init.headers = { ...init.headers, 'Content-Type': 'application/json' }
  }
  let res: Response
  try {
    res = await fetch('/api' + url, init)
  } catch {
    throw new ApiError(0, 'Sem conexão com o servidor. Verifique sua internet.')
  }
  if (res.status === 401 && !url.startsWith('/auth/')) {
    window.dispatchEvent(new CustomEvent('conneck:sessao-expirada'))
  }
  if (!res.ok) {
    let dados: { mensagem?: string; campos?: Record<string, string> } = {}
    try {
      dados = await res.json()
    } catch {
      dados = {}
    }
    throw new ApiError(res.status, dados.mensagem || 'Não foi possível concluir a operação.', dados.campos || {})
  }
  if (res.status === 204) return undefined as T
  const texto = await res.text()
  return (texto ? JSON.parse(texto) : undefined) as T
}

export const api = {
  get: <T,>(url: string) => requisicao<T>('GET', url),
  post: <T,>(url: string, corpo?: Corpo) => requisicao<T>('POST', url, corpo ?? {}),
  put: <T,>(url: string, corpo?: Corpo) => requisicao<T>('PUT', url, corpo ?? {}),
  del: <T,>(url: string) => requisicao<T>('DELETE', url),
}

export function qs(params: Record<string, string | number | boolean | undefined | null>) {
  const p = new URLSearchParams()
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') p.set(k, String(v))
  })
  const s = p.toString()
  return s ? '?' + s : ''
}

export type Linha = Record<string, any>
