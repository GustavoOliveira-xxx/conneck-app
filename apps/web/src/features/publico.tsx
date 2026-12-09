import QRCode from 'qrcode'
import { ReactNode, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { api, ApiError } from '../lib/api'
import { useSessao, Usuario } from '../lib/sessao'
import { Campo, ErroForm, Mascote, useFormulario } from '../components/ui'

function Central({ titulo, children }: { titulo: string; children: ReactNode }) {
  useEffect(() => {
    document.title = titulo + ' · ConneCK'
  }, [titulo])
  return (
    <main className="centro">
      <div className="cartao cartao-central">
        <div className="logo-par">
          <img src="/logo.png" alt="ConneCK" className="logo" />
          <Mascote tamanho={88} />
        </div>
        <h1 style={{ textAlign: 'center' }}>{titulo}</h1>
        {children}
      </div>
    </main>
  )
}

type Resposta = { etapa: 'OK' | 'MFA' | 'CONFIGURAR_MFA'; usuario?: Usuario; segredo?: string; uri?: string }

export function Entrar() {
  const { usuario, definir } = useSessao()
  const navegar = useNavigate()
  const form = useFormulario({ login: '', senha: '' })
  const codigo = useFormulario({ codigo: '' })
  const [etapa, setEtapa] = useState<Resposta | null>(null)
  const [mostrar, setMostrar] = useState(false)
  const [qr, setQr] = useState('')
  useEffect(() => {
    if (etapa?.uri) QRCode.toDataURL(etapa.uri, { margin: 1, width: 200 }).then(setQr)
  }, [etapa])
  if (usuario) return <Navigate to="/" replace />
  const concluir = (r: Resposta) => {
    if (r.etapa === 'OK' && r.usuario) {
      definir(r.usuario)
      navegar('/')
    } else setEtapa(r)
  }
  if (etapa)
    return (
      <Central titulo={etapa.etapa === 'MFA' ? 'Verificação em duas etapas' : 'Configure a verificação em duas etapas'}>
        <form
          className="pilha"
          onSubmit={(e) => {
            e.preventDefault()
            codigo.enviar(async (v) => concluir(await api.post<Resposta>(etapa.etapa === 'MFA' ? '/auth/mfa' : '/auth/mfa/configurar', v)))
          }}
        >
          {etapa.etapa === 'CONFIGURAR_MFA' && (
            <>
              <p className="mudo">Seu perfil exige verificação em duas etapas. Escaneie o código com um aplicativo autenticador gratuito e informe o código gerado.</p>
              {qr && <div className="qr"><img src={qr} alt="QR code para o aplicativo autenticador" width={200} height={200} /></div>}
              <p className="pequeno mudo">Ou digite a chave: <code>{etapa.segredo}</code></p>
            </>
          )}
          {etapa.etapa === 'MFA' && <p className="mudo">Informe o código de 6 dígitos do seu aplicativo autenticador.</p>}
          <ErroForm form={codigo} />
          <Campo rotulo="Código" nome="codigo" form={codigo} inputMode="numeric" autoComplete="one-time-code" maxLength={6} obrigatorio />
          <button className="botao" disabled={codigo.enviando}>{codigo.enviando ? 'Verificando...' : 'Confirmar'}</button>
          <button type="button" className="botao terciario" onClick={() => setEtapa(null)}>Voltar</button>
        </form>
      </Central>
    )
  return (
    <Central titulo="Entrar">
      <form
        className="pilha"
        onSubmit={(e) => {
          e.preventDefault()
          form.enviar(async (v) => concluir(await api.post<Resposta>('/auth/entrar', v)))
        }}
      >
        <ErroForm form={form} />
        <Campo rotulo="E-mail ou identificador institucional" nome="login" form={form} autoComplete="username" obrigatorio />
        <Campo rotulo="Senha" nome="senha" form={form} tipo={mostrar ? 'text' : 'password'} autoComplete="current-password" obrigatorio />
        <label className="checkbox pequeno"><input type="checkbox" checked={mostrar} onChange={(e) => setMostrar(e.target.checked)} /> Mostrar senha</label>
        <button className="botao" disabled={form.enviando}>{form.enviando ? 'Entrando...' : 'Entrar'}</button>
        <Link to="/recuperar-senha" className="pequeno">Esqueci minha senha</Link>
        <p className="pequeno mudo">Sua escola ainda não usa o ConneCK? <Link to="/solicitar-ingresso">Solicite o ingresso</Link></p>
      </form>
    </Central>
  )
}

export function RecuperarSenha() {
  const form = useFormulario({ email: '' })
  const [enviado, setEnviado] = useState(false)
  return (
    <Central titulo="Recuperar senha">
      {enviado ? (
        <div className="pilha">
          <p>Se o e-mail estiver cadastrado, você receberá um link para criar uma nova senha. O link vale por 1 hora.</p>
          <p className="pequeno mudo">Sem acesso ao e-mail? Procure a secretaria da sua escola para gerar um novo link de acesso.</p>
          <Link to="/entrar">Voltar para entrar</Link>
        </div>
      ) : (
        <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post('/auth/recuperar', v); setEnviado(true) }) }}>
          <ErroForm form={form} />
          <Campo rotulo="E-mail" nome="email" form={form} tipo="email" autoComplete="email" obrigatorio />
          <button className="botao" disabled={form.enviando}>Enviar link</button>
          <Link to="/entrar" className="pequeno">Voltar</Link>
        </form>
      )}
    </Central>
  )
}

