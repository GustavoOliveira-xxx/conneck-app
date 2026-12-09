# Arquitetura: ConneCK

> Documento da fase 04 (Arquitetura). Descreve a solução técnica recomendada e o motivo de cada escolha.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


## 1. Estilo arquitetural

**Monólito modular com arquitetura cliente-servidor (API REST + SPA), organização interna por domínios de negócio e suporte multi-institucional. Frontend e backend separados logicamente, com possibilidade de publicação conjunta para simplificar a infraestrutura.**

### Justificativa

O monólito modular reduz custos, complexidade operacional e esforço de manutenção, sendo adequado ao desenvolvimento individual do ConneCK para o TCC de 2027. A separação dos módulos internos facilita testes, evolução e expansão futura. Não serão utilizados microsserviços ou infraestrutura distribuída no MVP. O orçamento adicional obrigatório será de R$ 0,00.

## 2. Visão geral

```mermaid
flowchart LR
  U[Usuários] --> W[Frontend web]
  W --> A[API / Backend]
  A --> D[(Banco de dados)]
  A --> S[(Armazenamento de arquivos)]
```

## 3. Frontend

O monólito modular reduz custos, complexidade operacional e esforço de manutenção, sendo adequado ao desenvolvimento individual do ConneCK para o TCC de 2027. A separação dos módulos internos facilita testes, evolução e expansão futura. Não serão utilizados microsserviços ou infraestrutura distribuída no MVP. O orçamento adicional obrigatório será de R$ 0,00.

## 4. Backend

Java 21 LTS com Spring Boot, Spring Security, Spring Data JPA, Bean Validation e Flyway. Organização por módulos de negócio, com separação entre controllers, serviços, domínio e repositórios. Motor próprio de recomendações educacionais desenvolvido em Java, utilizando algoritmos e regras de negócio. Node.js será utilizado somente como ferramenta de desenvolvimento e compilação do frontend. Não haverá dependência de APIs de inteligência artificial.

## 5. Banco de dados

PostgreSQL como banco relacional principal, preferencialmente utilizando o plano gratuito do Neon, com alternativa local. Modelagem normalizada, constraints, índices, transações e migrações versionadas com Flyway. Isolamento institucional por identificador de instituição nas entidades pertinentes, diferenciando dados globais, institucionais e pessoais. Row-Level Security (RLS) como camada adicional de proteção, utilizando uma conta de execução sem privilégios de proprietário ou bypass das políticas. O contexto institucional deverá ser validado pelo backend e aplicado de forma segura por transação. Utilizar pool de conexões dimensionado para a infraestrutura gratuita.

## 6. Autenticação

Autenticação individual por e-mail ou identificador institucional e senha. Ativação de contas por convites ou credenciais temporárias de uso único. Senhas protegidas por Argon2id ou BCrypt. Utilização preferencial de sessões autenticadas gerenciadas pelo Spring Security, com cookies HttpOnly, Secure em produção e SameSite, expiração e revogação de acesso. Preferência por frontend e API na mesma origem. MFA por TOTP obrigatório para perfis privilegiados. Recuperação de senha por e-mail verificado ou procedimento institucional seguro. Sem login social ou SSO no MVP.

## 7. Autorização

Controle de acesso baseado em papéis, permissões e vínculos institucionais. Os únicos perfis serão Administrador CK, Secretaria, Coordenação, Professor e Aluno. Toda autorização deverá ser validada no backend, incluindo acesso a instituições, turmas, disciplinas, atividades, arquivos e registros individuais. Um usuário poderá acumular funções e possuir múltiplos vínculos autorizados. O Administrador CK não terá acesso rotineiro irrestrito aos dados pedagógicos e pessoais dos estudantes. Aplicação do princípio do menor privilégio e isolamento adicional por RLS.

## 8. APIs

API REST privada, versionada inicialmente em /api/v1, consumida exclusivamente pelos ambientes próprios do ConneCK. Comunicação por JSON e HTTPS, documentação OpenAPI/Swagger, validação de entradas, paginação, tratamento padronizado de erros, limites de requisições e idempotência nas operações sujeitas a repetição ou sincronização offline. Não haverá API pública para terceiros, parceiros ou desenvolvedores externos no MVP.

## 9. Integrações

Importação e exportação de planilhas CSV e XLSX, utilizando bibliotecas gratuitas como Apache POI. Geração e manipulação de PDFs por bibliotecas gratuitas, como Apache PDFBox. Utilização de fontes educacionais oficiais para alimentação e validação da base de conhecimentos. Notificações internas obrigatórias, com Web Push e e-mail como recursos complementares condicionados à viabilidade gratuita. Sem integrações com WhatsApp, SMS, bancos, mapas, ERPs, Teams, Google Classroom ou provedores de IA no MVP.

## 10. Armazenamento de arquivos

