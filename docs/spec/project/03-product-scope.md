# Escopo do produto: ConneCK

> Documento da fase 03 (Escopo e funcionalidades). Organiza o produto em módulos e define o recorte de cada entrega.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


## 1. Classificação de prioridade

| Prioridade | Significado |
| --- | --- |
| P0 | Indispensável: sem ela o produto não cumpre seu objetivo. |
| P1 | Importante: agrega valor significativo, mas o produto funciona sem ela. |
| P2 | Complementar: melhora a experiência. |
| P3 | Futura possibilidade: registrada para avaliação posterior. |

## 2. Módulos

| ID | Módulo | Descrição | Funcionalidades |
| --- | --- | --- | --- |
| MOD-01 | Escola e turmas | Estrutura da escola, turmas e matrículas. | 17 |
| MOD-02 | Atividades | Publicação, entrega e correção. | 9 |
| MOD-03 | Acompanhamento | Desempenho e frequência. | 37 |
| MOD-04 | Comunicação | Avisos e notificações. | 8 |
| - | Sem módulo | Funcionalidades ainda não associadas a um módulo. | 11 |

## 3. Recorte de entregas

### MVP (75)

| ID | Funcionalidade | Módulo | Prioridade | Complexidade | Status |
| --- | --- | --- | --- | --- | --- |
| FT-001 | Gestão de turmas | Escola e turmas | P0 | M | Aprovado |
| FT-002 | Publicação de atividade | Atividades | P0 | M | Aprovado |
| FT-003 | Entrega de atividade | Atividades | P0 | M | Aprovado |
| FT-007 | Cadastro e solicitação de ingresso de instituições | Escola e turmas | P0 | M | Aprovado |
| FT-008 | Análise e aprovação de instituições | Escola e turmas | P0 | M | Aprovado |
| FT-009 | Gestão de instituições e seus status | Escola e turmas | P0 | M | Aprovado |
| FT-012 | Auditoria e histórico de operações | Escola e turmas | P0 | L | Aprovado |
| FT-014 | Autenticação e ativação de contas | Sem módulo | P0 | L | Aprovado |
| FT-015 | Recuperação de acesso | Escola e turmas | P0 | M | Aprovado |
| FT-016 | Gestão de usuários e permissões | Sem módulo | P0 | L | Aprovado |
| FT-017 | Isolamento de dados entre instituições | Sem módulo | P0 | L | Aprovado |
| FT-018 | Autenticação multifator para perfis privilegiados | Sem módulo | P0 | M | Aprovado |
| FT-019 | Gerenciamento e revogação de sessões | Sem módulo | P0 | M | Aprovado |
| FT-020 | Cadastro e gestão de alunos | Escola e turmas | P0 | M | Aprovado |
| FT-021 | Cadastro e gestão de professores | Escola e turmas | P0 | M | Aprovado |
| FT-022 | Importação de usuários por planilhas | Escola e turmas | P0 | L | Aprovado |
| FT-023 | Gestão de matrículas e vínculos institucionais | Escola e turmas | P0 | M | Aprovado |
| FT-024 | Gestão de séries, cursos e períodos letivos | Escola e turmas | P0 | M | Aprovado |
| FT-025 | Gestão de disciplinas | Escola e turmas | P0 | M | Aprovado |
| FT-026 | Vinculação de professores às turmas e disciplinas | Escola e turmas | P0 | M | Aprovado |
| FT-029 | Publicação de avisos por disciplina | Comunicação | P0 | S | Aprovado |
| FT-030 | Confirmação de leitura e ciência | Comunicação | P0 | M | Aprovado |
| FT-031 | Central de notificações | Comunicação | P0 | M | Aprovado |
| FT-032 | Calendário acadêmico integrado | Comunicação | P0 | M | Aprovado |
| FT-035 | Publicação de materiais didáticos | Atividades | P0 | M | Aprovado |
| FT-036 | Central de atividades pendentes | Atividades | P0 | M | Aprovado |
| FT-037 | Gerenciamento de prazos e reenvios | Atividades | P0 | M | Aprovado |
| FT-039 | Armazenamento e gerenciamento de anexos | Atividades | P0 | L | Aprovado |
| FT-040 | Registro de conteúdos trabalhados em aula | Atividades | P0 | M | Aprovado |
| FT-041 | Cadastro e importação de PTDs | Acompanhamento | P0 | L | Aprovado |
| FT-042 | Validação e aprovação de PTDs | Acompanhamento | P0 | M | Aprovado |
| FT-044 | Gestão da base de conteúdos e competências | Acompanhamento | P0 | L | Aprovado |
| FT-045 | Mapeamento entre conteúdos escolares e processos seletivos | Acompanhamento | P0 | L | Aprovado |
| FT-046 | Validação de mapeamentos pedagógicos | Acompanhamento | P0 | M | Aprovado |
| FT-048 | Central de oportunidades acadêmicas | Acompanhamento | P0 | M | Aprovado |
| FT-049 | Gestão de vestibulares e processos seletivos | Acompanhamento | P0 | L | Aprovado |
| FT-050 | Recomendação de oportunidades por etapa escolar | Acompanhamento | P0 | M | Aprovado |
| FT-051 | Definição de objetivos acadêmicos | Acompanhamento | P0 | M | Aprovado |
| FT-052 | Identificação de conhecimentos necessários para cada objetivo | Acompanhamento | P0 | L | Aprovado |
| FT-053 | Motor próprio de recomendações educacionais | Acompanhamento | P0 | L | Aprovado |
| FT-056 | Geração personalizada de planos de estudos | Acompanhamento | P0 | L | Aprovado |
| FT-057 | Configuração da disponibilidade de estudo | Acompanhamento | P0 | S | Aprovado |
| FT-058 | Registro de progresso individual | Acompanhamento | P0 | M | Aprovado |
| FT-059 | Identificação de conteúdos para revisão | Acompanhamento | P0 | M | Aprovado |
| FT-063 | Mural de oportunidades profissionais | Acompanhamento | P0 | M | Aprovado |
| FT-064 | Cadastro e gerenciamento de estágios e cursos | Acompanhamento | P0 | M | Aprovado |
| FT-065 | Filtragem de oportunidades por elegibilidade | Acompanhamento | P0 | M | Aprovado |
| FT-066 | Validação e moderação de oportunidades | Acompanhamento | P0 | M | Aprovado |
| FT-067 | Expiração automática de oportunidades | Acompanhamento | P0 | M | Aprovado |
| FT-077 | Instalação como PWA | Sem módulo | P0 | M | Aprovado |
| FT-079 | Configurações de acessibilidade | Sem módulo | P0 | M | Aprovado |
| FT-081 | Personalização por etapa escolar | Sem módulo | P0 | M | Aprovado |
| FT-004 | Correção e devolutiva | Atividades | P1 | M | Aprovado |
| FT-010 | Configuração de limites operacionais e armazenamento | Escola e turmas | P1 | M | Aprovado |
| FT-011 | Painel de indicadores gerais | Escola e turmas | P1 | M | Aprovado |
| FT-027 | Gestão de transferências e desligamentos | Escola e turmas | P1 | M | Aprovado |
| FT-028 | Mural de comunicados institucionais | Comunicação | P1 | M | Aprovado |
| FT-033 | Notificações Web Push | Comunicação | P1 | L | Aprovado |
| FT-038 | Histórico de entregas e avaliações | Atividades | P1 | M | Aprovado |
| FT-043 | Versionamento de planejamentos pedagógicos | Acompanhamento | P1 | M | Aprovado |
| FT-047 | Acompanhamento do progresso curricular | Acompanhamento | P1 | M | Aprovado |
| FT-054 | Biblioteca de recursos educacionais validados | Acompanhamento | P1 | M | Aprovado |
| FT-055 | Lembretes de inscrições e processos seletivos | Acompanhamento | P1 | M | Aprovado |
| FT-060 | Reorganização do plano de estudos | Acompanhamento | P1 | L | Aprovado |
| FT-061 | Agenda pessoal do estudante | Acompanhamento | P1 | M | Aprovado |
| FT-062 | Diagnóstico de conhecimentos | Acompanhamento | P1 | L | Aprovado |
| FT-068 | Salvamento de oportunidades favoritas | Acompanhamento | P1 | S | Aprovado |
| FT-071 | Relatórios administrativos da instituição | Acompanhamento | P1 | M | Aprovado |
| FT-072 | Relatórios de atividades e entregas | Acompanhamento | P1 | M | Aprovado |
| FT-073 | Indicadores de engajamento estudantil | Acompanhamento | P1 | M | Aprovado |
| FT-074 | Exportação de relatórios em PDF | Acompanhamento | P1 | M | Aprovado |
| FT-075 | Exportação de dados em XLSX e CSV | Acompanhamento | P1 | M | Aprovado |
| FT-078 | Rascunhos offline e sincronização | Sem módulo | P1 | L | Aprovado |
| FT-080 | Temas claro e escuro | Sem módulo | P1 | M | Aprovado |
| FT-034 | Central de dúvidas pedagógicas | Comunicação | P2 | M | Aprovado |

