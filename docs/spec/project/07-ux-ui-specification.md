# Especificação UX/UI: ConneCK

> Documento da fase 06 (Experiência e interface). A identidade visual está em identity/VISUAL_IDENTITY_BRIEF.md e identity/design-tokens.json.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


## 1. Estrutura de navegação

Barra lateral recolhível agrupada por módulo (Escola e turmas, Atividades, Acompanhamento, Comunicação), cabeçalho com busca global, notificações e menu do usuário. Em telas menores, a barra lateral vira um menu deslizante.

## 2. Hierarquia visual

Um título por tela, ação primária destacada no canto superior direito, filtros acima das listas e conteúdo secundário em painéis laterais ou abas. No máximo uma ação primária visível por contexto.

## 3. Layouts

Lista com filtros e tabela/cartões; detalhe com cabeçalho de resumo e abas; formulários em seções com validação em linha; painéis com indicadores no topo e listas de pendências abaixo.

## 4. Mapa de telas

| ID | Tela | Rota | Perfis | Funcionalidades | Status |
| --- | --- | --- | --- | --- | --- |
| TEL-002 | Entrar | /entrar | Todos | - | Aprovado |
| TEL-003 | Recuperar senha | /recuperar-senha | Todos | - | Aprovado |
| TEL-004 | Início | / | Administrador da escola, Professor, Aluno, Responsável, Administrador, Coordenador, Diretor, Prestador de serviço, Atendente, Desenvolvedor integrador, Vendedor, Colaborador, Gestor, Visitante, Profissional de saúde, Cliente, Fornecedor, Instrutor | - | Aprovado |
| TEL-005 | Gestão de turmas | /escola-e-turmas/gestao-de-turmas | Administrador da escola | FT-001 | Aprovado |
| TEL-006 | Publicação de atividade | /atividades/publicacao-de-atividade | Professor | FT-002 | Aprovado |
| TEL-007 | Entrega de atividade | /atividades/entrega-de-atividade | Aluno | FT-003 | Aprovado |
| TEL-008 | Correção e devolutiva | /atividades/correcao-e-devolutiva | Professor | FT-004 | Aprovado |
| TEL-009 | Avisos aos responsáveis | /comunicacao/avisos-aos-responsaveis | Todos | FT-005 | Aprovado |
| TEL-010 | Painel de desempenho | /acompanhamento/painel-de-desempenho | Professor | FT-006 | Aprovado |
| TEL-011 | Cadastro e solicitação de ingresso de instituições | /escola-e-turmas/cadastro-e-solicitacao-de-ingresso-de-instituicoes | Todos | FT-007 | Aprovado |
| TEL-012 | Análise e aprovação de instituições | /escola-e-turmas/analise-e-aprovacao-de-instituicoes | Todos | FT-008 | Aprovado |
| TEL-013 | Gestão de instituições e seus status | /escola-e-turmas/gestao-de-instituicoes-e-seus-status | Todos | FT-009 | Aprovado |
| TEL-014 | Configuração de limites operacionais e armazenamento | /escola-e-turmas/configuracao-de-limites-operacionais-e-armazenamento | Todos | FT-010 | Aprovado |
| TEL-015 | Painel de indicadores gerais | /escola-e-turmas/painel-de-indicadores-gerais | Todos | FT-011 | Aprovado |
| TEL-016 | Auditoria e histórico de operações | /escola-e-turmas/auditoria-e-historico-de-operacoes | Todos | FT-012 | Aprovado |
| TEL-017 | Suporte institucional | /escola-e-turmas/suporte-institucional | Todos | FT-013 | Aprovado |
| TEL-018 | Autenticação e ativação de contas | /geral/autenticacao-e-ativacao-de-contas | Todos | FT-014 | Aprovado |
| TEL-019 | Recuperação de acesso | /escola-e-turmas/recuperacao-de-acesso | Todos | FT-015 | Aprovado |
| TEL-020 | Gestão de usuários e permissões | /geral/gestao-de-usuarios-e-permissoes | Todos | FT-016 | Aprovado |
| TEL-021 | Isolamento de dados entre instituições | /geral/isolamento-de-dados-entre-instituicoes | Todos | FT-017 | Aprovado |
| TEL-022 | Autenticação multifator para perfis privilegiados | /geral/autenticacao-multifator-para-perfis-privilegiados | Todos | FT-018 | Aprovado |
| TEL-023 | Gerenciamento e revogação de sessões | /geral/gerenciamento-e-revogacao-de-sessoes | Todos | FT-019 | Aprovado |
| TEL-024 | Cadastro e gestão de alunos | /escola-e-turmas/cadastro-e-gestao-de-alunos | Todos | FT-020 | Aprovado |
| TEL-025 | Cadastro e gestão de professores | /escola-e-turmas/cadastro-e-gestao-de-professores | Todos | FT-021 | Aprovado |
| TEL-026 | Importação de usuários por planilhas | /escola-e-turmas/importacao-de-usuarios-por-planilhas | Todos | FT-022 | Aprovado |
| TEL-027 | Gestão de matrículas e vínculos institucionais | /escola-e-turmas/gestao-de-matriculas-e-vinculos-institucionais | Todos | FT-023 | Aprovado |
| TEL-028 | Gestão de séries, cursos e períodos letivos | /escola-e-turmas/gestao-de-series-cursos-e-periodos-letivos | Todos | FT-024 | Aprovado |
| TEL-029 | Gestão de disciplinas | /escola-e-turmas/gestao-de-disciplinas | Todos | FT-025 | Aprovado |
| TEL-030 | Vinculação de professores às turmas e disciplinas | /escola-e-turmas/vinculacao-de-professores-as-turmas-e-disciplinas | Todos | FT-026 | Aprovado |
| TEL-031 | Gestão de transferências e desligamentos | /escola-e-turmas/gestao-de-transferencias-e-desligamentos | Todos | FT-027 | Aprovado |
| TEL-032 | Mural de comunicados institucionais | /comunicacao/mural-de-comunicados-institucionais | Todos | FT-028 | Aprovado |
| TEL-033 | Publicação de avisos por disciplina | /comunicacao/publicacao-de-avisos-por-disciplina | Professor | FT-029 | Aprovado |
| TEL-034 | Confirmação de leitura e ciência | /comunicacao/confirmacao-de-leitura-e-ciencia | Todos | FT-030 | Aprovado |
| TEL-035 | Central de notificações | /comunicacao/central-de-notificacoes | Todos | FT-031 | Aprovado |
| TEL-036 | Calendário acadêmico integrado | /comunicacao/calendario-academico-integrado | Todos | FT-032 | Aprovado |
| TEL-037 | Notificações Web Push | /comunicacao/notificacoes-web-push | Todos | FT-033 | Aprovado |
| TEL-038 | Central de dúvidas pedagógicas | /comunicacao/central-de-duvidas-pedagogicas | Todos | FT-034 | Aprovado |
| TEL-039 | Publicação de materiais didáticos | /atividades/publicacao-de-materiais-didaticos | Professor | FT-035 | Aprovado |
| TEL-040 | Central de atividades pendentes | /atividades/central-de-atividades-pendentes | Aluno | FT-036 | Aprovado |
| TEL-041 | Gerenciamento de prazos e reenvios | /atividades/gerenciamento-de-prazos-e-reenvios | Professor | FT-037 | Aprovado |
| TEL-042 | Histórico de entregas e avaliações | /atividades/historico-de-entregas-e-avaliacoes | Todos | FT-038 | Aprovado |
| TEL-043 | Armazenamento e gerenciamento de anexos | /atividades/armazenamento-e-gerenciamento-de-anexos | Todos | FT-039 | Aprovado |
| TEL-044 | Registro de conteúdos trabalhados em aula | /atividades/registro-de-conteudos-trabalhados-em-aula | Professor | FT-040 | Aprovado |
| TEL-045 | Cadastro e importação de PTDs | /acompanhamento/cadastro-e-importacao-de-ptds | Todos | FT-041 | Aprovado |
| TEL-046 | Validação e aprovação de PTDs | /acompanhamento/validacao-e-aprovacao-de-ptds | Todos | FT-042 | Aprovado |
| TEL-047 | Versionamento de planejamentos pedagógicos | /acompanhamento/versionamento-de-planejamentos-pedagogicos | Todos | FT-043 | Aprovado |
| TEL-048 | Gestão da base de conteúdos e competências | /acompanhamento/gestao-da-base-de-conteudos-e-competencias | Todos | FT-044 | Aprovado |
| TEL-049 | Mapeamento entre conteúdos escolares e processos seletivos | /acompanhamento/mapeamento-entre-conteudos-escolares-e-processos-seletivos | Todos | FT-045 | Aprovado |
| TEL-050 | Validação de mapeamentos pedagógicos | /acompanhamento/validacao-de-mapeamentos-pedagogicos | Todos | FT-046 | Aprovado |
| TEL-051 | Acompanhamento do progresso curricular | /acompanhamento/acompanhamento-do-progresso-curricular | Todos | FT-047 | Aprovado |
| TEL-052 | Central de oportunidades acadêmicas | /acompanhamento/central-de-oportunidades-academicas | Aluno | FT-048 | Aprovado |
| TEL-053 | Gestão de vestibulares e processos seletivos | /acompanhamento/gestao-de-vestibulares-e-processos-seletivos | Todos | FT-049 | Aprovado |
| TEL-054 | Recomendação de oportunidades por etapa escolar | /acompanhamento/recomendacao-de-oportunidades-por-etapa-escolar | Aluno | FT-050 | Aprovado |
| TEL-055 | Definição de objetivos acadêmicos | /acompanhamento/definicao-de-objetivos-academicos | Aluno | FT-051 | Aprovado |
| TEL-056 | Identificação de conhecimentos necessários para cada objetivo | /acompanhamento/identificacao-de-conhecimentos-necessarios-para-cada-objetivo | Aluno | FT-052 | Aprovado |
| TEL-057 | Motor próprio de recomendações educacionais | /acompanhamento/motor-proprio-de-recomendacoes-educacionais | Todos | FT-053 | Aprovado |
| TEL-058 | Biblioteca de recursos educacionais validados | /acompanhamento/biblioteca-de-recursos-educacionais-validados | Todos | FT-054 | Aprovado |
| TEL-059 | Lembretes de inscrições e processos seletivos | /acompanhamento/lembretes-de-inscricoes-e-processos-seletivos | Aluno | FT-055 | Aprovado |
| TEL-060 | Geração personalizada de planos de estudos | /acompanhamento/geracao-personalizada-de-planos-de-estudos | Aluno | FT-056 | Aprovado |
| TEL-061 | Configuração da disponibilidade de estudo | /acompanhamento/configuracao-da-disponibilidade-de-estudo | Aluno | FT-057 | Aprovado |
| TEL-062 | Registro de progresso individual | /acompanhamento/registro-de-progresso-individual | Aluno | FT-058 | Aprovado |
| TEL-063 | Identificação de conteúdos para revisão | /acompanhamento/identificacao-de-conteudos-para-revisao | Aluno | FT-059 | Aprovado |
| TEL-064 | Reorganização do plano de estudos | /acompanhamento/reorganizacao-do-plano-de-estudos | Aluno | FT-060 | Aprovado |
| TEL-065 | Agenda pessoal do estudante | /acompanhamento/agenda-pessoal-do-estudante | Aluno | FT-061 | Aprovado |
| TEL-066 | Diagnóstico de conhecimentos | /acompanhamento/diagnostico-de-conhecimentos | Aluno | FT-062 | Aprovado |
| TEL-067 | Mural de oportunidades profissionais | /acompanhamento/mural-de-oportunidades-profissionais | Aluno | FT-063 | Aprovado |
| TEL-068 | Cadastro e gerenciamento de estágios e cursos | /acompanhamento/cadastro-e-gerenciamento-de-estagios-e-cursos | Todos | FT-064 | Aprovado |
| TEL-069 | Filtragem de oportunidades por elegibilidade | /acompanhamento/filtragem-de-oportunidades-por-elegibilidade | Aluno | FT-065 | Aprovado |
| TEL-070 | Validação e moderação de oportunidades | /acompanhamento/validacao-e-moderacao-de-oportunidades | Todos | FT-066 | Aprovado |
| TEL-071 | Expiração automática de oportunidades | /acompanhamento/expiracao-automatica-de-oportunidades | Todos | FT-067 | Aprovado |
| TEL-072 | Salvamento de oportunidades favoritas | /acompanhamento/salvamento-de-oportunidades-favoritas | Aluno | FT-068 | Aprovado |
| TEL-073 | Explorador de profissões | /acompanhamento/explorador-de-profissoes | Aluno | FT-069 | Aprovado |
| TEL-074 | Gerador de currículo | /acompanhamento/gerador-de-curriculo | Aluno | FT-070 | Aprovado |
| TEL-075 | Relatórios administrativos da instituição | /acompanhamento/relatorios-administrativos-da-instituicao | Todos | FT-071 | Aprovado |
| TEL-076 | Relatórios de atividades e entregas | /acompanhamento/relatorios-de-atividades-e-entregas | Todos | FT-072 | Aprovado |
| TEL-077 | Indicadores de engajamento estudantil | /acompanhamento/indicadores-de-engajamento-estudantil | Todos | FT-073 | Aprovado |
| TEL-078 | Exportação de relatórios em PDF | /acompanhamento/exportacao-de-relatorios-em-pdf | Todos | FT-074 | Aprovado |
| TEL-079 | Exportação de dados em XLSX e CSV | /acompanhamento/exportacao-de-dados-em-xlsx-e-csv | Todos | FT-075 | Aprovado |
| TEL-080 | Indicadores pedagógicos avançados | /acompanhamento/indicadores-pedagogicos-avancados | Todos | FT-076 | Aprovado |
| TEL-081 | Instalação como PWA | /geral/instalacao-como-pwa | Todos | FT-077 | Aprovado |
| TEL-082 | Rascunhos offline e sincronização | /geral/rascunhos-offline-e-sincronizacao | Aluno | FT-078 | Aprovado |
| TEL-083 | Configurações de acessibilidade | /geral/configuracoes-de-acessibilidade | Todos | FT-079 | Aprovado |
| TEL-084 | Temas claro e escuro | /geral/temas-claro-e-escuro | Todos | FT-080 | Aprovado |
| TEL-085 | Personalização por etapa escolar | /geral/personalizacao-por-etapa-escolar | Aluno | FT-081 | Aprovado |
| TEL-086 | Modo de foco | /geral/modo-de-foco | Aluno | FT-082 | Aprovado |
| TEL-087 | Notificações | /notificacoes | Todos | - | Aprovado |
| TEL-088 | Usuários e permissões | /administracao/usuarios | Administrador da escola, Administrador, Gestor | - | Aprovado |
| TEL-089 | Perfil e preferências | /perfil | Todos | - | Aprovado |

