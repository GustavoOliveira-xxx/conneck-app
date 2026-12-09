# Guia de implementação: ConneCK

## 1. Sequência

_Gere o roadmap no CK Product Maker._

## 2. Fundação técnica

- Frontend: O monólito modular reduz custos, complexidade operacional e esforço de manutenção, sendo adequado ao desenvolvimento individual do ConneCK para o TCC de 2027. A separação dos módulos internos facilita testes, evolução e expansão futura. Não serão utilizados microsserviços ou infraestrutura distribuída no MVP. O orçamento adicional obrigatório será de R$ 0,00.
- Backend: Java 21 LTS com Spring Boot, Spring Security, Spring Data JPA, Bean Validation e Flyway. Organização por módulos de negócio, com separação entre controllers, serviços, domínio e repositórios. Motor próprio de recomendações educacionais desenvolvido em Java, utilizando algoritmos e regras de negócio. Node.js será utilizado somente como ferramenta de desenvolvimento e compilação do frontend. Não haverá dependência de APIs de inteligência artificial.
- Banco: PostgreSQL como banco relacional principal, preferencialmente utilizando o plano gratuito do Neon, com alternativa local. Modelagem normalizada, constraints, índices, transações e migrações versionadas com Flyway. Isolamento institucional por identificador de instituição nas entidades pertinentes, diferenciando dados globais, institucionais e pessoais. Row-Level Security (RLS) como camada adicional de proteção, utilizando uma conta de execução sem privilégios de proprietário ou bypass das políticas. O contexto institucional deverá ser validado pelo backend e aplicado de forma segura por transação. Utilizar pool de conexões dimensionado para a infraestrutura gratuita.
- Autenticação: Autenticação individual por e-mail ou identificador institucional e senha. Ativação de contas por convites ou credenciais temporárias de uso único. Senhas protegidas por Argon2id ou BCrypt. Utilização preferencial de sessões autenticadas gerenciadas pelo Spring Security, com cookies HttpOnly, Secure em produção e SameSite, expiração e revogação de acesso. Preferência por frontend e API na mesma origem. MFA por TOTP obrigatório para perfis privilegiados. Recuperação de senha por e-mail verificado ou procedimento institucional seguro. Sem login social ou SSO no MVP.

## 3. Estrutura de diretórios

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

## 4. Para cada funcionalidade

1. Migração e modelo de dados (06-data-model.md).
2. Esquema de validação de entrada.
3. Serviço com regras de negócio (08-business-rules-and-flows.md).
4. Endpoint com autorização por perfil.
5. Testes de integração cobrindo critérios de aceitação e permissões.
6. Tela com estados de carregamento, vazio e erro (07-ux-ui-specification.md).
7. Teste ponta a ponta do fluxo principal.

## 5. Identidade visual

Use `identity/design-tokens.json` como fonte única de cores, tipografia e raios. Não crie cores fora dos tokens. Consulte `identity/VISUAL_IDENTITY_BRIEF.md` para regras de logotipo e personagens.

## 6. Segurança

- RS-001: Dados de menores tratados com consentimento do responsável e acesso restrito (LGPD art. 14).

## 7. Testes

_Não definido._

## 8. Definição de pronto

_Não definido._

## 9. Decisões aprovadas

- DEC-001: Estilo arquitetural: Monólito modular (API + SPA) com camadas bem definidas