### Versão posterior (7)

| ID | Funcionalidade | Módulo | Prioridade | Complexidade | Status |
| --- | --- | --- | --- | --- | --- |
| FT-005 | Avisos aos responsáveis | Comunicação | P1 | M | Aprovado |
| FT-006 | Painel de desempenho | Acompanhamento | P2 | M | Aprovado |
| FT-013 | Suporte institucional | Escola e turmas | P2 | M | Aprovado |
| FT-069 | Explorador de profissões | Acompanhamento | P2 | M | Aprovado |
| FT-070 | Gerador de currículo | Acompanhamento | P2 | M | Aprovado |
| FT-076 | Indicadores pedagógicos avançados | Acompanhamento | P2 | L | Aprovado |
| FT-082 | Modo de foco | Sem módulo | P2 | S | Aprovado |

### Funcionalidades futuras (0)

_Não definido._

## 4. Detalhamento por módulo

## Módulo: Escola e turmas

Estrutura da escola, turmas e matrículas.

### FT-001: Gestão de turmas

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Administrador da escola |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Organizar alunos e professores em turmas.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- Dado que Administrador da escola está autenticado e tem permissão, quando executa "Gestão de turmas" com dados válidos, então a operação é concluída e o resultado é exibido.
- Dado dados inválidos ou incompletos, quando Administrador da escola tenta executar "Gestão de turmas", então o sistema informa os campos com problema e não persiste nada.
- Dado um usuário sem permissão, quando tenta executar "Gestão de turmas", então recebe acesso negado.

### FT-007: Cadastro e solicitação de ingresso de instituições

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Representante autorizado da escola |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir que instituições solicitem ingresso na plataforma.

**Descrição:** Disponibilizar formulário público com dados institucionais, identificação do representante e documentação necessária. A solicitação deverá permanecer pendente até análise da CK, sem liberar acesso ao ambiente escolar.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- Uma solicitação válida recebe protocolo e status pendente; dados obrigatórios são validados; a CK recebe notificação; nenhum ambiente escolar é liberado antes da aprovação.

### FT-008: Análise e aprovação de instituições

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Verificar a legitimidade das instituições solicitantes antes de permitir seu ingresso na plataforma.