## 5. Telas

### TEL-002: Entrar

**Rota:** `/entrar`

**Propósito:** Autenticar o usuário.

**Layout:** Cartão central com logo, campos de e-mail e senha, link de recuperação.

**Componentes:**
- Campo de e-mail
- Campo de senha com mostrar/ocultar
- Botão entrar
- Link esqueci minha senha

**Interações:**
- Enter envia o formulário
- Erro genérico para credenciais inválidas

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-003: Recuperar senha

**Rota:** `/recuperar-senha`

**Propósito:** Enviar link de redefinição de senha.

**Layout:** Cartão central com campo de e-mail.

**Componentes:**
- Campo de e-mail
- Botão enviar

**Interações:**
- Mensagem neutra que não revela se o e-mail existe

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-004: Início

**Rota:** `/`

**Propósito:** Resumo do que exige atenção do usuário conforme o perfil.

**Layout:** Indicadores no topo, pendências e atividade recente abaixo.

**Componentes:**
- Cartões de indicadores
- Lista de pendências
- Atividade recente

**Interações:**
- Cartões levam às listas filtradas

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-005: Gestão de turmas

**Rota:** `/escola-e-turmas/gestao-de-turmas`

**Propósito:** Organizar alunos e professores em turmas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-006: Publicação de atividade

