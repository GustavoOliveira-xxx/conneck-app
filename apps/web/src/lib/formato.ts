const dataHora = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
const soData = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'UTC' })

export function fmtDataHora(v?: string | null) {
  return v ? dataHora.format(new Date(v)) : '-'
}

export function fmtData(v?: string | null) {
  if (!v) return '-'
  return soData.format(new Date(v.length === 10 ? v + 'T00:00:00Z' : v))
}

export function paraInputDataHora(v?: string | null) {
  if (!v) return ''
  const d = new Date(v)
  const off = d.getTimezoneOffset()
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16)
}

export function deInputDataHora(v: string) {
  return v ? new Date(v).toISOString() : null
}

export function hojeIso(dias = 0) {
  const d = new Date()
  d.setDate(d.getDate() + dias)
  const off = d.getTimezoneOffset()
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
}

export function bytes(n: number) {
  if (n < 1024) return n + ' B'
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB'
  return (n / 1048576).toFixed(1) + ' MB'
}

export const ROTULOS: Record<string, string> = {
  ADMIN_CK: 'Administração CK', GESTOR: 'Gestão escolar', SECRETARIA: 'Secretaria', PROFESSOR: 'Professor(a)', ALUNO: 'Aluno(a)',
  FUNDAMENTAL_I: 'Fundamental I', FUNDAMENTAL_II: 'Fundamental II', MEDIO: 'Ensino Médio',
  PENDENTE: 'Pendente', APROVADA: 'Aprovada', REJEITADA: 'Rejeitada', SUSPENSA: 'Suspensa', ENCERRADA: 'Encerrada',
  RASCUNHO: 'Não entregue', ENVIADA: 'Enviada', ATRASADA: 'Enviada com atraso', CORRIGIDA: 'Corrigida', REENVIO_SOLICITADO: 'Reenvio solicitado',
  ATIVIDADE: 'Atividade', TRABALHO: 'Trabalho', AVALIACAO: 'Avaliação',
  GERAL: 'Geral', FERIADO: 'Feriado', SUSPENSAO: 'Suspensão de aulas', HORARIO: 'Alteração de horário', EVENTO: 'Evento', REUNIAO: 'Reunião',
  ADMINISTRATIVO: 'Administrativo', DISCIPLINA: 'Aviso de disciplina', AULA: 'Aula', PROVA: 'Prova', RECESSO: 'Recesso',
  EM_ANALISE: 'Em análise', APROVADO: 'Aprovado', DEVOLVIDO: 'Devolvido', SUBSTITUIDO: 'Substituído',
  ETEC: 'Ensino técnico', INSTITUTO_FEDERAL: 'Instituto Federal', ENEM: 'ENEM', VESTIBULAR: 'Vestibular', BOLSA: 'Bolsa de estudo', OUTRO: 'Outro',
  PROPOSTO: 'Proposto', VALIDADO: 'Validado', REJEITADO: 'Rejeitado',
  ESTAGIO: 'Estágio', APRENDIZ: 'Aprendizagem profissional', CURSO: 'Curso',
  PRESENCIAL: 'Presencial', REMOTO: 'Remoto', HIBRIDO: 'Híbrido',
  PUBLICADA: 'Publicada', EXPIRADA: 'Expirada',
  VIDEO: 'Vídeo', TEXTO: 'Texto', EXERCICIO: 'Exercícios',
  CONCLUIDO: 'Concluído', PULADO: 'Pulado',
  REVISAO: 'Revisão', TRABALHADO_NA_ESCOLA: 'Trabalhado na escola', PRIORIDADE_ALTA: 'Prioridade alta', CONTEUDO_EXIGIDO: 'Conteúdo exigido',
  DOMINADO: 'Dominado', EM_DESENVOLVIMENTO: 'Em desenvolvimento', A_DESENVOLVER: 'A desenvolver', NAO_AVALIADO: 'Não avaliado',
  ATIVA: 'Ativa', TRANSFERIDA: 'Transferida', DESLIGADA: 'Desligada',
}

export const rotulo = (v?: string | null) => (v ? ROTULOS[v] || v : '-')

export const NIVEIS = ['Não sei ainda', 'Conheço pouco', 'Sei razoavelmente', 'Domino']
export const DIAS = ['', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo']
