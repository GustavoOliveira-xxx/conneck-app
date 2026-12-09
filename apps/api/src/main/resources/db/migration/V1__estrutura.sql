create extension if not exists pgcrypto;

create function app_escola() returns uuid language sql stable as
$$ select nullif(current_setting('app.escola_id', true), '')::uuid $$;

create function app_bypass() returns boolean language sql stable as
$$ select coalesce(current_setting('app.bypass', true), '') = 'on' $$;

create table escola (
  id uuid primary key default gen_random_uuid(),
  nome varchar(200) not null,
  cnpj varchar(18) not null unique,
  email varchar(200) not null,
  telefone varchar(30),
  cidade varchar(120) not null,
  uf char(2) not null,
  representante_nome varchar(200) not null,
  representante_email varchar(200) not null,
  representante_cargo varchar(120) not null,
  documento_descricao text,
  status varchar(20) not null default 'PENDENTE' check (status in ('PENDENTE','APROVADA','REJEITADA','SUSPENSA','ENCERRADA')),
  motivo text,
  limite_usuarios integer not null default 500,
  limite_armazenamento_mb integer not null default 1024,
  criado_em timestamptz not null default now(),
  analisado_em timestamptz
);

create table usuario (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid references escola(id) on delete restrict,
  nome varchar(200) not null,
  email varchar(200) not null unique,
  identificador varchar(60),
  senha_hash varchar(100),
  papel varchar(20) not null check (papel in ('ADMIN_CK','GESTOR','SECRETARIA','PROFESSOR','ALUNO')),
  etapa varchar(20) check (etapa in ('FUNDAMENTAL_I','FUNDAMENTAL_II','MEDIO')),
  ativo boolean not null default false,
  totp_secret varchar(64),
  mfa_ativo boolean not null default false,
  ultimo_acesso timestamptz,
  criado_em timestamptz not null default now(),
  unique (escola_id, identificador)
);
create index on usuario (escola_id);

create table token_uso_unico (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuario(id) on delete cascade,
  tipo varchar(20) not null check (tipo in ('ATIVACAO','REDEFINICAO')),
  token_hash varchar(64) not null unique,
  expira_em timestamptz not null,
  usado_em timestamptz
);

create table periodo_letivo (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  nome varchar(120) not null,
  inicio date not null,
  fim date not null,
  check (fim >= inicio)
);
create index on periodo_letivo (escola_id);

create table curso (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  nome varchar(160) not null,
  etapa varchar(20) not null check (etapa in ('FUNDAMENTAL_I','FUNDAMENTAL_II','MEDIO'))
);
create index on curso (escola_id);

create table turma (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  curso_id uuid not null references curso(id) on delete restrict,
  periodo_id uuid not null references periodo_letivo(id) on delete restrict,
  nome varchar(120) not null,
  serie varchar(60) not null,
  ano_letivo integer not null,
  ativa boolean not null default true
);
create index on turma (escola_id);

create table disciplina (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  nome varchar(160) not null,
  area varchar(120)
);
create index on disciplina (escola_id);

create table turma_disciplina (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  turma_id uuid not null references turma(id) on delete restrict,
  disciplina_id uuid not null references disciplina(id) on delete restrict,
  professor_id uuid references usuario(id) on delete restrict,
  unique (turma_id, disciplina_id)
);
create index on turma_disciplina (escola_id);
create index on turma_disciplina (professor_id);

create table matricula (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  aluno_id uuid not null references usuario(id) on delete restrict,
  turma_id uuid not null references turma(id) on delete restrict,
  status varchar(20) not null default 'ATIVA' check (status in ('ATIVA','TRANSFERIDA','DESLIGADA','CONCLUIDA')),
  inicio date not null default current_date,
  fim date,
  motivo text
);
create index on matricula (escola_id);
create index on matricula (aluno_id);
create unique index matricula_ativa_unica on matricula (aluno_id) where status = 'ATIVA';

