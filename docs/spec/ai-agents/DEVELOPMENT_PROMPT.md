# Prompt de desenvolvimento: ConneCK

> Copie o bloco abaixo para iniciar a implementação com um agente de programação. Ele orienta o agente a ler a documentação antes de programar.

```text
Você vai implementar o produto "ConneCK" a partir de uma especificação completa gerada pelo CK Product Maker.

ANTES DE PROGRAMAR
1. Leia README.md e todos os documentos de project/ e identity/ na ordem indicada.
2. Leia ai-agents/CLAUDE.md (ou AGENTS.md) e ai-agents/IMPLEMENTATION_GUIDE.md.
3. Confirme que entendeu escopo, arquitetura e regras. Liste dúvidas antes de começar.

CONTEXTO
- Objetivo: ## Objetivo principal

Centralizar a rotina escolar e democratizar o acesso às oportunidades acadêmicas e profissionais, promovendo a autonomia dos estudantes por meio de uma plataforma que integre comunicação institucional, atividades escolares, organização dos estudos e planejamento do futuro.

O produto deverá ajudar o estudante não apenas a cumprir suas responsabilidades escolares, mas também a compreender suas possibilidades educacionais e profissionais e identificar os passos necessários para alcançar seus objetivos.

## Indicador principal de sucesso

**Taxa de engajamento voluntário dos estudantes:** alcançar, inicialmente, pelo menos 60% dos alunos ativos utilizando mensalmente alguma funcionalidade de orientação acadêmica, planejamento de estudos ou descoberta de oportunidades, além das atividades escolares obrigatórias.

## Indicadores complementares

- **Adoção:** pelo menos 80% dos estudantes cadastrados utilizando a plataforma semanalmente durante o período letivo.
- **Comunicação:** pelo menos 90% dos comunicados importantes visualizados pelo público destinatário dentro de 48 horas.
- **Organização escolar:** redução de pelo menos 30% nas entregas de atividades em atraso, em comparação com o período anterior à implantação.
- **Orientação acadêmica:** pelo menos 70% dos estudantes das etapas escolares elegíveis identificando uma nova oportunidade acadêmica ou profissional por meio da plataforma.
- **Satisfação:** pelo menos 85% dos usuários avaliando positivamente a utilidade e a experiência de utilização do produto.

Esses indicadores representam metas iniciais, que deverão ser validadas e ajustadas mediante pesquisas, testes e projetos-piloto com instituições de ensino.
- Público: será um produto que a escola vai comprar da ck (Licença), e vai ter os acessos da escola: professores, secretaria, coodernação, alunos, etc.
- Arquitetura:  Monólito modular com arquitetura cliente-servidor (API REST + SPA), organização interna por domínios de negócio e suporte multi-institucional. Frontend e backend separados logicamente, com possibilidade de publicação conjunta para simplificar a infraestrutura.
- Stack: Linguagem=TypeScript, Frontend=React, Backend=Spring Boot (Java), Banco de dados=PostgreSQL, ORM / acesso a dados=Drizzle ORM ou Prisma, Validação=Zod, Estilo=Tailwind CSS com design tokens, Testes=Vitest + Playwright, Hospedagem=Vercel, Armazenamento=Object storage compatível com S3, Tempo real=WebSocket (Socket.IO) ou SSE, IA=Camada de abstração de provedores, Infraestrutura=Docker
- Banco de dados: Usuario, Escola, Turma, Atividade, Entrega
- Telas: 88 (ver 07-ux-ui-specification.md)
- Identidade visual: Conneck (tokens em identity/design-tokens.json)

ESCOPO DO MVP (75 funcionalidades)
- FT-001 Gestão de turmas [P0]: Organizar alunos e professores em turmas.
- FT-002 Publicação de atividade [P0]: Publicar atividade com descrição, anexos e prazo para uma ou mais turmas.
- FT-003 Entrega de atividade [P0]: Permitir que o aluno envie a resposta dentro do prazo.
- FT-004 Correção e devolutiva [P1]: Registrar nota e comentário na entrega.
- FT-007 Cadastro e solicitação de ingresso de instituições [P0]: Permitir que instituições solicitem ingresso na plataforma.
- FT-008 Análise e aprovação de instituições [P0]: Verificar a legitimidade das instituições solicitantes antes de permitir seu ingresso na plataforma.
- FT-009 Gestão de instituições e seus status [P0]: Controlar o ciclo de funcionamento das instituições.
- FT-010 Configuração de limites operacionais e armazenamento [P1]: Garantir a sustentabilidade da infraestrutura gratuita.
- FT-011 Painel de indicadores gerais [P1]: Acompanhar a utilização e a saúde operacional da plataforma.
- FT-012 Auditoria e histórico de operações [P0]: Garantir rastreabilidade das operações relevantes.
- FT-014 Autenticação e ativação de contas [P0]: Permitir acesso individual e seguro à plataforma.
- FT-015 Recuperação de acesso [P0]: Restabelecer o acesso de usuários autorizados.
- FT-016 Gestão de usuários e permissões [P0]: Restringir funcionalidades conforme responsabilidades e vínculos.
- FT-017 Isolamento de dados entre instituições [P0]: Impedir acessos indevidos entre escolas.
- FT-018 Autenticação multifator para perfis privilegiados [P0]: Aumentar a proteção das contas administrativas.
- FT-019 Gerenciamento e revogação de sessões [P0]: Permitir controle sobre acessos autenticados.
- FT-020 Cadastro e gestão de alunos [P0]: Administrar os estudantes vinculados à instituição.
- FT-021 Cadastro e gestão de professores [P0]: Administrar os profissionais docentes da instituição.
- FT-022 Importação de usuários por planilhas [P0]: Agilizar o cadastro de múltiplos usuários.
- FT-023 Gestão de matrículas e vínculos institucionais [P0]: Organizar a situação acadêmica e institucional dos usuários.
- FT-024 Gestão de séries, cursos e períodos letivos [P0]: Estruturar a organização acadêmica da escola.
- FT-025 Gestão de disciplinas [P0]: Organizar os componentes curriculares da instituição.
- FT-026 Vinculação de professores às turmas e disciplinas [P0]: Definir a responsabilidade pedagógica dos professores.
- FT-027 Gestão de transferências e desligamentos [P1]: Administrar mudanças na situação institucional dos usuários.
- FT-028 Mural de comunicados institucionais [P1]: Centralizar as informações oficiais da escola.
- FT-029 Publicação de avisos por disciplina [P0]: Facilitar a comunicação relacionada às aulas.
- FT-030 Confirmação de leitura e ciência [P0]: Medir a efetividade da comunicação escolar.
- FT-031 Central de notificações [P0]: Reunir acontecimentos relevantes em um único ambiente.
- FT-032 Calendário acadêmico integrado [P0]: Centralizar eventos e prazos acadêmicos.
- FT-033 Notificações Web Push [P1]: Avisar usuários sobre acontecimentos relevantes fora da aplicação.
- FT-034 Central de dúvidas pedagógicas [P2]: Facilitar esclarecimentos relacionados ao aprendizado.
- FT-035 Publicação de materiais didáticos [P0]: Disponibilizar conteúdos educacionais aos estudantes.
- FT-036 Central de atividades pendentes [P0]: Facilitar a identificação das obrigações escolares.
- FT-037 Gerenciamento de prazos e reenvios [P0]: Controlar prazos e novas tentativas de entrega.
- FT-038 Histórico de entregas e avaliações [P1]: Preservar os registros das atividades realizadas.
- FT-039 Armazenamento e gerenciamento de anexos [P0]: Permitir utilização segura de arquivos escolares.
- FT-040 Registro de conteúdos trabalhados em aula [P0]: Identificar os conteúdos efetivamente apresentados aos estudantes.
- FT-041 Cadastro e importação de PTDs [P0]: Digitalizar os planejamentos pedagógicos utilizados pela escola.
- FT-042 Validação e aprovação de PTDs [P0]: Garantir a confiabilidade dos planejamentos pedagógicos.
- FT-043 Versionamento de planejamentos pedagógicos [P1]: Preservar a evolução dos documentos pedagógicos.
- FT-044 Gestão da base de conteúdos e competências [P0]: Construir a base estruturada de conhecimentos do ConneCK.
- FT-045 Mapeamento entre conteúdos escolares e processos seletivos [P0]: Relacionar o currículo escolar aos objetivos acadêmicos.
- FT-046 Validação de mapeamentos pedagógicos [P0]: Verificar a qualidade das associações entre conteúdos.
- FT-047 Acompanhamento do progresso curricular [P1]: Acompanhar a execução dos planejamentos pedagógicos.
- FT-048 Central de oportunidades acadêmicas [P0]: Democratizar o acesso às possibilidades educacionais.
- FT-049 Gestão de vestibulares e processos seletivos [P0]: Manter informações confiáveis sobre processos seletivos.
- FT-050 Recomendação de oportunidades por etapa escolar [P0]: Apresentar oportunidades adequadas ao momento educacional.
- FT-051 Definição de objetivos acadêmicos [P0]: Permitir que o estudante estabeleça metas educacionais.
- FT-052 Identificação de conhecimentos necessários para cada objetivo [P0]: Identificar conteúdos relevantes para alcançar objetivos acadêmicos.
- FT-053 Motor próprio de recomendações educacionais [P0]: Gerar recomendações explicáveis sem depender de IA paga.
- FT-054 Biblioteca de recursos educacionais validados [P1]: Facilitar o acesso a materiais gratuitos e confiáveis.
- FT-055 Lembretes de inscrições e processos seletivos [P1]: Ajudar estudantes a não perder prazos importantes.
- FT-056 Geração personalizada de planos de estudos [P0]: Organizar a preparação acadêmica conforme os objetivos individuais.
- FT-057 Configuração da disponibilidade de estudo [P0]: Adequar o planejamento à rotina individual.
- FT-058 Registro de progresso individual [P0]: Acompanhar a execução do plano de estudos.
- FT-059 Identificação de conteúdos para revisão [P0]: Auxiliar o estudante a reforçar conhecimentos.
- FT-060 Reorganização do plano de estudos [P1]: Adaptar o planejamento às mudanças na rotina.
- FT-061 Agenda pessoal do estudante [P1]: Organizar compromissos individuais junto à rotina escolar.
- FT-062 Diagnóstico de conhecimentos [P1]: Auxiliar na identificação de dificuldades e competências.
- FT-063 Mural de oportunidades profissionais [P0]: Centralizar oportunidades de desenvolvimento profissional.
- FT-064 Cadastro e gerenciamento de estágios e cursos [P0]: Permitir divulgação organizada de oportunidades profissionais.
- FT-065 Filtragem de oportunidades por elegibilidade [P0]: Apresentar oportunidades compatíveis com requisitos objetivos.
- FT-066 Validação e moderação de oportunidades [P0]: Evitar divulgação de oportunidades inadequadas ou fraudulentas.
- FT-067 Expiração automática de oportunidades [P0]: Evitar a divulgação de vagas e inscrições desatualizadas.
- FT-068 Salvamento de oportunidades favoritas [P1]: Facilitar o acompanhamento de oportunidades de interesse.
- FT-071 Relatórios administrativos da instituição [P1]: Acompanhar a organização cadastral e institucional.
- FT-072 Relatórios de atividades e entregas [P1]: Acompanhar a realização das atividades escolares.
- FT-073 Indicadores de engajamento estudantil [P1]: Avaliar a utilização voluntária dos diferenciais educacionais.
- FT-074 Exportação de relatórios em PDF [P1]: Permitir utilização institucional e acadêmica dos relatórios.
- FT-075 Exportação de dados em XLSX e CSV [P1]: Permitir análise e portabilidade de informações autorizadas.
- FT-077 Instalação como PWA [P0]: Disponibilizar uma experiência instalável sem custos de lojas.
- FT-078 Rascunhos offline e sincronização [P1]: Evitar perda de atividades durante interrupções de conexão.
- FT-079 Configurações de acessibilidade [P0]: Adaptar a experiência às necessidades de diferentes usuários.
- FT-080 Temas claro e escuro [P1]: Permitir personalização visual mantendo a identidade ConneCK.
- FT-081 Personalização por etapa escolar [P0]: Adaptar a experiência ao momento de formação do estudante.

SEGURANÇA
- RS-001: Dados de menores tratados com consentimento do responsável e acesso restrito (LGPD art. 14).

COMO TRABALHAR
- Siga ai-agents/TASKS.md na ordem, respeitando dependências.
- Cada tarefa termina com testes passando e critérios de aceitação verificados.

REGRAS
- Leia a documentação em project/ e identity/ antes de escrever código. Comece por README.md.
- Não invente requisitos. Se algo não estiver especificado, pare e pergunte ou registre a dúvida.
- Não ignore a documentação nem substitua decisões com status Aprovado sem autorização explícita.
- Não crie funcionalidades fora do escopo silenciosamente. Itens Sugeridos não são requisitos aprovados.
- Não utilize dados simulados como se fossem dados reais. Seeds só em ambiente de desenvolvimento e identificados.
- Não deixe botões, links ou rotas sem funcionamento.
- Não considere uma tarefa concluída sem testes passando e critérios de aceitação verificados.
- Registre mudanças relevantes de comportamento ou arquitetura na documentação e na seção de decisões.
- Nunca exponha segredos: use variáveis de ambiente e mantenha .env fora do repositório.
- Não descaracterize logotipos ou personagens: use somente os arquivos de identity/references/.
```