**Rota:** `/atividades/publicacao-de-atividade`

**Propósito:** Publicar atividade com descrição, anexos e prazo para uma ou mais turmas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-007: Entrega de atividade

**Rota:** `/atividades/entrega-de-atividade`

**Propósito:** Permitir que o aluno envie a resposta dentro do prazo.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-008: Correção e devolutiva

**Rota:** `/atividades/correcao-e-devolutiva`

**Propósito:** Registrar nota e comentário na entrega.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-009: Avisos aos responsáveis

**Rota:** `/comunicacao/avisos-aos-responsaveis`

**Propósito:** Notificar responsáveis sobre novas atividades e prazos. -> Vai ser via numero/email deles cadastrado no cadastro do aluno, uma vez que nao tem persona de responsável

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-010: Painel de desempenho

**Rota:** `/acompanhamento/painel-de-desempenho`

**Propósito:** Visualizar entregas e notas por aluno e turma.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-011: Cadastro e solicitação de ingresso de instituições

**Rota:** `/escola-e-turmas/cadastro-e-solicitacao-de-ingresso-de-instituicoes`

**Propósito:** Permitir que instituições solicitem ingresso na plataforma.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-012: Análise e aprovação de instituições

**Rota:** `/escola-e-turmas/analise-e-aprovacao-de-instituicoes`

