# Decisões de implementação

Registro das decisões tomadas durante a implementação do MVP, conforme exigido pela especificação.

## Decisões aprovadas mantidas

- DEC-001: monólito modular (API REST + SPA) com camadas bem definidas.
- Java 21, Spring Boot, Spring Security, Bean Validation, Flyway e PostgreSQL.
- React no frontend, sem dependência de APIs de inteligência artificial e sem custo obrigatório.

## Pendências críticas resolvidas

### AUD-002: gratuito ou com cobrança

Resolução: o ConneCK é integralmente gratuito. Não existe módulo de cobrança, assinatura, plano pago ou recurso premium. Os limites operacionais por instituição (usuários e armazenamento) existem apenas para proteger a infraestrutura gratuita e são ajustados pela administração CK. Fundamento: orientações 3, 4 e 14 da consolidação da descoberta.

### AUD-003: uso offline e atualização em tempo real

Resolução:

- Não há atualização em tempo real por conexão persistente. Notificações são consultadas a cada 60 segundos enquanto a aplicação está aberta e, quando configurado, entregues por Web Push.
- O uso offline se limita à instalação como PWA (casca da aplicação em cache) e aos rascunhos de texto das entregas, salvos no dispositivo enquanto o aluno escreve.
- O envio de uma entrega exige conexão. Não há sincronização automática em segundo plano.
- Conflitos: o servidor é a fonte da verdade. Se a entrega já foi enviada por outro dispositivo, o envio do rascunho é recusado com a mensagem correspondente e o rascunho permanece no dispositivo até ser descartado ou reenviado após pedido de reenvio.

### AUD-023 e AUD-024: Senhor ConneCK

- AUD-023: resolvido com a referência vetorial `apps/web/public/mascote.svg`, usada sem alterações de traço, cor ou proporção.
- AUD-024: aplicações adotadas para o Senhor ConneCK: tela de entrada e telas públicas ao lado do logotipo, estados vazios, página não encontrada e dicas no início do aluno. A animação de flutuação respeita a preferência de movimento reduzido.

## Decisões técnicas registradas

- DEC-002: acesso a dados com Spring JDBC (`JdbcClient`) e SQL explícito no lugar de Spring Data JPA. Motivo: consultas com filtros por perfil e RLS ficam explícitas e auditáveis, com menos camadas para um desenvolvimento individual. Flyway continua responsável pelo esquema.
- DEC-003: sessões gerenciadas pelo Spring Security e persistidas no PostgreSQL (Spring Session JDBC), com cookie HttpOnly, SameSite=Strict e Secure em produção. O SameSite estrito com frontend e API na mesma origem dispensa token CSRF adicional. As sessões podem ser listadas e revogadas pelo próprio usuário e são revogadas automaticamente ao desativar a conta, trocar o perfil, redefinir a senha ou suspender a instituição.
- DEC-004: senhas com BCrypt (custo 12), opção permitida pela especificação. Bloqueio temporário de 15 minutos após 5 tentativas inválidas.
- DEC-005: MFA por TOTP implementado na própria API (RFC 6238), compatível com aplicativos autenticadores gratuitos, obrigatório para administração CK, gestão e secretaria.
- DEC-006: anexos armazenados no PostgreSQL (`bytea`) com limite de 10 MB por arquivo e cota por instituição, evitando serviço externo pago. A troca por armazenamento de objetos pode ser feita futuramente sem mudar a API.
- DEC-007: perfis implementados: Administrador CK, Gestão escolar (direção e coordenação), Secretaria, Professor e Aluno, conforme as personas oficiais. Os perfis listados em AUD-005 a AUD-017 (Vendedor, Cliente, Fornecedor e outros) não pertencem ao produto e não foram criados.
- DEC-008: motor de recomendações próprio, determinístico e explicável. Recomenda processos seletivos pela etapa escolar, pela janela de inscrição e pelos conteúdos já trabalhados na escola. O plano de estudos prioriza conteúdos por peso no processo, nível declarado ou demonstrado pelo aluno, proximidade da prova e necessidade de revisão (intervalos de 1, 3, 7 e 21 dias conforme o nível). Um conteúdo trabalhado em aula nunca é considerado dominado automaticamente.
- DEC-009: somente mapeamentos entre conteúdos e processos seletivos com status Validado e recursos educacionais marcados como validados são usados nas recomendações aos estudantes.
- DEC-010: oportunidades enviadas por escolas entram em análise e só são publicadas após moderação da CK. Oportunidades expiram automaticamente após o prazo de inscrição (rotina horária).
- DEC-011: importação de usuários por arquivo CSV (UTF-8, separador vírgula ou ponto e vírgula), com validação prévia de todas as linhas; nada é importado se houver erro. Planilhas XLSX devem ser salvas como CSV.
- DEC-012: importação de PTD por arquivo de texto (.txt, .md, .csv). Códigos de tópicos presentes no texto são vinculados automaticamente.
- DEC-013: personalização por etapa escolar: no Fundamental I a experiência prioriza hábitos e organização, sem recomendar processos seletivos; no Fundamental II, ensino técnico e Institutos Federais; no Ensino Médio, ENEM, vestibulares e bolsas.
- DEC-014: dados de demonstração existem apenas no perfil `demo`, com nomes identificados por `[DEMO]` e processos seletivos fictícios.

## Itens da especificação fora deste MVP

Funcionalidades marcadas como versão posterior (FT-005, FT-006, FT-013, FT-069, FT-070, FT-076 e FT-082) não foram implementadas.

## Pendências que continuam abertas

- AUD-022: a identidade visual ainda não está aprovada. Foram usados apenas os tokens de `docs/spec/identity/design-tokens.json` e o logotipo fornecido.
- Textos de termos de uso e política de privacidade precisam ser redigidos pela CK antes do uso com dados reais.
