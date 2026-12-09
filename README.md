# ConneCK

Plataforma educacional da Conscious Knowledge (CK) que integra a rotina escolar, a orientação acadêmica e as oportunidades profissionais dos estudantes, com ambientes independentes para cada instituição.

A especificação completa está em `docs/spec` e as decisões de implementação em `docs/DECISOES.md`. Para ver a interface rodando com dados de demonstração, siga `docs/COMO_VER_A_INTERFACE.md`.

## Arquitetura

Monólito modular (DEC-001): API REST em Java 21 com Spring Boot e SPA em React, publicados juntos na mesma origem.

```text
apps/
  api/   Spring Boot 4, Spring Security, JDBC, Flyway, PostgreSQL
  web/   React 19, Vite, TypeScript, PWA
docs/
  spec/        pacote de especificação do CK Product Maker
  DECISOES.md  decisões e resolução das pendências
infra/   scripts auxiliares do banco local
```

Módulos da API (`apps/api/src/main/java/com/conneck`):

| Pacote | Responsabilidade |
| --- | --- |
| `auth` | Entrada, MFA por TOTP, ativação, recuperação, sessões |
| `instituicao` | Solicitação de ingresso, análise, status, limites, indicadores, auditoria |
| `escola` | Usuários, importação, períodos, cursos, disciplinas, turmas, vínculos, matrículas |
| `atividade` | Atividades, entregas, correções, reenvios, materiais, anexos |
| `comunicacao` | Comunicados, ciência, notificações, Web Push, calendário, agenda, dúvidas, rotinas |
| `pedagogico` | Conteúdos de aula, PTDs com versões e validação, base de conhecimento, mapeamentos |
| `estudante` | Objetivos, motor de recomendações, diagnóstico, plano de estudos, revisão |
| `oportunidade` | Mural de oportunidades, moderação, expiração, favoritos |
| `relatorio` | Relatórios e exportação em PDF, XLSX e CSV, painel inicial |

### Isolamento entre instituições

Toda tabela institucional possui `escola_id` e Row-Level Security forçada no PostgreSQL. A cada conexão obtida do pool a aplicação define `app.escola_id` a partir da sessão autenticada; a administração CK e as rotinas do sistema usam `app.bypass`. A aplicação conecta com um usuário sem privilégios de dono (`DB_APP_USER`), enquanto as migrações rodam com o usuário dono (`DB_OWNER_USER`). O usuário da aplicação não pode ser superusuário nem ter `BYPASSRLS`.

## Como rodar localmente

Requisitos: Java 21, Maven 3.9, Node 22 e PostgreSQL 16 (ou Docker).

### Com Docker

```bash
docker compose up --build
```

Para carregar dados fictícios de demonstração, defina `SPRING_PROFILES_ACTIVE=demo` antes do comando. As contas demo usam a senha definida em `DEMO_PASSWORD`.

### Sem Docker

1. Crie o banco e os dois usuários:

```bash
psql -U postgres -c "create role conneck login password 'conneck' createrole" -c "create role conneck_app login password 'conneck_app'" -c "create database conneck owner conneck"
```

2. Suba a API (as migrações rodam automaticamente):

```bash
cd apps/api && CONNECK_ADMIN_EMAIL=voce@exemplo.com CONNECK_ADMIN_PASSWORD=SenhaForte2027 mvn spring-boot:run
```

3. Suba o frontend com proxy para a API:

```bash
cd apps/web && npm install && npm run dev
```

Acesse `http://localhost:5173`. O administrador CK inicial é criado a partir de `CONNECK_ADMIN_EMAIL` e `CONNECK_ADMIN_PASSWORD` e precisa configurar o MFA no primeiro acesso.

### Perfil de demonstração

Com `SPRING_PROFILES_ACTIVE=demo`, a API cria uma escola fictícia identificada com `[DEMO]`, com gestão, secretaria, professora e dois alunos, processos seletivos fictícios, mapeamentos e uma atividade. Contas: `admin@demo.conneck.local`, `gestao@demo.conneck.local`, `secretaria@demo.conneck.local`, `professora@demo.conneck.local`, `aluno@demo.conneck.local`, `aluna9@demo.conneck.local`. Use somente em desenvolvimento.

## Variáveis de ambiente

Veja `.env.example`. Principais:

| Variável | Uso |
| --- | --- |
| `DB_URL`, `DB_OWNER_*`, `DB_APP_*` | Conexão com o PostgreSQL (por exemplo, plano gratuito do Neon) |
| `PUBLIC_URL` | Endereço público usado nos links de ativação e recuperação |
| `COOKIE_SECURE` | `true` em produção com HTTPS |
| `MFA_REQUIRED` | MFA obrigatório para administração CK, gestão e secretaria |
| `CONNECK_ADMIN_*` | Criação do primeiro administrador CK |
| `SMTP_*` | Envio de e-mails. Sem SMTP, os links de ativação são exibidos para a secretaria entregar |
| `VAPID_*` | Chaves para notificações Web Push. Sem elas o recurso fica oculto |

Para gerar chaves VAPID gratuitamente:

```bash
npx web-push generate-vapid-keys
```

## Build de produção

```bash
docker build -t conneck .
```

A imagem compila o frontend, empacota os arquivos estáticos dentro da API e executa um único processo na porta 8080.

## Verificações

```bash
cd apps/api && mvn test
```

```bash
cd apps/web && npm run typecheck && npm run build
```