**Propósito:** Verificar a legitimidade das instituições solicitantes antes de permitir seu ingresso na plataforma.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-013: Gestão de instituições e seus status

**Rota:** `/escola-e-turmas/gestao-de-instituicoes-e-seus-status`

**Propósito:** Controlar o ciclo de funcionamento das instituições.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-014: Configuração de limites operacionais e armazenamento

**Rota:** `/escola-e-turmas/configuracao-de-limites-operacionais-e-armazenamento`

**Propósito:** Garantir a sustentabilidade da infraestrutura gratuita.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-015: Painel de indicadores gerais

**Rota:** `/escola-e-turmas/painel-de-indicadores-gerais`

**Propósito:** Acompanhar a utilização e a saúde operacional da plataforma.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-016: Auditoria e histórico de operações

**Rota:** `/escola-e-turmas/auditoria-e-historico-de-operacoes`

**Propósito:** Garantir rastreabilidade das operações relevantes.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-017: Suporte institucional

**Rota:** `/escola-e-turmas/suporte-institucional`

**Propósito:** Organizar solicitações de suporte das escolas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-018: Autenticação e ativação de contas

**Rota:** `/geral/autenticacao-e-ativacao-de-contas`

**Propósito:** Permitir acesso individual e seguro à plataforma.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-019: Recuperação de acesso