Armazenamento privado de arquivos separado do PostgreSQL, implementado por uma interface que permita substituir o provedor. O banco armazenará apenas metadados, relacionamentos e informações de acesso. Implementar validação de conteúdo, formato e tamanho, cotas institucionais, políticas de retenção e acesso autenticado ou URLs temporárias. Não haverá hospedagem própria de vídeos. Disponibilizar armazenamento local para desenvolvimento e apresentação do TCC. Um provedor externo somente será adotado se oferecer capacidade gratuita adequada e não gerar cobranças adicionais.

## 11. Serviços externos

Utilização preferencial de GitHub para versionamento e integração contínua e Neon para PostgreSQL. Serviços gratuitos de hospedagem, armazenamento de objetos e e-mail poderão ser adotados após validação de seus limites, termos e requisitos de segurança. Não haverá gateway de pagamento, integração bancária, provedor obrigatório de IA ou qualquer serviço comercial necessário ao funcionamento. Nenhum serviço poderá gerar cobrança automática. Todas as dependências externas não essenciais deverão ser substituíveis.

## 12. Estratégia de implantação

Ambientes separados de desenvolvimento, testes e demonstração. Docker Compose para execução local reproduzível do backend, frontend, PostgreSQL e armazenamento de arquivos. GitHub Actions para integração contínua, compilação e testes automatizados. Migrações controladas e versionadas com Flyway. Publicação condicionada à aprovação dos testes e verificações de segurança. Configurações e segredos mantidos fora do código-fonte. Priorizar hospedagem gratuita e disponibilizar obrigatoriamente uma versão completamente local para apresentação do TCC, independente de serviços externos.

## 13. Segurança

Validação de entradas no servidor, consultas parametrizadas, proteção contra CSRF, XSS, SQL Injection, acessos indevidos e tentativas abusivas de autenticação. HTTPS em produção, cabeçalhos de segurança, gerenciamento seguro de segredos, auditoria de operações sensíveis, validação de arquivos, backups e revogação de sessões. Minimização dos dados pessoais e proteção especial de crianças e adolescentes. O armazenamento offline deverá ser limitado aos dados necessários, com limpeza dos dados privados no logout. Considerar OWASP, LGPD, ECA e ECA Digital. Utilizar exclusivamente dados fictícios na demonstração acadêmica.

## 14. Escalabilidade

Dimensionamento inicial estimado de até 3 instituições e 341 usuários cadastrados, com pico previsto de 50 usuários simultâneos e meta de teste de carga de até 100. Priorizar uma única instância do backend, consultas otimizadas, índices, paginação, cache seletivo, conexões controladas e cotas de armazenamento. Atualizações automáticas por consultas periódicas ou SSE quando necessário. Processamentos demorados poderão utilizar tarefas internas controladas. Não utilizar microsserviços, Kubernetes, Redis obrigatório ou infraestrutura distribuída. A expansão dependerá dos resultados dos testes e dos limites gratuitos, sem gerar custos adicionais.

## 15. Observabilidade

Utilizar Spring Boot Actuator para verificações de saúde, disponibilidade e métricas essenciais, protegendo endpoints administrativos. Logs estruturados com níveis de severidade, data, horário e identificadores de correlação das requisições. Monitorar erros, latência, consumo de recursos, armazenamento e conexões ao banco. Separar logs técnicos de registros de auditoria de negócio. Não registrar senhas, tokens, conteúdo privado de estudantes ou informações pessoais desnecessárias. Aplicar políticas de retenção e rotação de logs. Monitoramento por ferramentas gratuitas, sem dependência obrigatória de serviços externos.

## 16. Estrutura de diretórios

```text
/
├── apps/
│   ├── web/                React
│   │   └── src/
│   │       ├── app/        rotas e layouts
│   │       ├── features/   módulos de domínio (telas, hooks, componentes)
│   │       ├── components/ componentes compartilhados e design system
│   │       └── lib/        cliente HTTP, utilitários
│   ├── api/                Spring Boot (Java)
│   │   └── src/
│   │       ├── modules/    um diretório por módulo (rotas, serviço, repositório, esquemas)
│   │       ├── db/         migrações e acesso a dados
│   │       ├── auth/       autenticação e autorização
│   │       └── shared/     erros, logs, configuração
├── packages/
│   └── shared/             tipos e esquemas de validação compartilhados
├── docs/                   especificação gerada pelo CK Product Maker
└── tests/                  testes ponta a ponta
```

## 17. Decisões arquiteturais

| ID | Decisão | Status | Justificativa | Alternativas |
| --- | --- | --- | --- | --- |
| DEC-001 | Estilo arquitetural: Monólito modular (API + SPA) com camadas bem definidas | Aprovada | Para o estágio atual (MVP com escala inicial moderada), um monólito modular entrega mais rápido, com um único deploy, menos custo operacional e fronteiras claras entre módulos que permitem extrair serviços no futuro se houver necessidade comprovada. Microsserviços não são recomendados agora porque aumentam complexidade de deploy, observabilidade e consistência de dados sem benefício proporcional. | Microsserviços; serverless puro |

## 18. Restrições técnicas

_Nenhuma restrição técnica registrada._
