import { CSSProperties, ReactNode } from 'react'
import { Icone } from './icones'

export type Arte = { arte: string; t1: string; t2: string; frase: string; icone: string; corte: number }

export const ARTES: Record<string, Arte> = {
  'boas-vindas': { arte: 'boas-vindas', t1: 'Bem-vindo ao', t2: 'ConneCK', frase: 'Conectando conhecimento e futuro.', icone: 'faisca', corte: 0.36 },
  'vida-escolar': { arte: 'vida-escolar', t1: 'Vida', t2: 'Escolar', frase: 'Disciplinas, materiais e sua rotina em um só lugar.', icone: 'livro', corte: 0.36 },
  atividades: { arte: 'atividades', t1: 'Atividades', t2: 'Escolares', frase: 'Acompanhe tarefas, prazos e entregas com clareza.', icone: 'prancheta', corte: 0.5 },
  planejamento: { arte: 'planejamento', t1: 'Planejamento de', t2: 'Estudos', frase: 'Organize sua rotina e evolua no seu ritmo.', icone: 'plano', corte: 0.45 },
  'futuro-academico': { arte: 'futuro-academico', t1: 'Futuro', t2: 'Acadêmico', frase: 'Explore universidades, cursos e novas possibilidades.', icone: 'capelo', corte: 0.34 },
  vestibulares: { arte: 'vestibulares', t1: 'Vestibulares e', t2: 'ENEM', frase: 'Prepare-se com foco e conquiste sua aprovação.', icone: 'alvo', corte: 0.36 },
  'futuro-profissional': { arte: 'futuro-profissional', t1: 'Futuro', t2: 'Profissional', frase: 'Descubra estágios, carreiras e novas oportunidades.', icone: 'maleta', corte: 0.35 },
  trajetoria: { arte: 'trajetoria', t1: 'Minha', t2: 'Trajetória', frase: 'Acompanhe seu progresso e celebre cada conquista.', icone: 'estrela', corte: 0.34 },
  comunicados: { arte: 'comunicados', t1: 'Comunicados', t2: 'Escolares', frase: 'Fique por dentro dos avisos e novidades da escola.', icone: 'megafone', corte: 0.46 },
  calendario: { arte: 'calendario', t1: 'Calendário e', t2: 'Organização', frase: 'Acompanhe datas, provas e compromissos sem perder prazos.', icone: 'calendario', corte: 0.36 },
  conhecimento: { arte: 'conhecimento', t1: 'Descobrindo', t2: 'Conhecimento', frase: 'Explore novos temas, conexões e recomendações para você.', icone: 'atomo', corte: 0.36 },
  professores: { arte: 'professores', t1: 'Ambiente dos', t2: 'Professores', frase: 'Gerencie turmas, conteúdos e acompanhe cada estudante.', icone: 'documento', corte: 0.36 },
  institucional: { arte: 'institucional', t1: 'Ambiente', t2: 'Institucional', frase: 'Gestão organizada para secretaria, coordenação e escola.', icone: 'predio', corte: 0.36 },
}

export const ROTAS: Record<string, string> = {
  '/painel': 'boas-vindas',
  '/calendario': 'calendario',
  '/notificacoes': 'comunicados',
  '/comunicados': 'comunicados',
  '/duvidas': 'conhecimento',
  '/disciplinas': 'vida-escolar',
  '/atividades': 'atividades',
  '/historico': 'trajetoria',
  '/ptds': 'professores',
  '/progresso-curricular': 'trajetoria',
  '/objetivos': 'futuro-academico',
  '/plano-de-estudos': 'planejamento',
  '/oportunidades-academicas': 'vestibulares',
  '/oportunidades': 'futuro-profissional',
  '/relatorios': 'institucional',
  '/usuarios': 'institucional',
  '/turmas': 'institucional',
  '/estrutura': 'institucional',
  '/auditoria': 'institucional',
  '/admin/instituicoes': 'institucional',
  '/admin/conhecimento': 'conhecimento',
  '/admin/oportunidades': 'futuro-profissional',
}

const FAISCAS = Array.from({ length: 16 }, (_, i) => ({
  '--x': ((i * 37 + 11) % 100) + '%',
  '--d': ((i * 0.73) % 6).toFixed(2) + 's',
  '--v': (4 + ((i * 1.3) % 4)).toFixed(2) + 's',
  '--s': (2 + (i % 4)) + 'px',
})) as CSSProperties[]

export function Faiscas() {
  return (
    <div className="faiscas" aria-hidden="true">
      {FAISCAS.map((s, i) => <span key={i} style={s} />)}
    </div>
  )
}

export function TituloAnimado({ texto, como = 'h1' }: { texto: string; como?: 'h1' | 'h2' }) {
  const palavras = texto.split(' ')
  const destaque = palavras.length > 1 ? palavras.pop() : null
  const Tag = como
  return (
    <Tag className="titulo-animado" aria-label={texto}>
      {palavras.map((p, i) => <span key={i} aria-hidden="true" className="palavra" style={{ '--i': i } as CSSProperties}>{p} </span>)}
      {destaque && <span aria-hidden="true" className="palavra destaque" style={{ '--i': palavras.length } as CSSProperties}>{destaque}</span>}
    </Tag>
  )
}

export function Heroi({ arte, titulo, descricao, acao }: { arte: Arte; titulo: string; descricao?: string; acao?: ReactNode }) {
  return (
    <section className="heroi" style={{ '--corte': arte.corte } as CSSProperties}>
      <div className="heroi-fundo" aria-hidden="true" />
      <div className="heroi-arte" aria-hidden="true">
        <img src={`/arte/${arte.arte}.webp`} alt="" decoding="async" />
      </div>
      <div className="heroi-varredura" aria-hidden="true" />
      <Faiscas />
      <div className="heroi-texto">
        <span className="heroi-rotulo"><Icone nome={arte.icone} tamanho={15} /> {arte.t1} {arte.t2}</span>
        <TituloAnimado texto={titulo} />
        <p>{descricao || arte.frase}</p>
        {acao && <div className="heroi-acao">{acao}</div>}
      </div>
      <div className="heroi-borda" aria-hidden="true" />
    </section>
  )
}