**Rota:** `/escola-e-turmas/recuperacao-de-acesso`

**Propósito:** Restabelecer o acesso de usuários autorizados.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-020: Gestão de usuários e permissões

**Rota:** `/geral/gestao-de-usuarios-e-permissoes`

**Propósito:** Restringir funcionalidades conforme responsabilidades e vínculos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-021: Isolamento de dados entre instituições

**Rota:** `/geral/isolamento-de-dados-entre-instituicoes`

**Propósito:** Impedir acessos indevidos entre escolas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-022: Autenticação multifator para perfis privilegiados

**Rota:** `/geral/autenticacao-multifator-para-perfis-privilegiados`

**Propósito:** Aumentar a proteção das contas administrativas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-023: Gerenciamento e revogação de sessões

**Rota:** `/geral/gerenciamento-e-revogacao-de-sessoes`

**Propósito:** Permitir controle sobre acessos autenticados.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-024: Cadastro e gestão de alunos

**Rota:** `/escola-e-turmas/cadastro-e-gestao-de-alunos`

**Propósito:** Administrar os estudantes vinculados à instituição.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-025: Cadastro e gestão de professores

**Rota:** `/escola-e-turmas/cadastro-e-gestao-de-professores`

**Propósito:** Administrar os profissionais docentes da instituição.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-026: Importação de usuários por planilhas

**Rota:** `/escola-e-turmas/importacao-de-usuarios-por-planilhas`

**Propósito:** Agilizar o cadastro de múltiplos usuários.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-027: Gestão de matrículas e vínculos institucionais

**Rota:** `/escola-e-turmas/gestao-de-matriculas-e-vinculos-institucionais`

**Propósito:** Organizar a situação acadêmica e institucional dos usuários.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-028: Gestão de séries, cursos e períodos letivos

**Rota:** `/escola-e-turmas/gestao-de-series-cursos-e-periodos-letivos`

**Propósito:** Estruturar a organização acadêmica da escola.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-029: Gestão de disciplinas

**Rota:** `/escola-e-turmas/gestao-de-disciplinas`

**Propósito:** Organizar os componentes curriculares da instituição.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-030: Vinculação de professores às turmas e disciplinas

**Rota:** `/escola-e-turmas/vinculacao-de-professores-as-turmas-e-disciplinas`

**Propósito:** Definir a responsabilidade pedagógica dos professores.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-031: Gestão de transferências e desligamentos

**Rota:** `/escola-e-turmas/gestao-de-transferencias-e-desligamentos`

**Propósito:** Administrar mudanças na situação institucional dos usuários.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-032: Mural de comunicados institucionais

**Rota:** `/comunicacao/mural-de-comunicados-institucionais`

**Propósito:** Centralizar as informações oficiais da escola.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-033: Publicação de avisos por disciplina

**Rota:** `/comunicacao/publicacao-de-avisos-por-disciplina`

**Propósito:** Facilitar a comunicação relacionada às aulas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-034: Confirmação de leitura e ciência

**Rota:** `/comunicacao/confirmacao-de-leitura-e-ciencia`

**Propósito:** Medir a efetividade da comunicação escolar.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-035: Central de notificações

**Rota:** `/comunicacao/central-de-notificacoes`

**Propósito:** Reunir acontecimentos relevantes em um único ambiente.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-036: Calendário acadêmico integrado

**Rota:** `/comunicacao/calendario-academico-integrado`

**Propósito:** Centralizar eventos e prazos acadêmicos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-037: Notificações Web Push

**Rota:** `/comunicacao/notificacoes-web-push`

**Propósito:** Avisar usuários sobre acontecimentos relevantes fora da aplicação.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-038: Central de dúvidas pedagógicas

