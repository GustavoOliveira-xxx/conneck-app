# Stack tecnológica: ConneCK

> Documento da fase 04. Tecnologias recomendadas por camada, com justificativa e status de aprovação.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


Legenda de status: **Aprovado** (decisão validada pelo responsável), **Rascunho** (registrado, ainda não validado), **Sugerido** (proposto pelo sistema ou pela IA, não é requisito aprovado), **Exige validação** (precisa de confirmação explícita), **Descartado** (fora do projeto).

## 1. Tecnologias por camada

| ID | Camada | Tecnologia | Justificativa | Alternativas | Obrigatória | Status |
| --- | --- | --- | --- | --- | --- | --- |
| TEC-01 | Linguagem | TypeScript | Tipagem estática compartilhada entre frontend e backend reduz erros de integração. | JavaScript, Python | Sim | Aprovado |
| TEC-02 | Frontend | React | SPA rápida para aplicação autenticada, sem necessidade de SEO. | Next.js, Vue | Sim | Aprovado |
| TEC-03 | Backend | Spring Boot (Java) | Leve, rápido e com validação por esquema integrada. | Express, NestJS, FastAPI | Sim | Aprovado |
| TEC-04 | Banco de dados | PostgreSQL | Relacional, transacional, com JSON e Row Level Security para isolamento. | MySQL | Sim | Aprovado |
| TEC-05 | ORM / acesso a dados | Drizzle ORM ou Prisma | Migrações versionadas e consultas tipadas. | Kysely, SQL puro | Não | Aprovado |
| TEC-06 | Validação | Zod | Esquemas únicos para validar entrada no servidor e formulários no cliente. | Valibot, Yup | Não | Aprovado |
| TEC-07 | Estilo | Tailwind CSS com design tokens | Tokens da identidade visual aplicados de forma consistente. | CSS Modules | Não | Aprovado |
| TEC-08 | Testes | Vitest + Playwright | Testes unitários e de integração rápidos e testes ponta a ponta dos fluxos críticos. | Jest, Cypress | Não | Aprovado |
| TEC-09 | Hospedagem | Vercel | Deploy simples, HTTPS automático e custo compatível com o estágio. | Fly.io, Railway, AWS | Sim | Aprovado |
| TEC-10 | Armazenamento | Object storage compatível com S3 | Arquivos fora do banco, com URLs assinadas. | Supabase Storage, Cloudflare R2 | Não | Aprovado |
| TEC-11 | Tempo real | WebSocket (Socket.IO) ou SSE | Atualizações sem recarregar a página. | Supabase Realtime, Pusher | Não | Aprovado |
| TEC-12 | IA | Camada de abstração de provedores | Permite trocar de provedor e controlar custos e falhas. | SDK direto de um provedor | Não | Aprovado |
| TEC-13 | Infraestrutura | Docker | Tecnologia informada como obrigatória ou preferida. | - | Sim | Aprovado |

## 2. Tecnologias obrigatórias

- React
- Spring Boot (Java)
- PostgreSQL
- TypeScript
- Vercel
- Docker

## 3. Preferências informadas

- # Preferências e restrições tecnológicas

O ConneCK possui preferências tecnológicas iniciais alinhadas aos demais projetos da Conscious Knowledge. A escolha definitiva deverá considerar os requisitos do produto, a segurança, o desempenho, a facilidade de manutenção e o orçamento adicional obrigatório de R$ 0,00.

## 1. Tecnologias preferenciais

- **Backend:** Java com Spring Boot.
- **Frontend:** React com TypeScript e Vite.
- **Banco de dados:** PostgreSQL, preferencialmente utilizando o plano gratuito do Neon.
- **Arquitetura:** monólito modular.
- **Comunicação entre frontend e backend:** API REST.
- **Distribuição:** aplicação web responsiva e instalável como PWA.
- **Versionamento:** Git e GitHub.
- **Documentação da API:** OpenAPI e Swagger.

Java, Spring Boot e PostgreSQL deverão ser fortemente priorizados, considerando os objetivos de aprendizado e desenvolvimento profissional do idealizador.

