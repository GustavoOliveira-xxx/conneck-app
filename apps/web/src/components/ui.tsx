import { ReactNode, useEffect, useId, useRef, useState } from 'react'
import { ApiError } from '../lib/api'
import { rotulo } from '../lib/formato'

export function Pagina({ titulo, descricao, acao, children }: { titulo: string; descricao?: string; acao?: ReactNode; children: ReactNode }) {
  useEffect(() => {
    document.title = titulo + ' · ConneCK'
  }, [titulo])
  return (
    <>
      <div className="cabecalho">
        <div>
          <h1>{titulo}</h1>
          {descricao && <p>{descricao}</p>}
        </div>
        {acao}
      </div>
      {children}
    </>
  )
}

export function Estado({ carregando, erro, vazio, mensagemVazia, acaoVazia, tentar, children }: {
  carregando?: boolean
  erro?: string | null
  vazio?: boolean
  mensagemVazia?: string
  acaoVazia?: ReactNode
  tentar?: () => void
  children?: ReactNode
}) {
  if (carregando)
    return (
      <div aria-busy="true" aria-label="Carregando">
        <div className="esqueleto" style={{ width: '60%' }} />
        <div className="esqueleto" />
        <div className="esqueleto" style={{ width: '80%' }} />
      </div>
    )
  if (erro)
    return (
      <div className="alerta erro" role="alert">
        <p>{erro}</p>
        {tentar && <button className="botao secundario pequeno" onClick={tentar}>Tentar novamente</button>}
      </div>
    )
  if (vazio)
    return (
      <div className="vazio">
        <Mascote tamanho={64} />
        <p>{mensagemVazia || 'Nada por aqui ainda.'}</p>
        {acaoVazia}
      </div>
    )
  return <>{children}</>
}

export function Mascote({ tamanho = 96, parado }: { tamanho?: number; parado?: boolean }) {
  return <img src="/mascote.svg" alt="" width={tamanho} height={tamanho} className={parado ? 'mascote' : 'mascote animado'} />
}

export function Fala({ children, tamanho = 72 }: { children: ReactNode; tamanho?: number }) {
  return (
    <div className="fala">
      <Mascote tamanho={tamanho} />
      <div className="balao">{children}</div>
    </div>
  )
}

type Opcao = { valor: string; rotulo: string }

export function Campo({ rotulo: r, nome, form, tipo = 'text', opcoes, ajuda, obrigatorio, ...resto }: {
  rotulo: string
  nome: string
  form: Formulario
  tipo?: string
  opcoes?: Opcao[]
  ajuda?: string
  obrigatorio?: boolean
  [k: string]: unknown
}) {
  const id = useId()
  const erro = form.erros[nome]
  const comum = {
    id,
    name: nome,
    'aria-invalid': erro ? true : undefined,
    'aria-describedby': erro ? id + '-e' : undefined,
    required: obrigatorio,
    ...resto,
  }
  if (tipo === 'checkbox')
    return (
      <label className="checkbox">
        <input type="checkbox" checked={!!form.valores[nome]} onChange={(e) => form.definir(nome, e.target.checked)} {...comum} />
        {r}
      </label>
    )
  return (
    <div className="campo">
      <label htmlFor={id}>{r}{obrigatorio && <span aria-hidden="true"> *</span>}</label>
      {tipo === 'select' ? (
        <select value={form.valores[nome] ?? ''} onChange={(e) => form.definir(nome, e.target.value)} {...comum}>
          <option value="">Selecione</option>
          {opcoes?.map((o) => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}
        </select>
      ) : tipo === 'textarea' ? (
        <textarea value={form.valores[nome] ?? ''} onChange={(e) => form.definir(nome, e.target.value)} {...comum} />
      ) : (
        <input type={tipo} value={form.valores[nome] ?? ''} onChange={(e) => form.definir(nome, e.target.value)} {...comum} />
      )}
      {ajuda && <span className="ajuda">{ajuda}</span>}
      {erro && <span className="erro-campo" id={id + '-e'}>{erro}</span>}
    </div>
  )
}

export type Formulario = {
  valores: Record<string, any>
  erros: Record<string, string>
  erroGeral: string | null
  enviando: boolean
  definir: (k: string, v: unknown) => void
  redefinir: (v?: Record<string, any>) => void
  enviar: (acao: (v: Record<string, any>) => Promise<unknown>) => Promise<boolean>
}

export function useFormulario(inicial: Record<string, any> = {}): Formulario {
  const [valores, setValores] = useState<Record<string, any>>(inicial)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  return {
    valores,
    erros,
    erroGeral,
    enviando,
    definir: (k, v) => setValores((a) => ({ ...a, [k]: v })),
    redefinir: (v) => {
      setValores(v ?? inicial)
      setErros({})
      setErroGeral(null)
    },
    enviar: async (acao) => {
      setEnviando(true)
      setErros({})
      setErroGeral(null)
      try {
        await acao(valores)
        return true
      } catch (e) {
        const err = e as ApiError
        setErros(err.campos || {})
        setErroGeral(err.message)
        return false
      } finally {
        setEnviando(false)
      }
    },
  }
}

export function ErroForm({ form }: { form: Formulario }) {
  return form.erroGeral ? <div className="alerta erro" role="alert">{form.erroGeral}</div> : null
}

export function Modal({ titulo, aberto, fechar, children }: { titulo: string; aberto: boolean; fechar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!aberto) return
    const anterior = document.activeElement as HTMLElement | null
    ref.current?.querySelector<HTMLElement>('input, select, textarea, button')?.focus()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && fechar()
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('keydown', esc)
      anterior?.focus()
    }
  }, [aberto, fechar])
  if (!aberto) return null
  return (
    <div className="modal-fundo" onMouseDown={(e) => e.target === e.currentTarget && fechar()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={titulo} ref={ref}>
        <div className="cabecalho" style={{ marginBottom: 12 }}>
          <h2>{titulo}</h2>
          <button className="botao terciario" onClick={fechar} aria-label="Fechar">Fechar</button>
        </div>
        {children}
      </div>
    </div>
  )
}