**Rota:** `/comunicacao/central-de-duvidas-pedagogicas`

**Propósito:** Facilitar esclarecimentos relacionados ao aprendizado.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-039: Publicação de materiais didáticos

**Rota:** `/atividades/publicacao-de-materiais-didaticos`

**Propósito:** Disponibilizar conteúdos educacionais aos estudantes.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-040: Central de atividades pendentes

**Rota:** `/atividades/central-de-atividades-pendentes`

**Propósito:** Facilitar a identificação das obrigações escolares.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-041: Gerenciamento de prazos e reenvios

**Rota:** `/atividades/gerenciamento-de-prazos-e-reenvios`

**Propósito:** Controlar prazos e novas tentativas de entrega.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-042: Histórico de entregas e avaliações

**Rota:** `/atividades/historico-de-entregas-e-avaliacoes`

**Propósito:** Preservar os registros das atividades realizadas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-043: Armazenamento e gerenciamento de anexos

**Rota:** `/atividades/armazenamento-e-gerenciamento-de-anexos`

**Propósito:** Permitir utilização segura de arquivos escolares.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-044: Registro de conteúdos trabalhados em aula

**Rota:** `/atividades/registro-de-conteudos-trabalhados-em-aula`

**Propósito:** Identificar os conteúdos efetivamente apresentados aos estudantes.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-045: Cadastro e importação de PTDs

**Rota:** `/acompanhamento/cadastro-e-importacao-de-ptds`

**Propósito:** Digitalizar os planejamentos pedagógicos utilizados pela escola.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-046: Validação e aprovação de PTDs

**Rota:** `/acompanhamento/validacao-e-aprovacao-de-ptds`

**Propósito:** Garantir a confiabilidade dos planejamentos pedagógicos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-047: Versionamento de planejamentos pedagógicos

**Rota:** `/acompanhamento/versionamento-de-planejamentos-pedagogicos`

**Propósito:** Preservar a evolução dos documentos pedagógicos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-048: Gestão da base de conteúdos e competências

**Rota:** `/acompanhamento/gestao-da-base-de-conteudos-e-competencias`

**Propósito:** Construir a base estruturada de conhecimentos do ConneCK.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-049: Mapeamento entre conteúdos escolares e processos seletivos

**Rota:** `/acompanhamento/mapeamento-entre-conteudos-escolares-e-processos-seletivos`

**Propósito:** Relacionar o currículo escolar aos objetivos acadêmicos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-050: Validação de mapeamentos pedagógicos

**Rota:** `/acompanhamento/validacao-de-mapeamentos-pedagogicos`

**Propósito:** Verificar a qualidade das associações entre conteúdos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-051: Acompanhamento do progresso curricular

**Rota:** `/acompanhamento/acompanhamento-do-progresso-curricular`

**Propósito:** Acompanhar a execução dos planejamentos pedagógicos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-052: Central de oportunidades acadêmicas

**Rota:** `/acompanhamento/central-de-oportunidades-academicas`

**Propósito:** Democratizar o acesso às possibilidades educacionais.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-053: Gestão de vestibulares e processos seletivos

**Rota:** `/acompanhamento/gestao-de-vestibulares-e-processos-seletivos`

**Propósito:** Manter informações confiáveis sobre processos seletivos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-054: Recomendação de oportunidades por etapa escolar

**Rota:** `/acompanhamento/recomendacao-de-oportunidades-por-etapa-escolar`

**Propósito:** Apresentar oportunidades adequadas ao momento educacional.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-055: Definição de objetivos acadêmicos

**Rota:** `/acompanhamento/definicao-de-objetivos-academicos`

**Propósito:** Permitir que o estudante estabeleça metas educacionais.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-056: Identificação de conhecimentos necessários para cada objetivo

**Rota:** `/acompanhamento/identificacao-de-conhecimentos-necessarios-para-cada-objetivo`

**Propósito:** Identificar conteúdos relevantes para alcançar objetivos acadêmicos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-057: Motor próprio de recomendações educacionais

**Rota:** `/acompanhamento/motor-proprio-de-recomendacoes-educacionais`

**Propósito:** Gerar recomendações explicáveis sem depender de IA paga.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-058: Biblioteca de recursos educacionais validados

**Rota:** `/acompanhamento/biblioteca-de-recursos-educacionais-validados`

**Propósito:** Facilitar o acesso a materiais gratuitos e confiáveis.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-059: Lembretes de inscrições e processos seletivos

**Rota:** `/acompanhamento/lembretes-de-inscricoes-e-processos-seletivos`