**Descrição:** Permitir que o Administrador CK analise as solicitações de ingresso e as documentações institucionais, podendo aprovar, recusar ou solicitar correções. Somente instituições aprovadas poderão ativar seus ambientes escolares.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O Administrador CK consegue consultar solicitações pendentes. 2. É possível aprovar, recusar ou solicitar correções. 3. Recusas e solicitações de correção exigem justificativa. 4. O solicitante é informado sobre a decisão. 5. Somente instituições aprovadas podem ativar seus ambientes. 6. Todas as decisões são registradas no histórico de auditoria.

### FT-009: Gestão de instituições e seus status

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Controlar o ciclo de funcionamento das instituições.

**Descrição:** Consultar, atualizar, suspender, reativar e desativar instituições, preservando seus registros conforme as políticas de retenção.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Instituições suspensas não executam operações não autorizadas. 2. Alterações de status são auditadas. 3. Dados não são eliminados automaticamente.

### FT-010: Configuração de limites operacionais e armazenamento

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Administrador CK |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Garantir a sustentabilidade da infraestrutura gratuita.

**Descrição:** Configurar cotas de instituições, usuários e arquivos, monitorar utilização e restringir operações que ultrapassem os limites permitidos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Limites são configuráveis. 2. Operações excedentes são impedidas com mensagem clara. 3. Nenhuma cobrança automática é gerada.

### FT-011: Painel de indicadores gerais

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Administrador CK |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Acompanhar a utilização e a saúde operacional da plataforma.

**Descrição:** Apresentar indicadores consolidados de instituições, usuários ativos, engajamento, oportunidades, armazenamento e funcionamento.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Indicadores possuem período de referência. 2. Dados são agregados. 3. Informações privadas dos alunos não são expostas.

### FT-012: Auditoria e histórico de operações

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Garantir rastreabilidade das operações relevantes.

**Descrição:** Registrar alterações de permissões, aprovações, mudanças cadastrais, exportações sensíveis e eventos de segurança com autoria e contexto.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Registros incluem ator, operação, horário e resultado. 2. Usuários comuns não podem modificá-los. 3. Informações sensíveis são minimizadas.

### FT-013: Suporte institucional

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Administrador CK |
| Prioridade | P2 Complementar |
| Complexidade estimada | M |
| Entrega | Versão posterior |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Organizar solicitações de suporte das escolas.

**Descrição:** Permitir abertura, acompanhamento, resposta e encerramento de chamados institucionais.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Chamados possuem status e histórico. 2. Somente participantes autorizados podem consultar suas informações.

### FT-015: Recuperação de acesso

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Todos os usuários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Restabelecer o acesso de usuários autorizados.

**Descrição:** Permitir recuperação por canal previamente verificado ou procedimento institucional seguro, utilizando credenciais temporárias de uso único.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O usuário redefine sua senha sem exposição da senha anterior. 2. Códigos expiram. 3. Tentativas excessivas são limitadas.

### FT-020: Cadastro e gestão de alunos

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Secretaria |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Administrar os estudantes vinculados à instituição.

**Descrição:** Cadastrar, consultar, atualizar e desativar alunos utilizando somente informações necessárias, sem exigir CPF ou documentos pessoais desnecessários.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Cadastros válidos são vinculados à escola. 2. Duplicidades são tratadas. 3. Alunos desligados perdem os acessos institucionais.

### FT-021: Cadastro e gestão de professores

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Secretaria |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Administrar os profissionais docentes da instituição.

**Descrição:** Cadastrar professores, gerenciar seus acessos e manter o histórico de vínculos profissionais.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Professores recebem acessos individuais. 2. Registros duplicados são tratados. 3. Desligamentos revogam permissões.

### FT-022: Importação de usuários por planilhas

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Secretaria |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Agilizar o cadastro de múltiplos usuários.

**Descrição:** Importar alunos e professores por modelos CSV ou XLSX, com prévia, validação de campos, identificação de duplicidades e relatório de inconsistências.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. A importação permite prévia antes da confirmação. 2. Registros inválidos são identificados. 3. O reprocessamento não cria duplicidades.

### FT-023: Gestão de matrículas e vínculos institucionais

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Secretaria |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Organizar a situação acadêmica e institucional dos usuários.

**Descrição:** Gerenciar matrículas e vínculos entre contas, instituições, turmas e períodos letivos, preservando o histórico necessário.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Matrículas válidas concedem os acessos correspondentes. 2. Encerramentos revogam permissões. 3. Vínculos anteriores permanecem registrados.

### FT-024: Gestão de séries, cursos e períodos letivos

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Secretaria |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Estruturar a organização acadêmica da escola.

**Descrição:** Cadastrar etapas de ensino, séries, cursos, anos, semestres e períodos letivos conforme a estrutura institucional.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. A escola pode configurar sua estrutura. 2. Turmas são associadas a períodos válidos. 3. Encerramentos preservam o histórico acadêmico.

### FT-025: Gestão de disciplinas

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Coordenação |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Organizar os componentes curriculares da instituição.

**Descrição:** Cadastrar disciplinas, associá-las a cursos, séries e turmas e controlar sua situação em cada período letivo.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Disciplinas podem ser vinculadas à estrutura escolar. 2. Apenas disciplinas válidas ficam disponíveis para novos vínculos.

### FT-026: Vinculação de professores às turmas e disciplinas

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Coordenação |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Definir a responsabilidade pedagógica dos professores.

**Descrição:** Associar professores às turmas e disciplinas em que atuarão, utilizando esses vínculos para delimitar suas permissões.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O professor acessa somente os ambientes autorizados. 2. Alterações de vínculo atualizam permissões. 3. O histórico é preservado.

### FT-027: Gestão de transferências e desligamentos

| Campo | Valor |
| --- | --- |
| Módulo | Escola e turmas |
| Usuário responsável | Secretaria |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Administrar mudanças na situação institucional dos usuários.

