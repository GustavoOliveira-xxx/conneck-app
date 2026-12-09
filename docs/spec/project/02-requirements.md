# Requisitos: ConneCK

> Documento da fase 02 (Descoberta e requisitos). Cada requisito possui identificador único e status de aprovação.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


Legenda de status: **Aprovado** (decisão validada pelo responsável), **Rascunho** (registrado, ainda não validado), **Sugerido** (proposto pelo sistema ou pela IA, não é requisito aprovado), **Exige validação** (precisa de confirmação explícita), **Descartado** (fora do projeto).

## 1. Resumo

| Tipo | Total | Aprovados | Pendentes de aprovação |
| --- | --- | --- | --- |
| Requisitos funcionais (RF) | 0 | 0 | 0 |
| Requisitos não funcionais (RNF) | 1 | 1 | 0 |
| Regras de negócio (RN) | 0 | 0 | 0 |
| Requisitos de segurança (RS) | 1 | 1 | 0 |
| Requisitos de acessibilidade (RA) | 1 | 1 | 0 |
| Integrações (RI) | 0 | 0 | 0 |
| Restrições (RC) | 0 | 0 | 0 |

## 2. Requisitos funcionais (RF)

_Não definido._

## 3. Requisitos não funcionais (RNF)

| ID | Requisito | Prioridade | Status | Origem |
| --- | --- | --- | --- | --- |
| RNF-001 | Isolamento de dados entre escolas. | P0 | Aprovado | Template |

#### RNF-001: Isolamento de dados entre escolas.

**Justificativa:** Sugerido pelo template Aplicativo educacional.

## 4. Regras de negócio (RN)

_Não definido._

## 5. Requisitos de segurança (RS)

| ID | Requisito | Prioridade | Status | Origem |
| --- | --- | --- | --- | --- |
| RS-001 | Dados de menores tratados com consentimento do responsável e acesso restrito (LGPD art. 14). | P0 | Aprovado | Template |

#### RS-001: Dados de menores tratados com consentimento do responsável e acesso restrito (LGPD art. 14).

**Justificativa:** Sugerido pelo template Aplicativo educacional.

## 6. Requisitos de acessibilidade (RA)

| ID | Requisito | Prioridade | Status | Origem |
| --- | --- | --- | --- | --- |
| RA-001 | Interface com contraste AA, fonte legível e navegação por teclado. | P1 | Aprovado | Template |

#### RA-001: Interface com contraste AA, fonte legível e navegação por teclado.

**Justificativa:** Sugerido pelo template Aplicativo educacional.

## 7. Integrações (RI)

_Não definido._

## 8. Restrições (RC)

_Não definido._

## 9. Perfis de usuário e permissões

### PER-01: Administrador da escola (Aprovado)

Configura escola, turmas e usuários.

**Pode:**
- Gerenciar turmas
- Gerenciar usuários

### PER-02: Professor (Aprovado)

Publica e corrige atividades.

**Pode:**
- Publicar atividades
- Corrigir entregas

### PER-03: Aluno (Aprovado)

Realiza e entrega atividades.

**Pode:**
- Ver atividades
- Enviar entregas

### PER-04: Responsável (Aprovado)

Acompanha o aluno.

**Pode:**
- Ver atividades e notas do aluno vinculado

### PER-05: Administrador (Aprovado)

**Pode:**
_Não definido._

### PER-07: Diretor (Aprovado)

**Pode:**
_Não definido._

### PER-08: Prestador de serviço (Aprovado)

**Pode:**
_Não definido._

### PER-09: Atendente (Aprovado)

**Pode:**
_Não definido._

### PER-10: Desenvolvedor integrador (Aprovado)

**Pode:**
_Não definido._

### PER-11: Vendedor (Aprovado)

**Pode:**
_Não definido._

### PER-12: Colaborador (Aprovado)

**Pode:**
_Não definido._

### PER-13: Gestor (Aprovado)

**Pode:**
_Não definido._

### PER-14: Visitante (Aprovado)

**Pode:**
_Não definido._

### PER-15: Profissional de saúde (Aprovado)

**Pode:**
_Não definido._

### PER-16: Cliente (Aprovado)

**Pode:**
_Não definido._

### PER-17: Fornecedor (Aprovado)

**Pode:**
_Não definido._

### PER-18: Instrutor (Aprovado)

**Pode:**
_Não definido._

## 10. Jornadas dos usuários

_Não definido._

## 11. Casos de uso

_Não definido._

## 12. Restrições gerais

- # Restrições e requisitos legais, contratuais e técnicos

## 1. Prazo

O ConneCK está sendo desenvolvido como um potencial Trabalho de Conclusão de Curso (TCC) para 2027, no curso de Informática para Internet da Etec.

A plataforma deverá possuir uma versão funcional, estável, documentada e demonstrável antes da apresentação acadêmica.

O desenvolvimento deverá considerar:

