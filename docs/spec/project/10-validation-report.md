# Relatório de validação: ConneCK

> Documento da fase 09 (Validação). Auditoria automática da especificação. O projeto só é considerado totalmente especificado sem pendências críticas.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


## 1. Resultado

| Indicador | Valor |
| --- | --- |
| Pontuação de qualidade | 31/100 |
| Pendências críticas | 2 |
| Pendências altas | 3 |
| Pendências médias | 15 |
| Pendências baixas | 4 |
| Pronto para desenvolvimento | Não |

> **A especificação ainda não está pronta.** Resolva as pendências críticas e altas antes de iniciar a implementação.

## 2. Pendências

| ID | Severidade | Categoria | Pendência | Sugestão |
| --- | --- | --- | --- | --- |
| AUD-002 | Crítica | Contradição | O produto foi descrito como gratuito e também com cobrança. Esclareça se haverá um plano gratuito com recursos pagos (freemium) ou se a cobrança é de terceiros. | Resolva a contradição e registre a resolução. |
| AUD-003 | Crítica | Contradição | Uso offline e atualização em tempo real foram citados juntos. Defina quais dados são sincronizados depois e como conflitos serão resolvidos. | Resolva a contradição e registre a resolução. |
| AUD-004 | Alta | Requisitos | Nenhum requisito funcional registrado. | - |
| AUD-018 | Alta | Critérios de aceitação | Funcionalidade FT-050 "Recomendação de oportunidades por etapa escolar" sem critérios de aceitação. | Escreva critérios verificáveis (Dado/Quando/Então). |
| AUD-020 | Alta | Planejamento | Roadmap de desenvolvimento não gerado. | - |
| AUD-005 | Média | Perfis | Perfil "Administrador" sem permissões definidas. | - |
| AUD-006 | Média | Perfis | Perfil "Diretor" sem permissões definidas. | - |
| AUD-007 | Média | Perfis | Perfil "Prestador de serviço" sem permissões definidas. | - |
| AUD-008 | Média | Perfis | Perfil "Atendente" sem permissões definidas. | - |
| AUD-009 | Média | Perfis | Perfil "Desenvolvedor integrador" sem permissões definidas. | - |
| AUD-010 | Média | Perfis | Perfil "Vendedor" sem permissões definidas. | - |
| AUD-011 | Média | Perfis | Perfil "Colaborador" sem permissões definidas. | - |
| AUD-012 | Média | Perfis | Perfil "Gestor" sem permissões definidas. | - |
| AUD-013 | Média | Perfis | Perfil "Visitante" sem permissões definidas. | - |
| AUD-014 | Média | Perfis | Perfil "Profissional de saúde" sem permissões definidas. | - |
| AUD-015 | Média | Perfis | Perfil "Cliente" sem permissões definidas. | - |
| AUD-016 | Média | Perfis | Perfil "Fornecedor" sem permissões definidas. | - |
| AUD-017 | Média | Perfis | Perfil "Instrutor" sem permissões definidas. | - |
| AUD-021 | Média | Planejamento | Estratégia de testes não definida. | - |
| AUD-023 | Média | Identidade visual | Personagem "Mr. ConneCK" sem imagens de referência. | Envie referências para que a IA não descaracterize o personagem. |
| AUD-001 | Baixa | Visão | Resultado esperado não definido. | Preencha na Visão geral ou responda à pergunta correspondente na Descoberta. |
| AUD-019 | Baixa | UX/UI | Tela TEL-001 sem todos os estados (carregamento, vazio, erro). | - |
| AUD-022 | Baixa | Identidade visual | Identidade visual ainda não aprovada. | - |
| AUD-024 | Baixa | Identidade visual | Personagem "Mr. ConneCK" sem aplicações permitidas definidas. | - |

## 3. Contradições em aberto

- CTR-free-vs-paid: O produto foi descrito como gratuito e também com cobrança. Esclareça se haverá um plano gratuito com recursos pagos (freemium) ou se a cobrança é de terceiros.
- CTR-offline-vs-realtime: Uso offline e atualização em tempo real foram citados juntos. Defina quais dados são sincronizados depois e como conflitos serão resolvidos.

## 4. Decisões não aprovadas

_Nenhuma._