**Descrição:** Registrar transferências, conclusões, mudanças de turma e desligamentos, revogando acessos que deixarem de ser necessários.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Os vínculos anteriores são encerrados corretamente. 2. O histórico é preservado. 3. Não ocorre acesso indevido aos dados da escola anterior.

## Módulo: Atividades

Publicação, entrega e correção.

### FT-002: Publicação de atividade

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Professor |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Publicar atividade com descrição, anexos e prazo para uma ou mais turmas.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- Apenas alunos das turmas selecionadas visualizam a atividade.
- Atividades com prazo vencido aparecem como atrasadas.

### FT-003: Entrega de atividade

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir que o aluno envie a resposta dentro do prazo.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
- FT-001 Gestão de turmas
- FT-002 Publicação de atividade

**Critérios de aceitação:**
- Dado que Aluno está autenticado e tem permissão, quando executa "Entrega de atividade" com dados válidos, então a operação é concluída e o resultado é exibido.
- Dado dados inválidos ou incompletos, quando Aluno tenta executar "Entrega de atividade", então o sistema informa os campos com problema e não persiste nada.
- Dado um usuário sem permissão, quando tenta executar "Entrega de atividade", então recebe acesso negado.

### FT-004: Correção e devolutiva

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Professor |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Registrar nota e comentário na entrega.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- Dado que Professor está autenticado e tem permissão, quando executa "Correção e devolutiva" com dados válidos, então a operação é concluída e o resultado é exibido.
- Dado dados inválidos ou incompletos, quando Professor tenta executar "Correção e devolutiva", então o sistema informa os campos com problema e não persiste nada.
- Dado um usuário sem permissão, quando tenta executar "Correção e devolutiva", então recebe acesso negado.

### FT-035: Publicação de materiais didáticos

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Professor |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Disponibilizar conteúdos educacionais aos estudantes.

**Descrição:** Publicar textos, documentos, apresentações e links em disciplinas vinculadas, respeitando cotas e formatos permitidos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Materiais válidos ficam disponíveis à turma correta. 2. Arquivos privados exigem autorização. 3. Publicações podem ser atualizadas ou arquivadas.

### FT-036: Central de atividades pendentes

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Facilitar a identificação das obrigações escolares.

**Descrição:** Reunir atividades de todas as disciplinas, indicando prazos, pendências, entregas, atrasos e correções.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O aluno visualiza somente suas atividades. 2. Os status correspondem às entregas reais. 3. Atividades podem ser filtradas por disciplina e prazo.

### FT-037: Gerenciamento de prazos e reenvios

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Professor |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Controlar prazos e novas tentativas de entrega.

**Descrição:** Permitir configurar prazos, aceitar entregas atrasadas e autorizar correções ou reenvios conforme as regras da atividade.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O servidor aplica os prazos. 2. Reenvios autorizados mantêm histórico. 3. Alunos são notificados sobre alterações relevantes.

### FT-038: Histórico de entregas e avaliações

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Professor e Aluno |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Preservar os registros das atividades realizadas.

**Descrição:** Disponibilizar histórico de entregas, versões, correções, notas e feedbacks conforme as permissões pedagógicas.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Cada entrega possui data, versão e situação. 2. Alterações relevantes são rastreáveis. 3. Alunos não acessam registros privados de colegas.

### FT-039: Armazenamento e gerenciamento de anexos

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Professor e Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir utilização segura de arquivos escolares.

**Descrição:** Implementar upload, download e gerenciamento de arquivos privados, com validação de formato, tamanho, cotas e retenção.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Arquivos inválidos são recusados. 2. Somente usuários autorizados acessam anexos. 3. Vídeos utilizam links externos no MVP. 4. Cotas são respeitadas.

### FT-040: Registro de conteúdos trabalhados em aula

| Campo | Valor |
| --- | --- |
| Módulo | Atividades |
| Usuário responsável | Professor |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Identificar os conteúdos efetivamente apresentados aos estudantes.

**Descrição:** Registrar conteúdos e competências trabalhados em cada turma e disciplina, relacionando-os aos planejamentos pedagógicos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Registros possuem data, turma e conteúdo. 2. Somente professores vinculados podem alterá-los. 3. Conteúdo apresentado não equivale automaticamente a conhecimento dominado.

## Módulo: Acompanhamento

Desempenho e frequência.

### FT-006: Painel de desempenho

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Professor |
| Prioridade | P2 Complementar |
| Complexidade estimada | M |
| Entrega | Versão posterior |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Visualizar entregas e notas por aluno e turma.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- Dado que Professor está autenticado e tem permissão, quando executa "Painel de desempenho" com dados válidos, então a operação é concluída e o resultado é exibido.
- Dado dados inválidos ou incompletos, quando Professor tenta executar "Painel de desempenho", então o sistema informa os campos com problema e não persiste nada.
- Dado um usuário sem permissão, quando tenta executar "Painel de desempenho", então recebe acesso negado.

### FT-041: Cadastro e importação de PTDs

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Professor e Coordenação |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Digitalizar os planejamentos pedagógicos utilizados pela escola.

**Descrição:** Permitir anexar PTDs e cadastrar seus conteúdos de maneira estruturada, sem exigir interpretação automática de documentos por IA.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O planejamento é vinculado à disciplina e ao período. 2. Conteúdos podem ser registrados. 3. Documentos respeitam permissões e cotas.

### FT-042: Validação e aprovação de PTDs

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Coordenação |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Garantir a confiabilidade dos planejamentos pedagógicos.

**Descrição:** Analisar PTDs enviados por professores, permitindo aprovação, recusa ou solicitação de ajustes com justificativa.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Somente versões aprovadas alimentam oficialmente as recomendações. 2. Professores recebem a decisão. 3. O processo possui histórico.

### FT-043: Versionamento de planejamentos pedagógicos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Professor e Coordenação |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Preservar a evolução dos documentos pedagógicos.

