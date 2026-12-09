# AGENTS.md: ConneCK

Instruções para agentes de programação (Codex e agentes genéricos). Compatível com o formato AGENTS.md; valide particularidades da ferramenta utilizada.

## Contexto mínimo

- Produto: ConneCK

- Tipo: Plataforma educacional web e mobile

- Arquitetura:  Monólito modular com arquitetura cliente-servidor (API REST + SPA), organização interna por domínios de negócio e suporte multi-institucional. Frontend e backend separados logicamente, com possibilidade de publicação conjunta para simplificar a infraestrutura.

## Regras

- Leia a documentação em `project/` e `identity/` antes de escrever código. Comece por README.md.
- Não invente requisitos. Se algo não estiver especificado, pare e pergunte ou registre a dúvida.
- Não ignore a documentação nem substitua decisões com status Aprovado sem autorização explícita.
- Não crie funcionalidades fora do escopo silenciosamente. Itens Sugeridos não são requisitos aprovados.
- Não utilize dados simulados como se fossem dados reais. Seeds só em ambiente de desenvolvimento e identificados.
- Não deixe botões, links ou rotas sem funcionamento.
- Não considere uma tarefa concluída sem testes passando e critérios de aceitação verificados.
- Registre mudanças relevantes de comportamento ou arquitetura na documentação e na seção de decisões.
- Nunca exponha segredos: use variáveis de ambiente e mantenha .env fora do repositório.
- Não descaracterize logotipos ou personagens: use somente os arquivos de `identity/references/`.

## Ordem de leitura

1. README.md
2. project/01-project-vision.md
3. project/02-requirements.md
4. project/03-product-scope.md
5. project/04-architecture.md e 05-technology-stack.md
6. project/06-data-model.md
7. project/07-ux-ui-specification.md e identity/
8. project/08-business-rules-and-flows.md
9. ai-agents/TASKS.md

## Convenções

- Commits pequenos, um por tarefa, mencionando o ID da tarefa (ex.: T-012).
- Testes junto com o código da tarefa.
- Erros padronizados e mensagens em português brasileiro na interface.
- Nenhuma chave de API no código ou no frontend.

## Validação antes de entregar

- Lint, typecheck e testes passando.
- Critérios de aceitação da funcionalidade verificados.
- Estados de carregamento, vazio e erro implementados.
- Documentação atualizada se o comportamento mudou.