create table atividade (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  turma_disciplina_id uuid not null references turma_disciplina(id) on delete restrict,
  professor_id uuid not null references usuario(id) on delete restrict,
  titulo varchar(200) not null,
  descricao text,
  tipo varchar(20) not null default 'ATIVIDADE' check (tipo in ('ATIVIDADE','TRABALHO','AVALIACAO')),
  prazo timestamptz,
  aceita_atraso boolean not null default false,
  nota_maxima numeric(5,2) not null default 10,
  publicada_em timestamptz not null default now()
);
create index on atividade (escola_id);
create index on atividade (turma_disciplina_id);

create table entrega (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  atividade_id uuid not null references atividade(id) on delete restrict,
  aluno_id uuid not null references usuario(id) on delete restrict,
  texto text,
  enviada_em timestamptz,
  status varchar(20) not null check (status in ('RASCUNHO','ENVIADA','ATRASADA','CORRIGIDA','REENVIO_SOLICITADO')),
  nota numeric(5,2),
  devolutiva text,
  corrigida_em timestamptz,
  tentativas integer not null default 1,
  unique (atividade_id, aluno_id)
);
create index on entrega (escola_id);
create index on entrega (aluno_id);

create table material (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  turma_disciplina_id uuid not null references turma_disciplina(id) on delete restrict,
  autor_id uuid not null references usuario(id) on delete restrict,
  titulo varchar(200) not null,
  descricao text,
  link varchar(500),
  criado_em timestamptz not null default now()
);
create index on material (escola_id);

create table anexo (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  dono_tipo varchar(20) not null check (dono_tipo in ('ATIVIDADE','ENTREGA','MATERIAL')),
  dono_id uuid not null,
  nome varchar(255) not null,
  tipo_mime varchar(120) not null,
  tamanho bigint not null,
  conteudo bytea not null,
  enviado_por uuid not null references usuario(id) on delete restrict,
  criado_em timestamptz not null default now()
);
create index on anexo (escola_id);
create index on anexo (dono_tipo, dono_id);

create table comunicado (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  autor_id uuid not null references usuario(id) on delete restrict,
  titulo varchar(200) not null,
  corpo text not null,
  categoria varchar(30) not null check (categoria in ('GERAL','FERIADO','SUSPENSAO','HORARIO','EVENTO','REUNIAO','ADMINISTRATIVO','DISCIPLINA')),
  turma_id uuid references turma(id) on delete restrict,
  turma_disciplina_id uuid references turma_disciplina(id) on delete restrict,
  exige_ciencia boolean not null default false,
  publicado_em timestamptz not null default now()
);
create index on comunicado (escola_id);

create table comunicado_leitura (
  comunicado_id uuid not null references comunicado(id) on delete cascade,
  usuario_id uuid not null references usuario(id) on delete cascade,
  escola_id uuid not null references escola(id) on delete restrict,
  lido_em timestamptz not null default now(),
  ciente_em timestamptz,
  primary key (comunicado_id, usuario_id)
);

create table evento_calendario (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  turma_id uuid references turma(id) on delete restrict,
  titulo varchar(200) not null,
  descricao text,
  tipo varchar(20) not null check (tipo in ('AULA','PROVA','FERIADO','RECESSO','EVENTO','REUNIAO')),
  inicio timestamptz not null,
  fim timestamptz
);
create index on evento_calendario (escola_id);

create table duvida (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  turma_disciplina_id uuid not null references turma_disciplina(id) on delete restrict,
  aluno_id uuid not null references usuario(id) on delete restrict,
  pergunta text not null,
  resposta text,
  respondida_por uuid references usuario(id) on delete restrict,
  criada_em timestamptz not null default now(),
  respondida_em timestamptz
);
create index on duvida (escola_id);

create table topico (
  id uuid primary key default gen_random_uuid(),
  codigo varchar(40) unique,
  nome varchar(200) not null,
  area varchar(120) not null,
  etapa varchar(20) not null check (etapa in ('FUNDAMENTAL_I','FUNDAMENTAL_II','MEDIO')),
  descricao text
);

create table conteudo_aula (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  turma_disciplina_id uuid not null references turma_disciplina(id) on delete restrict,
  data date not null,
  descricao text not null,
  topico_id uuid references topico(id) on delete restrict,
  registrado_por uuid not null references usuario(id) on delete restrict
);
create index on conteudo_aula (escola_id);
create index on conteudo_aula (turma_disciplina_id);