**Descrição:** Manter versões dos PTDs e permitir atualização sem substituir indevidamente a última versão aprovada.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Versões possuem autoria e data. 2. Uma versão pendente não invalida automaticamente a anterior. 3. Versões históricas podem ser consultadas por usuários autorizados.

### FT-044: Gestão da base de conteúdos e competências

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Construir a base estruturada de conhecimentos do ConneCK.

**Descrição:** Cadastrar disciplinas, assuntos, competências, habilidades e seus relacionamentos, registrando fontes e revisões.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Conteúdos possuem identificação e classificação. 2. Alterações são rastreáveis. 3. Registros inconsistentes não são publicados como válidos.

### FT-045: Mapeamento entre conteúdos escolares e processos seletivos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Coordenação e Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Relacionar o currículo escolar aos objetivos acadêmicos.

**Descrição:** Associar conteúdos dos PTDs às competências e conhecimentos exigidos por processos seletivos cadastrados.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Um conteúdo pode possuir múltiplos relacionamentos. 2. Associações registram origem e status. 3. Os mapeamentos podem ser utilizados pelo motor de recomendações após validação.

### FT-046: Validação de mapeamentos pedagógicos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Coordenação e Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Verificar a qualidade das associações entre conteúdos.

**Descrição:** Permitir revisar, aprovar, corrigir e desativar mapeamentos institucionais ou globais conforme a responsabilidade de cada perfil.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Mapeamentos pendentes ou recusados não geram recomendações oficiais. 2. Decisões são justificadas e registradas.

### FT-047: Acompanhamento do progresso curricular

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Coordenação |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Acompanhar a execução dos planejamentos pedagógicos.

**Descrição:** Apresentar conteúdos previstos e conteúdos efetivamente trabalhados por disciplina, turma e período.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Indicadores utilizam registros reais dos professores. 2. O painel diferencia conteúdo planejado de conteúdo trabalhado.

### FT-048: Central de oportunidades acadêmicas

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Democratizar o acesso às possibilidades educacionais.

**Descrição:** Disponibilizar informações sobre escolas técnicas, Institutos Federais, universidades, bolsas e processos seletivos compatíveis com a etapa escolar.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Oportunidades apresentam fonte, requisitos e informações relevantes. 2. Registros expirados são identificados. 3. O aluno pode explorar opções compatíveis.

### FT-049: Gestão de vestibulares e processos seletivos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Manter informações confiáveis sobre processos seletivos.

**Descrição:** Cadastrar processos seletivos, instituições, requisitos, etapas, prazos, conteúdos exigidos e fontes oficiais.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Processos possuem fonte verificável e data de atualização. 2. Informações podem ser corrigidas. 3. Prazos encerrados não são divulgados como abertos.

### FT-050: Recomendação de oportunidades por etapa escolar

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Apresentar oportunidades adequadas ao momento educacional.

**Descrição:** Utilizar regras de etapa escolar, elegibilidade e interesses para recomendar possibilidades acadêmicas sem limitar indevidamente a exploração.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
_Pendente: definir critérios verificáveis antes da implementação._

### FT-051: Definição de objetivos acadêmicos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir que o estudante estabeleça metas educacionais.

**Descrição:** Permitir selecionar processos seletivos ou outros objetivos, registrar prioridades e atualizar suas escolhas.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Objetivos podem ser criados, alterados ou encerrados. 2. Registros são privados por padrão. 3. Mudanças são refletidas no planejamento.

### FT-052: Identificação de conhecimentos necessários para cada objetivo

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Identificar conteúdos relevantes para alcançar objetivos acadêmicos.

**Descrição:** Comparar conteúdos exigidos pelo objetivo com o currículo trabalhado e os conhecimentos declarados ou demonstrados pelo estudante.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O sistema diferencia conteúdo trabalhado, dominado e pendente. 2. Apresenta relações validadas. 3. Não inventa associações sem base cadastrada.

### FT-053: Motor próprio de recomendações educacionais

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Sistema |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Gerar recomendações explicáveis sem depender de IA paga.

**Descrição:** Processar regras, objetivos, competências, conteúdos e progresso para recomendar estudos e oportunidades relevantes.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Resultados são reproduzíveis para os mesmos dados e regras. 2. Recomendações possuem justificativa. 3. Inconsistências podem ser corrigidas. 4. Nenhuma API paga é necessária.

### FT-054: Biblioteca de recursos educacionais validados

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Administrador CK e Coordenação |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Facilitar o acesso a materiais gratuitos e confiáveis.

**Descrição:** Cadastrar e organizar recursos educacionais por assunto, competência, etapa escolar e finalidade, priorizando fontes oficiais ou verificadas.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Recursos possuem fonte e classificação. 2. Materiais podem ser desativados. 3. Recomendações utilizam apenas registros válidos.

### FT-055: Lembretes de inscrições e processos seletivos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Ajudar estudantes a não perder prazos importantes.

**Descrição:** Gerar lembretes internos para processos seletivos acompanhados pelo estudante, considerando prazos cadastrados e preferências.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Lembretes respeitam preferências. 2. Prazos alterados atualizam notificações. 3. Processos encerrados não geram lembretes incorretos.

### FT-056: Geração personalizada de planos de estudos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Organizar a preparação acadêmica conforme os objetivos individuais.

**Descrição:** Gerar um plano de estudos utilizando conteúdos validados, disponibilidade, prioridades, prazos e necessidades de revisão, por meio de algoritmos próprios.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O plano respeita o tempo informado. 2. Conteúdos correspondem ao objetivo. 3. O estudante pode editar a organização proposta. 4. Não há dependência de IA externa.

### FT-057: Configuração da disponibilidade de estudo

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | S |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Adequar o planejamento à rotina individual.

