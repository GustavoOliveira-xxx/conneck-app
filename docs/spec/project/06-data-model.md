# Modelo de dados: ConneCK

> Documento da fase 05 (Modelagem). Entidades, atributos, relacionamentos, restrições e estrutura inicial do banco.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


## 1. Diagrama entidade-relacionamento

```mermaid
erDiagram
  Escola ||--o{ Turma : "Turmas da escola."
  Turma ||--o{ Atividade : "Atividades da turma."
  Atividade ||--o{ Entrega : "Entregas da atividade."
  Usuario ||--o{ Entrega : "Entregas do aluno."
  Usuario {
    uuid id PK
    string nome
    string email
    string senha_hash
    boolean ativo
    datetime criado_em
  }
  Escola {
    uuid id PK
    string nome
    enum status
  }
  Turma {
    uuid id PK
    uuid escola_id FK
    string nome
    int ano_letivo
  }
  Atividade {
    uuid id PK
    uuid turma_id FK
    uuid professor_id FK
    string titulo
    text descricao
    datetime prazo
  }
  Entrega {
    uuid id PK
    uuid atividade_id FK
    uuid aluno_id FK
    datetime enviada_em
    decimal nota
    enum status
  }
```

## 2. Entidades

### ENT-01: Usuario (Aprovado)

Pessoa com acesso ao sistema.

| Atributo | Tipo | Obrigatório | Único | Padrão | Descrição |
| --- | --- | --- | --- | --- | --- |
| id | uuid | Sim | Sim | - | - |
| nome | string | Sim | Não | - | - |
| email | string | Sim | Sim | - | - |
| senha_hash | string | Sim | Não | - | - |
| ativo | boolean | Sim | Não | - | - |
| criado_em | datetime | Sim | Não | - | - |

### ENT-02: Escola (Aprovado)

Instituição cliente.

| Atributo | Tipo | Obrigatório | Único | Padrão | Descrição |
| --- | --- | --- | --- | --- | --- |
| id | uuid | Sim | Sim | - | - |
| nome | string | Sim | Não | - | - |
| status | enum | Sim | Não | - | - |

### ENT-03: Turma (Aprovado)

Grupo de alunos.

| Atributo | Tipo | Obrigatório | Único | Padrão | Descrição |
| --- | --- | --- | --- | --- | --- |
| id | uuid | Sim | Sim | - | - |
| escola_id | uuid | Sim | Não | - | - |
| nome | string | Sim | Não | - | - |
| ano_letivo | int | Sim | Não | - | - |

### ENT-04: Atividade (Aprovado)

Tarefa publicada.

| Atributo | Tipo | Obrigatório | Único | Padrão | Descrição |
| --- | --- | --- | --- | --- | --- |
| id | uuid | Sim | Sim | - | - |
| turma_id | uuid | Sim | Não | - | - |
| professor_id | uuid | Sim | Não | - | - |
| titulo | string | Sim | Não | - | - |
| descricao | text | Não | Não | - | - |
| prazo | datetime | Não | Não | - | - |

### ENT-05: Entrega (Aprovado)

Resposta do aluno.

| Atributo | Tipo | Obrigatório | Único | Padrão | Descrição |
| --- | --- | --- | --- | --- | --- |
| id | uuid | Sim | Sim | - | - |
| atividade_id | uuid | Sim | Não | - | - |
| aluno_id | uuid | Sim | Não | - | - |
| enviada_em | datetime | Não | Não | - | - |
| nota | decimal | Não | Não | - | - |
| status | enum | Sim | Não | - | - |

## 3. Relacionamentos

| ID | De | Para | Cardinalidade | Ao excluir | Descrição |
| --- | --- | --- | --- | --- | --- |
| REL-01 | Escola | Turma | 1:N | restrict | Turmas da escola. |
| REL-02 | Turma | Atividade | 1:N | restrict | Atividades da turma. |
| REL-03 | Atividade | Entrega | 1:N | restrict | Entregas da atividade. |
| REL-04 | Usuario | Entrega | 1:N | restrict | Entregas do aluno. |

## 4. Regras de integridade

- Toda tabela possui chave primária id.
- Chaves estrangeiras com índice e ação de exclusão explícita (restrict por padrão).
- Valores monetários em NUMERIC, nunca em ponto flutuante.
- Datas e horas em TIMESTAMPTZ (UTC), convertidas para o fuso do usuário apenas na exibição.
- Toda consulta a tabelas de domínio filtra pelo identificador da organização; políticas RLS reforçam o isolamento.

## 5. Observações

_Sem observações adicionais._

## 6. Estrutura inicial (PostgreSQL)

```sql
CREATE TABLE usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  ativo BOOLEAN NOT NULL,
  criado_em TIMESTAMPTZ NOT NULL
);

CREATE TABLE escola (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(255) NOT NULL,
  status TEXT NOT NULL
);

CREATE TABLE turma (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  escola_id UUID NOT NULL,
  nome VARCHAR(255) NOT NULL,
  ano_letivo INTEGER NOT NULL,
  FOREIGN KEY (escola_id) REFERENCES escola(id) ON DELETE RESTRICT
);

CREATE TABLE atividade (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  turma_id UUID NOT NULL,
  professor_id UUID NOT NULL,
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT,
  prazo TIMESTAMPTZ,
  FOREIGN KEY (turma_id) REFERENCES turma(id) ON DELETE RESTRICT
);

CREATE TABLE entrega (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  atividade_id UUID NOT NULL,
  aluno_id UUID NOT NULL,
  enviada_em TIMESTAMPTZ,
  nota NUMERIC(14,2),
  status TEXT NOT NULL,
  FOREIGN KEY (atividade_id) REFERENCES atividade(id) ON DELETE RESTRICT
);
```