**Propósito:** Ajudar estudantes a não perder prazos importantes.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-060: Geração personalizada de planos de estudos

**Rota:** `/acompanhamento/geracao-personalizada-de-planos-de-estudos`

**Propósito:** Organizar a preparação acadêmica conforme os objetivos individuais.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-061: Configuração da disponibilidade de estudo

**Rota:** `/acompanhamento/configuracao-da-disponibilidade-de-estudo`

**Propósito:** Adequar o planejamento à rotina individual.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-062: Registro de progresso individual

**Rota:** `/acompanhamento/registro-de-progresso-individual`

**Propósito:** Acompanhar a execução do plano de estudos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-063: Identificação de conteúdos para revisão

**Rota:** `/acompanhamento/identificacao-de-conteudos-para-revisao`

**Propósito:** Auxiliar o estudante a reforçar conhecimentos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-064: Reorganização do plano de estudos

**Rota:** `/acompanhamento/reorganizacao-do-plano-de-estudos`

**Propósito:** Adaptar o planejamento às mudanças na rotina.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-065: Agenda pessoal do estudante

**Rota:** `/acompanhamento/agenda-pessoal-do-estudante`

**Propósito:** Organizar compromissos individuais junto à rotina escolar.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-066: Diagnóstico de conhecimentos

**Rota:** `/acompanhamento/diagnostico-de-conhecimentos`

**Propósito:** Auxiliar na identificação de dificuldades e competências.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-067: Mural de oportunidades profissionais

**Rota:** `/acompanhamento/mural-de-oportunidades-profissionais`

**Propósito:** Centralizar oportunidades de desenvolvimento profissional.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-068: Cadastro e gerenciamento de estágios e cursos

**Rota:** `/acompanhamento/cadastro-e-gerenciamento-de-estagios-e-cursos`

**Propósito:** Permitir divulgação organizada de oportunidades profissionais.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-069: Filtragem de oportunidades por elegibilidade

**Rota:** `/acompanhamento/filtragem-de-oportunidades-por-elegibilidade`

**Propósito:** Apresentar oportunidades compatíveis com requisitos objetivos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-070: Validação e moderação de oportunidades

**Rota:** `/acompanhamento/validacao-e-moderacao-de-oportunidades`

**Propósito:** Evitar divulgação de oportunidades inadequadas ou fraudulentas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-071: Expiração automática de oportunidades

**Rota:** `/acompanhamento/expiracao-automatica-de-oportunidades`

**Propósito:** Evitar a divulgação de vagas e inscrições desatualizadas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-072: Salvamento de oportunidades favoritas

**Rota:** `/acompanhamento/salvamento-de-oportunidades-favoritas`

**Propósito:** Facilitar o acompanhamento de oportunidades de interesse.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-073: Explorador de profissões

**Rota:** `/acompanhamento/explorador-de-profissoes`

**Propósito:** Apresentar diferentes possibilidades de carreira.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-074: Gerador de currículo

**Rota:** `/acompanhamento/gerador-de-curriculo`

**Propósito:** Auxiliar estudantes na preparação para oportunidades profissionais.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-075: Relatórios administrativos da instituição

**Rota:** `/acompanhamento/relatorios-administrativos-da-instituicao`

**Propósito:** Acompanhar a organização cadastral e institucional.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-076: Relatórios de atividades e entregas

**Rota:** `/acompanhamento/relatorios-de-atividades-e-entregas`

**Propósito:** Acompanhar a realização das atividades escolares.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-077: Indicadores de engajamento estudantil

**Rota:** `/acompanhamento/indicadores-de-engajamento-estudantil`

**Propósito:** Avaliar a utilização voluntária dos diferenciais educacionais.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-078: Exportação de relatórios em PDF

**Rota:** `/acompanhamento/exportacao-de-relatorios-em-pdf`

**Propósito:** Permitir utilização institucional e acadêmica dos relatórios.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-079: Exportação de dados em XLSX e CSV

**Rota:** `/acompanhamento/exportacao-de-dados-em-xlsx-e-csv`

**Propósito:** Permitir análise e portabilidade de informações autorizadas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-080: Indicadores pedagógicos avançados

**Rota:** `/acompanhamento/indicadores-pedagogicos-avancados`

**Propósito:** Ampliar a capacidade de análise pedagógica.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-081: Instalação como PWA

**Rota:** `/geral/instalacao-como-pwa`

**Propósito:** Disponibilizar uma experiência instalável sem custos de lojas.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-082: Rascunhos offline e sincronização

**Rota:** `/geral/rascunhos-offline-e-sincronizacao`