**Descrição:** Permitir registrar dias disponíveis, duração das sessões e preferências de estudo.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. A disponibilidade pode ser atualizada. 2. Horários inválidos são rejeitados. 3. O planejamento não excede a disponibilidade sem autorização do aluno.

### FT-058: Registro de progresso individual

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Acompanhar a execução do plano de estudos.

**Descrição:** Permitir registrar sessões concluídas, conteúdos estudados, dificuldades e progresso em relação aos objetivos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O estudante atualiza seu progresso. 2. Indicadores refletem os registros. 3. Informações pessoais permanecem privadas por padrão.

### FT-059: Identificação de conteúdos para revisão

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Auxiliar o estudante a reforçar conhecimentos.

**Descrição:** Identificar assuntos que precisam de revisão com base no progresso, nas dificuldades declaradas e no planejamento.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Conteúdos de revisão possuem justificativa. 2. O aluno pode ajustar prioridades. 3. O sistema não presume domínio sem evidência.

### FT-060: Reorganização do plano de estudos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P1 Importante |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Adaptar o planejamento às mudanças na rotina.

**Descrição:** Recalcular sessões futuras considerando novas disponibilidades, alterações de objetivos e conteúdos pendentes, sem perder o histórico realizado.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O plano pode ser recalculado. 2. Sessões concluídas são preservadas. 3. Mudanças não excedem a disponibilidade configurada.

### FT-061: Agenda pessoal do estudante

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Organizar compromissos individuais junto à rotina escolar.

**Descrição:** Permitir criar, editar e excluir compromissos privados, sessões de estudo e lembretes, integrados visualmente ao calendário acadêmico.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Compromissos pessoais são privados. 2. Não alteram eventos oficiais da escola. 3. O estudante pode gerenciá-los livremente.

### FT-062: Diagnóstico de conhecimentos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P1 Importante |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Auxiliar na identificação de dificuldades e competências.

**Descrição:** Disponibilizar avaliações diagnósticas de finalidade formativa, utilizando questões previamente cadastradas e critérios verificáveis.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Resultados alimentam sugestões de estudo. 2. Não produzem notas escolares oficiais. 3. Não restringem automaticamente oportunidades.

### FT-063: Mural de oportunidades profissionais

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Centralizar oportunidades de desenvolvimento profissional.

**Descrição:** Apresentar estágios, aprendizagem profissional, cursos e outras oportunidades publicadas pela escola ou CK.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Publicações válidas apresentam requisitos, fonte e prazo. 2. O aluno acessa os canais oficiais. 3. Recrutadores não recebem acesso aos seus dados.

### FT-064: Cadastro e gerenciamento de estágios e cursos

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Secretaria, Coordenação e Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir divulgação organizada de oportunidades profissionais.

**Descrição:** Cadastrar e atualizar vagas, cursos e programas, incluindo organização responsável, modalidade, localização, requisitos e canal de candidatura.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Campos essenciais são validados. 2. Publicações respeitam a abrangência autorizada. 3. Responsáveis podem encerrar oportunidades.

### FT-065: Filtragem de oportunidades por elegibilidade

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Apresentar oportunidades compatíveis com requisitos objetivos.

**Descrição:** Filtrar oportunidades conforme idade quando necessária, etapa escolar, curso e requisitos cadastrados, sem decisões discriminatórias.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O sistema diferencia oportunidades elegíveis e não elegíveis. 2. Explica incompatibilidades. 3. Não garante contratação ou aprovação.

### FT-066: Validação e moderação de oportunidades

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Administrador CK |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Evitar divulgação de oportunidades inadequadas ou fraudulentas.

**Descrição:** Validar publicações globais e moderar oportunidades institucionais, verificando fontes, requisitos e adequação ao público.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Oportunidades globais não são publicadas antes da validação. 2. Recusas exigem justificativa. 3. Conteúdo inadequado pode ser retirado.

### FT-067: Expiração automática de oportunidades

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Sistema |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Evitar a divulgação de vagas e inscrições desatualizadas.

**Descrição:** Encerrar automaticamente oportunidades com prazo expirado e permitir encerramento antecipado pelos responsáveis autorizados.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Oportunidades encerradas deixam a listagem ativa. 2. Alterações são registradas. 3. Links antigos não são apresentados como vagas disponíveis.

### FT-068: Salvamento de oportunidades favoritas

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P1 Importante |
| Complexidade estimada | S |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Facilitar o acompanhamento de oportunidades de interesse.

**Descrição:** Aluno

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Favoritos são privados. 2. O aluno pode removê-los. 3. Oportunidades encerradas aparecem identificadas como indisponíveis.

### FT-069: Explorador de profissões

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P2 Complementar |
| Complexidade estimada | M |
| Entrega | Versão posterior |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Apresentar diferentes possibilidades de carreira.

**Descrição:** Disponibilizar informações verificáveis sobre profissões, áreas de atuação, formação e competências, sem determinar uma carreira obrigatória.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Informações possuem fontes. 2. Alunos podem explorar diferentes áreas. 3. Recomendações não restringem escolhas.

### FT-070: Gerador de currículo

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Aluno |
| Prioridade | P2 Complementar |
| Complexidade estimada | M |
| Entrega | Versão posterior |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Auxiliar estudantes na preparação para oportunidades profissionais.

**Descrição:** Permitir elaborar currículos simples utilizando informações fornecidas voluntariamente e exportá-los em PDF.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O estudante pode editar e exportar seu currículo. 2. Dados são privados. 3. Nenhuma empresa recebe informações automaticamente.

### FT-071: Relatórios administrativos da instituição

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Secretaria |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Acompanhar a organização cadastral e institucional.

**Descrição:** Gerar relatórios de usuários, matrículas, turmas, situação das contas e vínculos por período e filtros relevantes.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Relatórios respeitam o isolamento institucional. 2. Apresentam dados consistentes. 3. Filtros alteram corretamente os resultados.