create table ptd (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid not null references escola(id) on delete restrict,
  turma_disciplina_id uuid not null references turma_disciplina(id) on delete restrict,
  versao integer not null,
  titulo varchar(200) not null,
  conteudo text not null,
  status varchar(20) not null default 'RASCUNHO' check (status in ('RASCUNHO','EM_ANALISE','APROVADO','DEVOLVIDO','SUBSTITUIDO')),
  autor_id uuid not null references usuario(id) on delete restrict,
  criado_em timestamptz not null default now(),
  analisado_por uuid references usuario(id) on delete restrict,
  analisado_em timestamptz,
  parecer text,
  unique (turma_disciplina_id, versao)
);
create index on ptd (escola_id);

create table ptd_topico (
  ptd_id uuid not null references ptd(id) on delete cascade,
  topico_id uuid not null references topico(id) on delete restrict,
  escola_id uuid not null references escola(id) on delete restrict,
  primary key (ptd_id, topico_id)
);

create table processo_seletivo (
  id uuid primary key default gen_random_uuid(),
  nome varchar(200) not null,
  tipo varchar(20) not null check (tipo in ('ETEC','INSTITUTO_FEDERAL','ENEM','VESTIBULAR','BOLSA','OUTRO')),
  etapa_alvo varchar(20) not null check (etapa_alvo in ('FUNDAMENTAL_I','FUNDAMENTAL_II','MEDIO')),
  descricao text not null,
  requisitos text,
  etapas text,
  inscricao_inicio date,
  inscricao_fim date,
  prova_data date,
  site_oficial varchar(500) not null,
  ativo boolean not null default true,
  atualizado_em timestamptz not null default now()
);

create table processo_topico (
  processo_id uuid not null references processo_seletivo(id) on delete cascade,
  topico_id uuid not null references topico(id) on delete restrict,
  peso integer not null default 1 check (peso between 1 and 5),
  status varchar(20) not null default 'PROPOSTO' check (status in ('PROPOSTO','VALIDADO','REJEITADO')),
  proposto_por uuid references usuario(id) on delete set null,
  validado_por uuid references usuario(id) on delete set null,
  primary key (processo_id, topico_id)
);

create table recurso_educacional (
  id uuid primary key default gen_random_uuid(),
  topico_id uuid not null references topico(id) on delete restrict,
  titulo varchar(200) not null,
  url varchar(500) not null,
  tipo varchar(20) not null check (tipo in ('VIDEO','TEXTO','EXERCICIO','CURSO')),
  fonte varchar(160) not null,
  validado boolean not null default false
);

create table objetivo (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuario(id) on delete cascade,
  processo_id uuid not null references processo_seletivo(id) on delete restrict,
  criado_em timestamptz not null default now(),
  unique (usuario_id, processo_id)
);

create table progresso_topico (
  usuario_id uuid not null references usuario(id) on delete cascade,
  topico_id uuid not null references topico(id) on delete restrict,
  nivel integer not null check (nivel between 0 and 3),
  fonte varchar(20) not null check (fonte in ('DECLARADO','DIAGNOSTICO','ESTUDO')),
  revisar_em date,
  atualizado_em timestamptz not null default now(),
  primary key (usuario_id, topico_id)
);

create table disponibilidade (
  usuario_id uuid not null references usuario(id) on delete cascade,
  dia_semana integer not null check (dia_semana between 1 and 7),
  minutos integer not null check (minutos between 0 and 600),
  primary key (usuario_id, dia_semana)
);

create table plano_item (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuario(id) on delete cascade,
  topico_id uuid not null references topico(id) on delete restrict,
  processo_id uuid references processo_seletivo(id) on delete set null,
  data date not null,
  minutos integer not null,
  motivo varchar(40) not null,
  status varchar(20) not null default 'PENDENTE' check (status in ('PENDENTE','CONCLUIDO','PULADO'))
);
create index on plano_item (usuario_id, data);