## 2. Tecnologias complementares sugeridas

- Spring Security para autenticação e autorização.
- Spring Data JPA para persistência de dados.
- Flyway para versionamento e migrações do banco de dados.
- PostgreSQL Row-Level Security (RLS) como camada adicional de isolamento institucional.
- IndexedDB para armazenamento local e funcionamento offline parcial.
- Service Workers para recursos da PWA.
- Server-Sent Events (SSE) ou consultas periódicas para atualizações automáticas.
- Web Push para notificações externas.
- Apache POI para importação e exportação de planilhas.
- Apache PDFBox para manipulação e geração de documentos PDF.
- Docker para padronização dos ambientes de desenvolvimento e execução local.
- GitHub Actions para integração contínua.
- JUnit, Mockito e Playwright para testes automatizados.

Essas tecnologias complementares poderão ser substituídas caso sejam identificadas alternativas gratuitas, mais eficientes ou adequadas aos requisitos.

## 3. Hospedagem e infraestrutura

A infraestrutura deverá utilizar exclusivamente serviços gratuitos durante o desenvolvimento e a apresentação do TCC.

Preferências iniciais:

- **Frontend:** Vercel, Cloudflare Pages ou alternativa gratuita equivalente.
- **Backend:** serviço de hospedagem gratuita compatível com Java e Spring Boot.
- **Banco de dados:** Neon PostgreSQL.
- **Arquivos:** serviço gratuito de armazenamento de objetos ou armazenamento local para demonstração.
- **Domínio:** subdomínio gratuito fornecido pelo serviço de hospedagem.
- **HTTPS:** certificado gratuito.
- **Monitoramento:** ferramentas gratuitas ou mecanismos próprios.

Os provedores definitivos deverão ser selecionados após análise de seus limites, termos de utilização, disponibilidade, segurança e custos.

A plataforma deverá possuir uma alternativa de execução completamente local, permitindo sua apresentação acadêmica independentemente da disponibilidade dos serviços externos.

## 4. Arquitetura

Deverá ser priorizado um monólito modular, com separação clara das responsabilidades entre os diferentes domínios do produto.

A arquitetura deverá considerar:

- Isolamento de dados entre instituições.
- Separação entre informações institucionais, pedagógicas e pessoais.
- Controle granular de permissões.
- Segurança em múltiplas camadas.
- Modularidade e facilidade de manutenção.
- Portabilidade entre provedores de infraestrutura.
- Possibilidade de expansão futura.
- Testabilidade das regras de negócio.
- Independência de serviços externos não essenciais.

Não será necessário utilizar microsserviços, Kubernetes, múltiplos bancos de dados independentes ou infraestrutura distribuída no MVP.

## 5. Inteligência do produto

O motor de recomendações acadêmicas e profissionais deverá ser desenvolvido utilizando Java, algoritmos próprios, regras de negócio e informações estruturadas no PostgreSQL.

Não haverá dependência de modelos de linguagem, bancos vetoriais ou APIs de inteligência artificial pagas.

## 6. Restrições obrigatórias

- Orçamento adicional de R$ 0,00.
- Ausência de dependências obrigatórias de serviços pagos.
- Ausência de cobrança automática por exceder limites gratuitos.
- Possibilidade de execução local.
- Proteção dos dados pessoais dos estudantes.
- Isolamento entre instituições.
- Acessibilidade.
- Compatibilidade com computadores, Android e iOS por meio da aplicação web.
- Facilidade de manutenção por um único desenvolvedor.

O Product Maker poderá recomendar tecnologias adicionais ou alternativas, desde que justifique suas escolhas e respeite integralmente essas restrições.

Não deverão ser introduzidas tecnologias apenas por popularidade ou modernidade, sem benefício comprovado para o produto.

## 4. Regras para alteração da stack

- Tecnologias com status Aprovado não podem ser substituídas sem autorização explícita registrada em decisão.
- Novas dependências exigem justificativa: problema resolvido, alternativa nativa avaliada e impacto no bundle ou na manutenção.
- Versões principais devem ser fixadas no gerenciador de pacotes.