**Propósito:** Evitar perda de atividades durante interrupções de conexão.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-083: Configurações de acessibilidade

**Rota:** `/geral/configuracoes-de-acessibilidade`

**Propósito:** Adaptar a experiência às necessidades de diferentes usuários.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-084: Temas claro e escuro

**Rota:** `/geral/temas-claro-e-escuro`

**Propósito:** Permitir personalização visual mantendo a identidade ConneCK.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-085: Personalização por etapa escolar

**Rota:** `/geral/personalizacao-por-etapa-escolar`

**Propósito:** Adaptar a experiência ao momento de formação do estudante.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-086: Modo de foco

**Rota:** `/geral/modo-de-foco`

**Propósito:** Reduzir distrações durante atividades e estudos.

**Layout:** Lista com filtros e ação primária; detalhe ou formulário em painel ou página dedicada.

**Componentes:**
- Cabeçalho com título e ação primária
- Filtros
- Lista ou tabela
- Formulário com validação em linha

**Interações:**
- Confirmação em ações destrutivas
- Toast de sucesso após salvar

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-087: Notificações

**Rota:** `/notificacoes`

**Propósito:** Central de avisos com marcação de lidas e preferências.

**Layout:** Lista cronológica agrupada por dia.

**Componentes:**
- Lista de notificações
- Filtro lidas/não lidas
- Preferências

**Interações:**
- Clicar leva ao item relacionado

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-088: Usuários e permissões

**Rota:** `/administracao/usuarios`

**Propósito:** Gerenciar usuários, convites e perfis.

**Layout:** Tabela de usuários com filtro por perfil e ação de convite.

**Componentes:**
- Tabela
- Modal de convite
- Seletor de perfil

**Interações:**
- Desativar exige confirmação

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

### TEL-089: Perfil e preferências

**Rota:** `/perfil`

**Propósito:** Dados do usuário, senha e preferências.

**Layout:** Formulário em seções.

**Componentes:**
- Dados pessoais
- Alterar senha
- Preferências de notificação

**Interações:**
_Não definido._

| Estado | Comportamento |
| --- | --- |
| Carregando | Skeleton com a estrutura da tela. |
| Vazio | Mensagem explicativa com ação para criar o primeiro item. |
| Erro | Aviso com descrição do problema e botão tentar novamente. |
| Responsivo | Layout em coluna única abaixo de 768 px. |

## 6. Componentes

- Botão (primário, secundário, perigo, fantasma)
- Campo de texto, área de texto, seleção, data
- Tabela com ordenação e paginação
- Cartão
- Modal e gaveta lateral
- Toast
- Badge de status
- Skeleton
- Estado vazio
- Abas
- Breadcrumb
- Menu de usuário

## 7. Padrões de interação

Confirmação para ações destrutivas, desfazer quando possível, salvamento explícito em formulários longos, atalhos de teclado nas ações frequentes e feedback imediato de cada ação.

## 8. Microanimações

Transições de 150 a 250 ms com easing suave em hover, abertura de modais e troca de abas. Animações respeitam prefers-reduced-motion.

## 9. Acessibilidade

WCAG 2.2 AA: contraste mínimo de 4,5:1 em textos, foco visível, navegação completa por teclado, rótulos em todos os campos, mensagens de erro associadas ao campo, textos alternativos e alvos de toque de pelo menos 44 px.

## 10. Responsividade

Desktop como prioridade, layout fluido de 360 px a 1920 px, tabelas viram cartões abaixo de 768 px.

## 11. Comportamento de carregamento

Skeletons que reproduzem o layout final em listas e detalhes; botões exibem estado de carregamento e ficam desabilitados durante o envio; carregamentos acima de 10 s exibem mensagem de progresso.

## 12. Estados vazios

Todo estado vazio explica o que aparecerá ali e oferece a ação para criar o primeiro item, sem dados fictícios.

## 13. Tratamento de erros

Erros de validação aparecem junto ao campo; erros de rede exibem aviso com opção de tentar novamente; erros de permissão explicam o motivo; nenhuma ação falha silenciosamente.

## 14. Aplicação da identidade visual

Aplicar os tokens de identity/design-tokens.json. Tipografia: Inter (títulos) e Sora (textos). Raio base: 22 px. Estilo de componentes: Componentes reutilizáveis, minimalistas e responsivos, com hierarquia visual clara, espaçamentos consistentes e superfícies neutras. Utilizar bordas discretas, estados interativos bem definidos e azul como destaque funcional. Garantir consistência entre os ambientes administrativos, pedagógicos e estudantis, respeitando os temas claro e escuro.
