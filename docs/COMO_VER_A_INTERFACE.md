# Como ver a interface do ConneCK

Este guia mostra como ver o ConneCK com dados de demonstração e navegar pelos cinco perfis: online, pelo Render, sem instalar nada, ou no seu computador, com Docker.

## Online, pelo Render

1. Entre em [dashboard.render.com](https://dashboard.render.com) e clique em **New > Blueprint**.
2. Escolha o repositório `conneck-app`. Se ele não aparecer, clique em **Configure GitHub** e libere o acesso do Render a esse repositório.
3. O Render lê o arquivo `render.yaml` e mostra o serviço `conneck`. Em `DEMO_PASSWORD`, digite a senha que as contas de demonstração vão usar.
4. Clique em **Deploy Blueprint**. A primeira publicação leva de 5 a 10 minutos.
5. Abra o endereço que aparece no topo do serviço, algo como `https://conneck.onrender.com`, e entre com as contas da tabela da seção 5 abaixo, usando a senha que você definiu.

Como funciona:

- Cada push na `main` publica a nova versão automaticamente.
- No plano gratuito o serviço dorme após 15 minutos sem acesso. O primeiro acesso depois disso leva cerca de 1 minuto.
- O banco roda dentro do próprio serviço (`infra/render`). Sempre que o serviço reinicia ou é publicado de novo, a escola de demonstração é recriada do zero. Para guardar dados de verdade, crie um PostgreSQL no Render e preencha `DB_URL`, `DB_OWNER_USER`, `DB_OWNER_PASSWORD`, `DB_APP_USER` e `DB_APP_PASSWORD` nas variáveis do serviço.

## No seu computador, com Docker

### 1. Instale o necessário

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows, macOS ou Linux). Depois de instalar, abra o Docker Desktop e espere ele indicar que está rodando.
- [Git](https://git-scm.com/downloads).

Não é preciso instalar Java, Node nem PostgreSQL: o Docker cuida de tudo.

### 2. Baixe o projeto

```bash
git clone https://github.com/GustavoOliveira-xxx/conneck-app.git
```

```bash
cd conneck-app
```

### 3. Ative os dados de demonstração

Crie um arquivo chamado `.env` na pasta `conneck-app` com estas duas linhas:

```text
SPRING_PROFILES_ACTIVE=demo
MFA_REQUIRED=false
```

- `SPRING_PROFILES_ACTIVE=demo` cria uma escola fictícia com usuários, turmas, atividades, comunicados, processos seletivos e oportunidades.
- `MFA_REQUIRED=false` dispensa a verificação em duas etapas, para você entrar direto em todos os perfis. Em produção ela fica ligada.

### 4. Suba a aplicação

```bash
docker compose up --build
```

A primeira vez demora alguns minutos, porque o Docker baixa as imagens e compila o projeto. Quando aparecer no terminal a linha `Dados de demonstração criados`, está pronto.

### 5. Abra no navegador

Acesse **http://localhost:8080**.

No Docker, todas as contas usam a senha **`Demo2027conneck`**. No Render, usam a senha que você definiu em `DEMO_PASSWORD`.

| Perfil | E-mail | O que dá para ver |
| --- | --- | --- |
| Administração CK | `admin@demo.conneck.local` | Solicitações de instituições, limites, moderação de oportunidades, base de conhecimento, auditoria, relatórios |
| Gestão escolar | `gestao@demo.conneck.local` | Painel da escola, usuários, turmas, aprovação de PTDs, comunicados, relatórios |
| Secretaria | `secretaria@demo.conneck.local` | Cadastro e importação de usuários por CSV, turmas, matrículas, transferências |
| Professora | `professora@demo.conneck.local` | Atividades, correção de entregas, materiais, conteúdos de aula, PTD, dúvidas |
| Aluno do Ensino Médio | `aluno@demo.conneck.local` | Atividades e entregas, objetivos, recomendações, plano de estudos, oportunidades |
| Aluna do 9º ano | `aluna9@demo.conneck.local` | Mesma área do aluno, com foco em Ensino Técnico e Institutos Federais |

Dica: use uma janela anônima para cada perfil e veja os dois lados ao mesmo tempo (por exemplo, aluno entregando e professora corrigindo).

## 6. Roteiro sugerido

1. **Aluno:** em *Atividades*, abra a lista de funções afins, escreva uma resposta e envie. O texto fica salvo como rascunho enquanto você digita.
2. **Professora:** em *Atividades*, abra a mesma atividade, corrija a entrega com nota e comentário, ou peça reenvio.
3. **Aluno:** veja a notificação da correção e o histórico de entregas.
4. **Aluno:** em *Objetivos e recomendações*, cadastre um objetivo, faça o diagnóstico, informe sua disponibilidade e gere o plano de estudos.
5. **Gestão:** publique um comunicado com confirmação de ciência e veja quem já leu.
6. **Professora:** envie um PTD para análise. **Gestão:** aprove ou devolva com observações.
7. **Administração CK:** em *Instituições*, veja os indicadores. Na tela de entrada, use *Solicite o ingresso* para simular uma escola nova pedindo acesso e depois aprove como administração.
8. **Administração, gestão, secretaria ou professora:** em *Relatórios*, exporte em PDF, XLSX ou CSV.
9. **Preferências e acessibilidade** (no menu com o seu nome, no canto superior direito): tema claro ou escuro, tamanho da fonte, alto contraste e movimento reduzido.

## 7. Ver como celular

No Chrome ou Edge, aperte `F12`, clique no ícone de celular (ou `Ctrl+Shift+M`) e escolha um aparelho. A interface se adapta e o menu vira um botão.

Para abrir no seu celular de verdade, conecte o celular na mesma rede Wi-Fi e acesse `http://IP-DO-SEU-COMPUTADOR:8080`. A instalação como aplicativo (PWA) só fica disponível em `localhost` ou em um endereço com HTTPS.

## 8. Parar, reiniciar e zerar

- Parar: `Ctrl+C` no terminal, ou `docker compose down`.
- Subir de novo, mantendo os dados: `docker compose up`.
- Zerar tudo e recriar a escola demo do zero:

```bash
docker compose down -v
```

```bash
docker compose up --build
```

Depois de mudar o código, rode `docker compose up --build` de novo para ver a alteração.

## 9. Testar a verificação em duas etapas

Remova a linha `MFA_REQUIRED=false` do `.env`, rode `docker compose up` de novo e entre com a administração, a gestão ou a secretaria. A tela mostra um QR Code: leia com Google Authenticator, Microsoft Authenticator ou similar e digite o código de 6 dígitos.

## 10. Problemas comuns

- **Porta 5432 ou 8080 já em uso:** você já tem um PostgreSQL ou outro programa usando a porta. Feche o programa ou troque a porta da esquerda no `docker-compose.yml` (por exemplo, `"5433:5432"` ou `"8081:8080"`, e aí acesse `http://localhost:8081`).
- **`Cannot connect to the Docker daemon`:** o Docker Desktop não está aberto.
- **Login demo recusado logo após subir:** espere a linha `Dados de demonstração criados` aparecer no terminal.
- **Mudou o `.env` e nada aconteceu:** pare e suba de novo com `docker compose up`.

Para rodar sem Docker, em modo de desenvolvimento com recarga automática do frontend, veja o `README.md`.