- Início do planejamento em dezembro de 2026.
- Desenvolvimento progressivo durante 2027.
- Conclusão das funcionalidades essenciais antes do período final de preparação do TCC.
- Reserva de tempo para testes, correções, documentação acadêmica e apresentação.
- Priorização das funcionalidades essenciais em relação às expansões futuras.

A data definitiva de entrega deverá respeitar o calendário oficial da instituição de ensino.

## 2. Orçamento

O orçamento adicional do projeto será obrigatoriamente de **R$ 0,00** durante o desenvolvimento e a apresentação do TCC.

As únicas despesas existentes serão as assinaturas de inteligência artificial já contratadas pelo desenvolvedor:

- ChatGPT Plus.
- Claude Pro.
- Google AI Pro.

Não haverá contratação adicional de:

- Hospedagem paga.
- Bancos de dados pagos.
- Serviços pagos de armazenamento.
- APIs comerciais.
- Créditos de inteligência artificial.
- Domínios personalizados.
- Licenças comerciais de software.
- Contas de desenvolvedor para publicação em lojas de aplicativos.
- Serviços pagos de monitoramento.
- Ferramentas pagas de desenvolvimento ou testes.

Caso uma funcionalidade exija despesas adicionais, deverá ser encontrada uma alternativa gratuita, realizada uma simplificação ou adiada sua implementação.

Nenhum serviço deverá possuir mecanismos de cobrança automática habilitados sem autorização expressa do desenvolvedor.

## 3. Equipe

O desenvolvimento será inicialmente individual, conduzido pelo idealizador do projeto, com auxílio das ferramentas de inteligência artificial disponíveis.

Não deverá existir dependência obrigatória de profissionais contratados, equipes externas ou serviços especializados pagos.

A arquitetura e os processos deverão considerar a capacidade de uma única pessoa para desenvolver, testar, documentar, administrar e manter a aplicação.

As ferramentas de inteligência artificial serão utilizadas como apoio à engenharia de requisitos, pesquisa, desenvolvimento, revisão de código, testes e documentação.

A responsabilidade pelas decisões e pela validação do produto permanecerá com o desenvolvedor.

## 4. Restrições legais

Por se tratar de uma plataforma educacional destinada também a crianças e adolescentes, deverão ser consideradas as seguintes normas brasileiras:

- **Lei nº 13.709/2018: Lei Geral de Proteção de Dados Pessoais (LGPD):** proteção de dados pessoais, minimização da coleta, transparência, segurança e direitos dos titulares.
- **Lei nº 8.069/1990: Estatuto da Criança e do Adolescente (ECA):** proteção integral e respeito aos direitos de crianças e adolescentes.
- **Lei nº 15.211/2025: Estatuto Digital da Criança e do Adolescente (ECA Digital):** proteção de menores em ambientes digitais, considerando também sua regulamentação vigente.
- **Lei nº 12.965/2014: Marco Civil da Internet:** princípios, direitos e deveres relacionados à utilização da internet.
- **Lei nº 13.146/2015: Lei Brasileira de Inclusão:** promoção da acessibilidade e inclusão das pessoas com deficiência.
- **Lei nº 9.610/1998: Lei de Direitos Autorais:** respeito à propriedade intelectual dos materiais didáticos, documentos, imagens e demais conteúdos utilizados.

A aplicação deverá considerar também as normas educacionais aplicáveis e as regras internas das instituições participantes.

O melhor interesse da criança e do adolescente deverá prevalecer sobre interesses comerciais, administrativos ou tecnológicos.

Durante o desenvolvimento e a apresentação acadêmica, deverão ser utilizados dados fictícios.

Qualquer implantação com estudantes reais dependerá de autorização institucional, avaliação jurídica, definição das responsabilidades pelo tratamento de dados e atendimento às exigências legais aplicáveis.

## 5. Restrições contratuais e institucionais

Inicialmente, não haverá contratos comerciais, cobrança de assinaturas ou licenciamento pago.

Caso uma instituição participe de um projeto-piloto real, deverão ser estabelecidas condições claras referentes a:

- Responsabilidades da Conscious Knowledge e da instituição.
- Finalidades do tratamento de dados.
- Permissões de acesso.
- Utilização dos materiais escolares.
- Segurança das informações.
- Retenção e exclusão de dados.
- Procedimentos de encerramento da utilização da plataforma.
- Atendimento a incidentes de segurança.
- Limitações técnicas e operacionais.
- Disponibilidade do serviço.

A plataforma deverá respeitar os termos de utilização, as licenças e os limites dos serviços gratuitos utilizados em sua infraestrutura.

O ConneCK não deverá ser apresentado como substituto oficial dos sistemas de escrituração, documentação ou gestão acadêmica obrigatória das instituições.

## 6. Restrições técnicas

A aplicação deverá priorizar:

- Tecnologias gratuitas e de código aberto.
- Arquitetura de manutenção simples.
- Desenvolvimento modular.
- Banco de dados relacional.
- Isolamento de dados entre instituições.
- Controle de acesso baseado em funções e permissões.
- Validação de permissões no backend.
- Interfaces responsivas e acessíveis.
- Distribuição como Progressive Web App (PWA).
- Funcionamento offline parcial.
- Utilização eficiente de memória, processamento e armazenamento.
- Portabilidade entre provedores de infraestrutura.
- Possibilidade de execução local.
- Versionamento de código por meio do Git e GitHub.
- Documentação técnica atualizada.

Existe preferência inicial pela utilização de Java, Spring Boot, React, TypeScript e PostgreSQL, sem impedir a avaliação de alternativas tecnológicas devidamente justificadas.

Não deverão ser adotados microsserviços, infraestrutura distribuída ou outras soluções de elevada complexidade sem necessidade comprovada.

## 7. Segurança

Serão requisitos fundamentais:

- Criptografia das conexões.
- Armazenamento seguro de senhas.
- Autenticação multifator para perfis privilegiados.
- Proteção de dados pessoais.
- Isolamento entre instituições.
- Controle de acesso aos arquivos.
- Validação de dados e arquivos enviados.
- Registros de auditoria.
- Proteção contra acessos indevidos.
- Gerenciamento e revogação de sessões.
- Limitação de requisições abusivas.
- Proteção das credenciais e segredos da aplicação.
- Procedimentos de backup e restauração.

As recomendações do OWASP deverão ser utilizadas como referência para o desenvolvimento e a validação da segurança.

Nenhum dado pessoal real, segredo de produção ou credencial deverá ser incluído em repositórios públicos ou enviado indiscriminadamente às ferramentas de inteligência artificial.

## 8. Acessibilidade

O projeto deverá adotar as diretrizes WCAG 2.2, nível AA, como meta técnica de acessibilidade.

Deverão ser considerados leitores de tela, navegação por teclado, contraste adequado, ampliação de textos, linguagem clara, redução de movimentos e interfaces adequadas às diferentes etapas escolares.

Os testes de acessibilidade deverão utilizar ferramentas gratuitas.

## 9. Dimensionamento e infraestrutura

O dimensionamento inicial deverá considerar:

- Até 3 instituições.
- Até 300 alunos.
- Até 30 professores.
- Até 10 profissionais da Secretaria e Coordenação.
- 1 Administrador CK.
- Até 341 usuários cadastrados.
- Pico estimado de 50 usuários simultâneos.
- Meta de validação em testes de carga de até 100 usuários simultâneos.

Esses valores são estimativas de planejamento e deverão ser validados conforme a capacidade real da infraestrutura gratuita.

O Administrador CK deverá possuir mecanismos para limitar a expansão, o armazenamento e a utilização dos recursos.

Caso os limites gratuitos sejam atingidos, a plataforma deverá restringir novas operações que consumam recursos adicionais, sem comprometer a integridade dos dados existentes e sem gerar cobranças.

## 10. Restrições de inteligência artificial

O produto não deverá depender de inteligência artificial generativa para executar suas funcionalidades essenciais.

As recomendações acadêmicas, os planos de estudos e os relacionamentos pedagógicos deverão funcionar inicialmente por meio de algoritmos próprios, regras de negócio e bases de conhecimentos estruturadas.

Não haverá custo adicional por utilização de inteligência artificial dentro do produto.

## 11. Restrições de escopo

A primeira versão deverá priorizar a comunicação escolar, as atividades, a organização acadêmica, os planejamentos pedagógicos, a orientação educacional e as oportunidades profissionais.

Não deverão fazer parte do MVP:

- Sistemas de cobrança e assinaturas.
- Publicidade comercial.
- Aplicativos nativos independentes.
- Chamadas de áudio e vídeo.
- Chat privado entre usuários.
- Hospedagem própria de vídeos.
- Sistemas completos de recrutamento.
- Gestão financeira escolar.
- Folha de pagamento.
- Integrações externas pagas.
- Inteligência artificial generativa obrigatória.
- Sistemas avançados de Business Intelligence.

## 12. Critério para tomada de decisões

Todas as decisões deverão considerar, nesta ordem:

1. Segurança e proteção dos estudantes.
2. Utilidade educacional.
3. Viabilidade financeira sem custos adicionais.
4. Viabilidade de desenvolvimento individual.
5. Cumprimento do prazo acadêmico.
6. Qualidade e facilidade de manutenção.
7. Possibilidade de expansão futura.

A visão de longo prazo do ConneCK não deverá comprometer a conclusão de uma primeira versão funcional, segura e adequada à realidade do TCC.

## 13. Dependências

_Não definido._

## 14. Rastreabilidade

| Requisito | Funcionalidades | Perfis |
| --- | --- | --- |
| RS-001 | - | - |
| RNF-001 | - | - |
| RA-001 | - | - |