create table compromisso_pessoal (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuario(id) on delete cascade,
  titulo varchar(200) not null,
  inicio timestamptz not null,
  fim timestamptz,
  concluido boolean not null default false
);
create index on compromisso_pessoal (usuario_id);

create table oportunidade (
  id uuid primary key default gen_random_uuid(),
  escola_id uuid references escola(id) on delete restrict,
  titulo varchar(200) not null,
  organizacao varchar(200) not null,
  tipo varchar(20) not null check (tipo in ('ESTAGIO','APRENDIZ','CURSO','EVENTO','OUTRO')),
  descricao text not null,
  requisitos text,
  local varchar(200),
  modalidade varchar(20) not null check (modalidade in ('PRESENCIAL','REMOTO','HIBRIDO')),
  etapa_minima varchar(20) check (etapa_minima in ('FUNDAMENTAL_I','FUNDAMENTAL_II','MEDIO')),
  inscricao_ate date not null,
  link_oficial varchar(500) not null,
  status varchar(20) not null default 'EM_ANALISE' check (status in ('EM_ANALISE','PUBLICADA','REJEITADA','EXPIRADA','ENCERRADA')),
  motivo text,
  criado_por uuid not null references usuario(id) on delete restrict,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);
create index on oportunidade (status, inscricao_ate);

create table favorito (
  usuario_id uuid not null references usuario(id) on delete cascade,
  oportunidade_id uuid not null references oportunidade(id) on delete cascade,
  criado_em timestamptz not null default now(),
  primary key (usuario_id, oportunidade_id)
);

create table notificacao (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuario(id) on delete cascade,
  tipo varchar(30) not null,
  titulo varchar(255) not null,
  link varchar(255),
  chave varchar(120),
  criada_em timestamptz not null default now(),
  lida_em timestamptz
);
create index on notificacao (usuario_id, criada_em desc);
create unique index notificacao_chave_unica on notificacao (usuario_id, chave) where chave is not null;

create table push_inscricao (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuario(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  criado_em timestamptz not null default now()
);

create table auditoria (
  id bigserial primary key,
  escola_id uuid references escola(id) on delete restrict,
  usuario_id uuid references usuario(id) on delete set null,
  acao varchar(60) not null,
  entidade varchar(60) not null,
  entidade_id varchar(60),
  detalhe text,
  criado_em timestamptz not null default now()
);
create index on auditoria (escola_id, criado_em desc);

create table spring_session (
  primary_id char(36) not null primary key,
  session_id char(36) not null unique,
  creation_time bigint not null,
  last_access_time bigint not null,
  max_inactive_interval int not null,
  expiry_time bigint not null,
  principal_name varchar(100)
);
create index spring_session_ix2 on spring_session (expiry_time);
create index spring_session_ix3 on spring_session (principal_name);

create table spring_session_attributes (
  session_primary_id char(36) not null references spring_session(primary_id) on delete cascade,
  attribute_name varchar(200) not null,
  attribute_bytes bytea not null,
  primary key (session_primary_id, attribute_name)
);

do $$
declare t text;
begin
  foreach t in array array['periodo_letivo','curso','turma','disciplina','turma_disciplina','matricula','atividade','entrega','material','anexo','comunicado','comunicado_leitura','evento_calendario','duvida','conteudo_aula','ptd','ptd_topico'] loop
    execute format('alter table %I enable row level security', t);
    execute format('alter table %I force row level security', t);
    execute format('create policy isolamento_escola on %I using (app_bypass() or escola_id = app_escola()) with check (app_bypass() or escola_id = app_escola())', t);
  end loop;
end $$;

do $$
begin
  if exists (select 1 from pg_roles where rolname = '${appRole}') and '${appRole}' <> current_user then
    execute 'grant usage on schema public to ${appRole}';
    execute 'grant select, insert, update, delete on all tables in schema public to ${appRole}';
    execute 'grant usage, select on all sequences in schema public to ${appRole}';
    execute 'alter default privileges in schema public grant select, insert, update, delete on tables to ${appRole}';
    execute 'alter default privileges in schema public grant usage, select on sequences to ${appRole}';
  end if;
end $$;