const CORES: Record<string, string> = {
  APROVADA: 'sucesso', APROVADO: 'sucesso', CORRIGIDA: 'sucesso', PUBLICADA: 'sucesso', VALIDADO: 'sucesso', CONCLUIDO: 'sucesso', DOMINADO: 'sucesso', ATIVA: 'sucesso',
  PENDENTE: 'aviso', EM_ANALISE: 'aviso', ATRASADA: 'aviso', REENVIO_SOLICITADO: 'aviso', PROPOSTO: 'aviso', DEVOLVIDO: 'aviso', SUSPENSA: 'aviso', EM_DESENVOLVIMENTO: 'info',
  REJEITADA: 'erro', REJEITADO: 'erro', ENCERRADA: 'erro', EXPIRADA: 'erro', A_DESENVOLVER: 'erro', DESLIGADA: 'erro',
  ENVIADA: 'info', RASCUNHO: '',
}

export function Selo({ valor, texto }: { valor?: string | null; texto?: string }) {
  return <span className={'selo ' + (CORES[valor || ''] || '')}>{texto ?? rotulo(valor)}</span>
}

export function Abas({ abas, atual, mudar }: { abas: [string, string][]; atual: string; mudar: (v: string) => void }) {
  return (
    <div className="abas" role="tablist">
      {abas.map(([v, r]) => (
        <button key={v} role="tab" aria-selected={atual === v} onClick={() => mudar(v)}>{r}</button>
      ))}
    </div>
  )
}

export function Tabela({ colunas, children }: { colunas: string[]; children: ReactNode }) {
  return (
    <div className="tabela-wrap">
      <table>
        <thead>
          <tr>{colunas.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export function Aviso({ texto, tipo = 'sucesso', fechar }: { texto: string | null; tipo?: string; fechar?: () => void }) {
  if (!texto) return null
  return (
    <div className={'alerta ' + tipo} role="status">
      <div className="linha" style={{ justifyContent: 'space-between' }}>
        <span className="texto-pre">{texto}</span>
        {fechar && <button className="botao terciario pequeno" onClick={fechar}>Ok</button>}
      </div>
    </div>
  )
}

export function opcoesDe(valores: string[]): Opcao[] {
  return valores.map((v) => ({ valor: v, rotulo: rotulo(v) }))
}

export function Copiavel({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false)
  return (
    <div className="linha">
      <code className="pequeno" style={{ wordBreak: 'break-all' }}>{texto}</code>
      <button className="botao secundario pequeno" onClick={() => navigator.clipboard.writeText(texto).then(() => setOk(true))}>
        {ok ? 'Copiado' : 'Copiar'}
      </button>
    </div>
  )
}