function DefinirSenha({ tipo, titulo }: { tipo: 'ativacao' | 'redefinicao'; titulo: string }) {
  const { token = '' } = useParams()
  const [info, setInfo] = useState<{ nome: string } | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [ok, setOk] = useState(false)
  const form = useFormulario({ senha: '', confirmacao: '' })
  useEffect(() => {
    api.get<{ nome: string }>(`/auth/token/${tipo}/${encodeURIComponent(token)}`).then(setInfo).catch((e: ApiError) => setErro(e.message))
  }, [token, tipo])
  return (
    <Central titulo={titulo}>
      {erro && <div className="alerta erro">{erro} <Link to="/recuperar-senha">Solicitar novo link</Link></div>}
      {ok && <div className="pilha"><div className="alerta sucesso">Senha definida com sucesso.</div><Link className="botao" to="/entrar">Entrar</Link></div>}
      {info && !ok && (
        <form
          className="pilha"
          onSubmit={(e) => {
            e.preventDefault()
            form.enviar(async (v) => {
              if (v.senha !== v.confirmacao) throw new ApiError(422, 'As senhas não conferem.', { confirmacao: 'As senhas não conferem.' })
              await api.post(tipo === 'ativacao' ? '/auth/ativar' : '/auth/redefinir', { token, senha: v.senha })
              setOk(true)
            })
          }}
        >
          <p>Olá, {info.nome}.</p>
          <ErroForm form={form} />
          <Campo rotulo="Nova senha" nome="senha" form={form} tipo="password" autoComplete="new-password" ajuda="Mínimo de 10 caracteres, com letras e números." obrigatorio />
          <Campo rotulo="Confirme a senha" nome="confirmacao" form={form} tipo="password" autoComplete="new-password" obrigatorio />
          <button className="botao" disabled={form.enviando}>Salvar senha</button>
        </form>
      )}
    </Central>
  )
}

export const Ativar = () => <DefinirSenha tipo="ativacao" titulo="Ativar conta" />
export const RedefinirSenha = () => <DefinirSenha tipo="redefinicao" titulo="Nova senha" />

export function SolicitarIngresso() {
  const form = useFormulario({ aceiteTermos: false })
  const [ok, setOk] = useState(false)
  useEffect(() => {
    document.title = 'Solicitar ingresso · ConneCK'
  }, [])
  return (
    <main className="centro">
      <div className="cartao" style={{ width: 'min(760px, 100%)' }}>
        <img src="/logo.png" alt="ConneCK" style={{ width: 72, height: 72, borderRadius: 16 }} />
        <h1>Solicitar ingresso da instituição</h1>
        {ok ? (
          <div className="pilha">
            <div className="alerta sucesso">Solicitação enviada. A equipe CK fará a análise e o representante receberá a resposta por e-mail.</div>
            <Link to="/entrar">Voltar</Link>
          </div>
        ) : (
          <form className="pilha" onSubmit={(e) => { e.preventDefault(); form.enviar(async (v) => { await api.post('/publico/instituicoes', v); setOk(true) }) }}>
            <p className="mudo">O ambiente da escola só é liberado após a análise e aprovação da Conscious Knowledge.</p>
            <ErroForm form={form} />
            <h2>Instituição</h2>
            <div className="grade-2">
              <Campo rotulo="Nome da instituição" nome="nome" form={form} obrigatorio />
              <Campo rotulo="CNPJ" nome="cnpj" form={form} placeholder="00.000.000/0000-00" obrigatorio />
              <Campo rotulo="E-mail institucional" nome="email" form={form} tipo="email" obrigatorio />
              <Campo rotulo="Telefone" nome="telefone" form={form} tipo="tel" />
              <Campo rotulo="Cidade" nome="cidade" form={form} obrigatorio />
              <Campo rotulo="UF" nome="uf" form={form} maxLength={2} obrigatorio />
            </div>
            <h2>Representante</h2>
            <div className="grade-3">
              <Campo rotulo="Nome" nome="representanteNome" form={form} obrigatorio />
              <Campo rotulo="E-mail" nome="representanteEmail" form={form} tipo="email" obrigatorio />
              <Campo rotulo="Cargo" nome="representanteCargo" form={form} obrigatorio />
            </div>
            <Campo rotulo="Documentação e informações complementares" nome="documentoDescricao" form={form} tipo="textarea"
              ajuda="Descreva o ato de autorização de funcionamento, o vínculo do representante e outras informações úteis à análise." />
            <Campo rotulo="Declaro que represento a instituição e aceito os termos de uso e a política de privacidade, inclusive o tratamento de dados de menores com consentimento dos responsáveis (LGPD art. 14)." nome="aceiteTermos" form={form} tipo="checkbox" />
            <div className="linha">
              <button className="botao" disabled={form.enviando}>Enviar solicitação</button>
              <Link to="/entrar">Cancelar</Link>
            </div>
          </form>
        )}
      </div>
    </main>
  )
}