### FT-072: Relatórios de atividades e entregas

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Professor e Coordenação |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Acompanhar a realização das atividades escolares.

**Descrição:** Apresentar entregas no prazo, atrasadas, não realizadas e pendentes de correção por turma, disciplina e período.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Indicadores possuem critérios documentados. 2. Professores consultam somente seus vínculos. 3. A Coordenação acessa os dados pedagógicos autorizados.

### FT-073: Indicadores de engajamento estudantil

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Administrador CK e Coordenação |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Avaliar a utilização voluntária dos diferenciais educacionais.

**Descrição:** Medir usuários ativos e utilização das funcionalidades de orientação, oportunidades e planejamento pessoal por períodos definidos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O indicador distingue atividades obrigatórias de uso voluntário. 2. Dados são agregados. 3. Registros privados não são expostos.

### FT-074: Exportação de relatórios em PDF

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Gestores autorizados |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir utilização institucional e acadêmica dos relatórios.

**Descrição:** Gerar documentos PDF com identificação, período, filtros, indicadores e data de geração.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. PDF corresponde ao relatório filtrado. 2. Respeita permissões. 3. Exportações sensíveis são auditadas.

### FT-075: Exportação de dados em XLSX e CSV

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Gestores autorizados |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir análise e portabilidade de informações autorizadas.

**Descrição:** Exportar relatórios e dados institucionais nos formatos XLSX e CSV, mantendo filtros e restrições de acesso.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Arquivos possuem colunas identificadas. 2. Dados correspondem aos filtros. 3. Informações não autorizadas são excluídas da exportação.

### FT-076: Indicadores pedagógicos avançados

| Campo | Valor |
| --- | --- |
| Módulo | Acompanhamento |
| Usuário responsável | Coordenação |
| Prioridade | P2 Complementar |
| Complexidade estimada | L |
| Entrega | Versão posterior |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Ampliar a capacidade de análise pedagógica.

**Descrição:** Permitir comparações entre períodos e indicadores mais detalhados de participação, desempenho e cobertura curricular.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Comparações utilizam períodos equivalentes. 2. Resultados não classificam automaticamente alunos. 3. Informações individuais permanecem protegidas.

## Módulo: Comunicação

Avisos e notificações.

### FT-005: Avisos aos responsáveis

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Sistema |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | Versão posterior |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Notificar responsáveis sobre novas atividades e prazos. -> Vai ser via numero/email deles cadastrado no cadastro do aluno, uma vez que nao tem persona de responsável

**Descrição:** Notificar responsáveis sobre novas atividades e prazos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- Dado que Sistema está autenticado e tem permissão, quando executa "Avisos aos responsáveis" com dados válidos, então a operação é concluída e o resultado é exibido.
- Dado dados inválidos ou incompletos, quando Sistema tenta executar "Avisos aos responsáveis", então o sistema informa os campos com problema e não persiste nada.
- Dado um usuário sem permissão, quando tenta executar "Avisos aos responsáveis", então recebe acesso negado.

### FT-028: Mural de comunicados institucionais

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Secretaria e Coordenação |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Centralizar as informações oficiais da escola.

**Descrição:** Publicar comunicados sobre feriados, suspensões, reuniões, eventos e alterações institucionais, com seleção do público destinatário.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Comunicados são exibidos somente ao público autorizado. 2. Possuem autoria, data e prioridade. 3. Alterações relevantes geram notificações.

### FT-029: Publicação de avisos por disciplina

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Professor |
| Prioridade | P0 Indispensável |
| Complexidade estimada | S |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Facilitar a comunicação relacionada às aulas.

**Descrição:** Permitir que professores publiquem avisos destinados às suas disciplinas e turmas, incluindo orientações e alterações de prazos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Somente professores vinculados publicam avisos. 2. Destinatários recebem notificações. 3. Autoria e histórico são preservados.

### FT-030: Confirmação de leitura e ciência

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Aluno e usuários destinatários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Medir a efetividade da comunicação escolar.

**Descrição:** Registrar a visualização de comunicados e permitir confirmação explícita de ciência quando exigida pelo publicador.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Visualização e confirmação são diferenciadas. 2. Registros não são duplicados. 3. Gestores autorizados consultam indicadores de alcance.

### FT-031: Central de notificações

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Todos os usuários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Reunir acontecimentos relevantes em um único ambiente.

**Descrição:** Disponibilizar notificações internas sobre comunicados, atividades, entregas, aprovações, prazos e oportunidades conforme o perfil.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Notificações respeitam permissões. 2. Possuem estados de leitura e direcionamento ao conteúdo correspondente. 3. Funcionam sem e-mail ou push.

### FT-032: Calendário acadêmico integrado

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Todos os usuários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Centralizar eventos e prazos acadêmicos.

**Descrição:** Reunir provas, atividades, feriados, eventos e compromissos institucionais, incluindo alterações e cancelamentos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Eventos são exibidos aos destinatários corretos. 2. Mudanças atualizam o calendário. 3. Prazos mantêm consistência com as atividades.

### FT-033: Notificações Web Push

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Todos os usuários |
| Prioridade | P1 Importante |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Avisar usuários sobre acontecimentos relevantes fora da aplicação.

**Descrição:** Enviar notificações push mediante autorização do dispositivo, priorizando comunicados importantes e lembretes. O recurso será complementar e não impedirá a conclusão do MVP.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O envio respeita preferências e permissões. 2. Dados sensíveis não são expostos. 3. A central interna funciona independentemente do push.

### FT-034: Central de dúvidas pedagógicas

| Campo | Valor |
| --- | --- |
| Módulo | Comunicação |
| Usuário responsável | Professor e Aluno |
| Prioridade | P2 Complementar |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Facilitar esclarecimentos relacionados ao aprendizado.

**Descrição:** Permitir perguntas e respostas contextualizadas em atividades ou disciplinas, sem criar um chat privado irrestrito.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Somente membros autorizados participam. 2. Respostas permanecem vinculadas ao contexto. 3. Existe moderação e histórico.

## Módulo: Sem módulo

Funcionalidades ainda não associadas a um módulo.

### FT-014: Autenticação e ativação de contas

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Todos os usuários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir acesso individual e seguro à plataforma.

**Descrição:** Implementar primeiro acesso, ativação de contas e login por e-mail ou identificador institucional e senha. Não permitir cadastro independente de alunos e professores.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- Implementar primeiro acesso, ativação de contas e login por e-mail ou identificador institucional e senha. Não permitir cadastro independente de alunos e professores.

### FT-016: Gestão de usuários e permissões

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Administrador CK e Secretaria |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Restringir funcionalidades conforme responsabilidades e vínculos.

**Descrição:** Gerenciar papéis, permissões individuais e vínculos institucionais, permitindo acúmulo autorizado de funções.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O backend valida permissões. 2. Usuários não podem elevar os próprios privilégios. 3. Alterações são registradas em auditoria.

### FT-017: Isolamento de dados entre instituições

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Sistema |
| Prioridade | P0 Indispensável |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Impedir acessos indevidos entre escolas.

**Descrição:** Aplicar isolamento institucional em consultas, alterações, arquivos, notificações e relatórios, incluindo proteção adicional no banco de dados.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Testes comprovam que usuários de uma escola não acessam dados de outra. 2. Tentativas não autorizadas são bloqueadas.

### FT-018: Autenticação multifator para perfis privilegiados

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Administrador CK, Secretaria e Coordenação |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Aumentar a proteção das contas administrativas.

**Descrição:** Exigir segundo fator de autenticação para contas privilegiadas, preferencialmente por TOTP, sem depender de serviços pagos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O acesso privilegiado exige segundo fator válido. 2. Existem procedimentos seguros de recuperação. 3. Operações de configuração são auditadas.

### FT-019: Gerenciamento e revogação de sessões

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Todos os usuários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir controle sobre acessos autenticados.

**Descrição:** Gerenciar sessões, expiração, logout e revogação de acessos após desligamentos ou alterações de segurança.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Sessões revogadas perdem acesso. 2. Logout remove credenciais locais. 3. Mudanças de vínculo são respeitadas pelo backend.

### FT-077: Instalação como PWA

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Todos os usuários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Disponibilizar uma experiência instalável sem custos de lojas.

**Descrição:** Configurar a aplicação web responsiva como PWA, permitindo instalação nos dispositivos compatíveis.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. A aplicação possui manifesto, ícones e configuração adequada. 2. Funciona em navegadores compatíveis. 3. Instalação não exige publicação em lojas.

### FT-078: Rascunhos offline e sincronização

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Aluno |
| Prioridade | P1 Importante |
| Complexidade estimada | L |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Evitar perda de atividades durante interrupções de conexão.

**Descrição:** Salvar respostas e alterações localmente e sincronizá-las após o restabelecimento da conexão, com tratamento de conflitos.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Rascunhos permanecem disponíveis após interrupções. 2. Sincronizações não duplicam entregas. 3. Uma atividade só é considerada entregue após confirmação do servidor.

### FT-079: Configurações de acessibilidade

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Todos os usuários |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Adaptar a experiência às necessidades de diferentes usuários.

**Descrição:** Disponibilizar preferências de contraste, tamanho de texto, espaçamento e redução de movimentos, complementando a acessibilidade nativa da interface.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. Preferências são persistidas. 2. Operações essenciais funcionam por teclado e leitores de tela. 3. Configurações não exigem diagnóstico médico.

### FT-080: Temas claro e escuro

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Todos os usuários |
| Prioridade | P1 Importante |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Permitir personalização visual mantendo a identidade ConneCK.

**Descrição:** Disponibilizar temas claro, escuro e preferência do sistema, utilizando preto, branco e azul como base da identidade visual.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O tema selecionado permanece salvo. 2. Ambos os temas mantêm contraste adequado. 3. Componentes permanecem legíveis.

### FT-081: Personalização por etapa escolar

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Aluno |
| Prioridade | P0 Indispensável |
| Complexidade estimada | M |
| Entrega | MVP |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Adaptar a experiência ao momento de formação do estudante.

**Descrição:** Personalizar linguagem, apresentação de funcionalidades e oportunidades conforme a etapa escolar, sem restringir injustificadamente o acesso educacional.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. A experiência utiliza a etapa escolar validada pela instituição. 2. Oportunidades respeitam elegibilidade. 3. A estrutura permite expansão para outras séries.

### FT-082: Modo de foco

| Campo | Valor |
| --- | --- |
| Módulo | Sem módulo |
| Usuário responsável | Aluno |
| Prioridade | P2 Complementar |
| Complexidade estimada | S |
| Entrega | Versão posterior |
| Status | Aprovado |
| Requisitos relacionados | - |

**Objetivo:** Reduzir distrações durante atividades e estudos.

**Descrição:** Disponibilizar uma apresentação simplificada que oculte elementos não essenciais durante sessões de estudo.

**Regras:**
_Não definido._

**Entradas:**
_Não definido._

**Processamento:**
_Não definido._

**Saídas:**
_Não definido._

**Dependências:**
_Nenhuma._

**Critérios de aceitação:**
- 1. O modo pode ser ativado e desativado livremente. 2. Conteúdos essenciais permanecem acessíveis. 3. Preferências de acessibilidade são preservadas.

## 5. Fora do escopo

_Nenhuma funcionalidade descartada._
