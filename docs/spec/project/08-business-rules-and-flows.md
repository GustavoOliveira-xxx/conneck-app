# Regras de negócio e fluxos: ConneCK

> Documento da fase 07 (Regras e fluxos). Fluxos principais, alternativos, exceções, validações e transições de estado.

| Campo | Valor |
| --- | --- |
| Projeto | ConneCK |
| Versão da especificação | v805 |
| Gerado em | 2026-12-09 |
| Metodologia | CK Product Engineering Framework |
| Ferramenta | CK Product Maker (CK Group) |


## 1. Regras de negócio

_Não definido._

## 2. Fluxos

### FL-001: Gestão de turmas (principal)

**Gatilho:** Administrador da escola inicia a ação "Gestão de turmas".  
**Ator:** Administrador da escola  
**Funcionalidades:** FT-001 Gestão de turmas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador da escola acessa a tela de gestão de turmas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador da escola acessa a tela de gestão de turmas."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-002: Publicação de atividade (principal)

**Gatilho:** Professor inicia a ação "Publicação de atividade".  
**Ator:** Professor  
**Funcionalidades:** FT-002 Publicação de atividade

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor acessa a tela de publicação de atividade.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor acessa a tela de publicação de atividade."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-003: Entrega de atividade (principal)

**Gatilho:** Aluno inicia a ação "Entrega de atividade".  
**Ator:** Aluno  
**Funcionalidades:** FT-003 Entrega de atividade

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de entrega de atividade.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de entrega de atividade."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-004: Correção e devolutiva (principal)

**Gatilho:** Professor inicia a ação "Correção e devolutiva".  
**Ator:** Professor  
**Funcionalidades:** FT-004 Correção e devolutiva

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor acessa a tela de correção e devolutiva.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor acessa a tela de correção e devolutiva."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-005: Avisos aos responsáveis (principal)

**Gatilho:** Sistema inicia a ação "Avisos aos responsáveis".  
**Ator:** Sistema  
**Funcionalidades:** FT-005 Avisos aos responsáveis

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Sistema acessa a tela de avisos aos responsáveis.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Sistema acessa a tela de avisos aos responsáveis."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-006: Cadastro e solicitação de ingresso de instituições (principal)

**Gatilho:** Representante autorizado da escola inicia a ação "Cadastro e solicitação de ingresso de instituições".  
**Ator:** Representante autorizado da escola  
**Funcionalidades:** FT-007 Cadastro e solicitação de ingresso de instituições

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Representante autorizado da escola acessa a tela de cadastro e solicitação de ingresso de instituições.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Representante autorizado da escola acessa a tela de cadastro"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-007: Análise e aprovação de instituições (principal)

**Gatilho:** Administrador CK inicia a ação "Análise e aprovação de instituições".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-008 Análise e aprovação de instituições

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de análise e aprovação de instituições.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de análise e aprovação de ins"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-008: Gestão de instituições e seus status (principal)

**Gatilho:** Administrador CK inicia a ação "Gestão de instituições e seus status".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-009 Gestão de instituições e seus status

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de gestão de instituições e seus status.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de gestão de instituições e s"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-009: Configuração de limites operacionais e armazenamento (principal)

**Gatilho:** Administrador CK inicia a ação "Configuração de limites operacionais e armazenamento".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-010 Configuração de limites operacionais e armazenamento

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de configuração de limites operacionais e armazenamento.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de configuração de limites op"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-010: Painel de indicadores gerais (principal)

**Gatilho:** Administrador CK inicia a ação "Painel de indicadores gerais".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-011 Painel de indicadores gerais

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de painel de indicadores gerais.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de painel de indicadores gera"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-011: Auditoria e histórico de operações (principal)

**Gatilho:** Administrador CK inicia a ação "Auditoria e histórico de operações".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-012 Auditoria e histórico de operações

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de auditoria e histórico de operações.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de auditoria e histórico de o"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-012: Autenticação e ativação de contas (principal)

**Gatilho:** Todos os usuários inicia a ação "Autenticação e ativação de contas".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-014 Autenticação e ativação de contas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de autenticação e ativação de contas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de autenticação e ativação d"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-013: Recuperação de acesso (principal)

**Gatilho:** Todos os usuários inicia a ação "Recuperação de acesso".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-015 Recuperação de acesso

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de recuperação de acesso.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de recuperação de acesso."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-014: Gestão de usuários e permissões (principal)

**Gatilho:** Administrador CK e Secretaria inicia a ação "Gestão de usuários e permissões".  
**Ator:** Administrador CK e Secretaria  
**Funcionalidades:** FT-016 Gestão de usuários e permissões

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK e Secretaria acessa a tela de gestão de usuários e permissões.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK e Secretaria acessa a tela de gestão de usu"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-015: Isolamento de dados entre instituições (principal)

**Gatilho:** Sistema inicia a ação "Isolamento de dados entre instituições".  
**Ator:** Sistema  
**Funcionalidades:** FT-017 Isolamento de dados entre instituições

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Sistema acessa a tela de isolamento de dados entre instituições.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Sistema acessa a tela de isolamento de dados entre instituiç"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-016: Autenticação multifator para perfis privilegiados (principal)

**Gatilho:** Administrador CK, Secretaria e Coordenação inicia a ação "Autenticação multifator para perfis privilegiados".  
**Ator:** Administrador CK, Secretaria e Coordenação  
**Funcionalidades:** FT-018 Autenticação multifator para perfis privilegiados

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK, Secretaria e Coordenação acessa a tela de autenticação multifator para perfis privilegiados.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK, Secretaria e Coordenação acessa a tela de "]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-017: Gerenciamento e revogação de sessões (principal)

**Gatilho:** Todos os usuários inicia a ação "Gerenciamento e revogação de sessões".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-019 Gerenciamento e revogação de sessões

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de gerenciamento e revogação de sessões.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de gerenciamento e revogação"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-018: Cadastro e gestão de alunos (principal)

**Gatilho:** Secretaria inicia a ação "Cadastro e gestão de alunos".  
**Ator:** Secretaria  
**Funcionalidades:** FT-020 Cadastro e gestão de alunos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria acessa a tela de cadastro e gestão de alunos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria acessa a tela de cadastro e gestão de alunos."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-019: Cadastro e gestão de professores (principal)

**Gatilho:** Secretaria inicia a ação "Cadastro e gestão de professores".  
**Ator:** Secretaria  
**Funcionalidades:** FT-021 Cadastro e gestão de professores

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria acessa a tela de cadastro e gestão de professores.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria acessa a tela de cadastro e gestão de professores"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-020: Importação de usuários por planilhas (principal)

**Gatilho:** Secretaria inicia a ação "Importação de usuários por planilhas".  
**Ator:** Secretaria  
**Funcionalidades:** FT-022 Importação de usuários por planilhas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria acessa a tela de importação de usuários por planilhas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria acessa a tela de importação de usuários por plani"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-021: Gestão de matrículas e vínculos institucionais (principal)

**Gatilho:** Secretaria inicia a ação "Gestão de matrículas e vínculos institucionais".  
**Ator:** Secretaria  
**Funcionalidades:** FT-023 Gestão de matrículas e vínculos institucionais

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria acessa a tela de gestão de matrículas e vínculos institucionais.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria acessa a tela de gestão de matrículas e vínculos "]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-022: Gestão de séries, cursos e períodos letivos (principal)

**Gatilho:** Secretaria inicia a ação "Gestão de séries, cursos e períodos letivos".  
**Ator:** Secretaria  
**Funcionalidades:** FT-024 Gestão de séries, cursos e períodos letivos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria acessa a tela de gestão de séries, cursos e períodos letivos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria acessa a tela de gestão de séries, cursos e perío"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-023: Gestão de disciplinas (principal)

**Gatilho:** Coordenação inicia a ação "Gestão de disciplinas".  
**Ator:** Coordenação  
**Funcionalidades:** FT-025 Gestão de disciplinas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Coordenação acessa a tela de gestão de disciplinas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Coordenação acessa a tela de gestão de disciplinas."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-024: Vinculação de professores às turmas e disciplinas (principal)

**Gatilho:** Coordenação inicia a ação "Vinculação de professores às turmas e disciplinas".  
**Ator:** Coordenação  
**Funcionalidades:** FT-026 Vinculação de professores às turmas e disciplinas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Coordenação acessa a tela de vinculação de professores às turmas e disciplinas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Coordenação acessa a tela de vinculação de professores às tu"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-025: Gestão de transferências e desligamentos (principal)

**Gatilho:** Secretaria inicia a ação "Gestão de transferências e desligamentos".  
**Ator:** Secretaria  
**Funcionalidades:** FT-027 Gestão de transferências e desligamentos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria acessa a tela de gestão de transferências e desligamentos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria acessa a tela de gestão de transferências e desli"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-026: Mural de comunicados institucionais (principal)

**Gatilho:** Secretaria e Coordenação inicia a ação "Mural de comunicados institucionais".  
**Ator:** Secretaria e Coordenação  
**Funcionalidades:** FT-028 Mural de comunicados institucionais

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria e Coordenação acessa a tela de mural de comunicados institucionais.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria e Coordenação acessa a tela de mural de comunicad"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-027: Publicação de avisos por disciplina (principal)

**Gatilho:** Professor inicia a ação "Publicação de avisos por disciplina".  
**Ator:** Professor  
**Funcionalidades:** FT-029 Publicação de avisos por disciplina

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor acessa a tela de publicação de avisos por disciplina.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor acessa a tela de publicação de avisos por discipli"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-028: Confirmação de leitura e ciência (principal)

**Gatilho:** Aluno e usuários destinatários inicia a ação "Confirmação de leitura e ciência".  
**Ator:** Aluno e usuários destinatários  
**Funcionalidades:** FT-030 Confirmação de leitura e ciência

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno e usuários destinatários acessa a tela de confirmação de leitura e ciência.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno e usuários destinatários acessa a tela de confirmação "]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-029: Central de notificações (principal)

**Gatilho:** Todos os usuários inicia a ação "Central de notificações".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-031 Central de notificações

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de central de notificações.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de central de notificações."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-030: Calendário acadêmico integrado (principal)

**Gatilho:** Todos os usuários inicia a ação "Calendário acadêmico integrado".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-032 Calendário acadêmico integrado

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de calendário acadêmico integrado.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de calendário acadêmico inte"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-031: Notificações Web Push (principal)

**Gatilho:** Todos os usuários inicia a ação "Notificações Web Push".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-033 Notificações Web Push

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de notificações web push.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de notificações web push."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-032: Publicação de materiais didáticos (principal)

**Gatilho:** Professor inicia a ação "Publicação de materiais didáticos".  
**Ator:** Professor  
**Funcionalidades:** FT-035 Publicação de materiais didáticos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor acessa a tela de publicação de materiais didáticos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor acessa a tela de publicação de materiais didáticos"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-033: Central de atividades pendentes (principal)

**Gatilho:** Aluno inicia a ação "Central de atividades pendentes".  
**Ator:** Aluno  
**Funcionalidades:** FT-036 Central de atividades pendentes

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de central de atividades pendentes.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de central de atividades pendentes."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-034: Gerenciamento de prazos e reenvios (principal)

**Gatilho:** Professor inicia a ação "Gerenciamento de prazos e reenvios".  
**Ator:** Professor  
**Funcionalidades:** FT-037 Gerenciamento de prazos e reenvios

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor acessa a tela de gerenciamento de prazos e reenvios.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor acessa a tela de gerenciamento de prazos e reenvio"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-035: Histórico de entregas e avaliações (principal)

**Gatilho:** Professor e Aluno inicia a ação "Histórico de entregas e avaliações".  
**Ator:** Professor e Aluno  
**Funcionalidades:** FT-038 Histórico de entregas e avaliações

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor e Aluno acessa a tela de histórico de entregas e avaliações.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor e Aluno acessa a tela de histórico de entregas e a"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-036: Armazenamento e gerenciamento de anexos (principal)

**Gatilho:** Professor e Aluno inicia a ação "Armazenamento e gerenciamento de anexos".  
**Ator:** Professor e Aluno  
**Funcionalidades:** FT-039 Armazenamento e gerenciamento de anexos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor e Aluno acessa a tela de armazenamento e gerenciamento de anexos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor e Aluno acessa a tela de armazenamento e gerenciam"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-037: Registro de conteúdos trabalhados em aula (principal)

**Gatilho:** Professor inicia a ação "Registro de conteúdos trabalhados em aula".  
**Ator:** Professor  
**Funcionalidades:** FT-040 Registro de conteúdos trabalhados em aula

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor acessa a tela de registro de conteúdos trabalhados em aula.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor acessa a tela de registro de conteúdos trabalhados"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-038: Cadastro e importação de PTDs (principal)

**Gatilho:** Professor e Coordenação inicia a ação "Cadastro e importação de PTDs".  
**Ator:** Professor e Coordenação  
**Funcionalidades:** FT-041 Cadastro e importação de PTDs

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor e Coordenação acessa a tela de cadastro e importação de ptds.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor e Coordenação acessa a tela de cadastro e importaç"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-039: Validação e aprovação de PTDs (principal)

**Gatilho:** Coordenação inicia a ação "Validação e aprovação de PTDs".  
**Ator:** Coordenação  
**Funcionalidades:** FT-042 Validação e aprovação de PTDs

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Coordenação acessa a tela de validação e aprovação de ptds.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Coordenação acessa a tela de validação e aprovação de ptds."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-040: Versionamento de planejamentos pedagógicos (principal)

**Gatilho:** Professor e Coordenação inicia a ação "Versionamento de planejamentos pedagógicos".  
**Ator:** Professor e Coordenação  
**Funcionalidades:** FT-043 Versionamento de planejamentos pedagógicos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor e Coordenação acessa a tela de versionamento de planejamentos pedagógicos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor e Coordenação acessa a tela de versionamento de pl"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-041: Gestão da base de conteúdos e competências (principal)

**Gatilho:** Administrador CK inicia a ação "Gestão da base de conteúdos e competências".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-044 Gestão da base de conteúdos e competências

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de gestão da base de conteúdos e competências.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de gestão da base de conteúdo"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-042: Mapeamento entre conteúdos escolares e processos seletivos (principal)

**Gatilho:** Coordenação e Administrador CK inicia a ação "Mapeamento entre conteúdos escolares e processos seletivos".  
**Ator:** Coordenação e Administrador CK  
**Funcionalidades:** FT-045 Mapeamento entre conteúdos escolares e processos seletivos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Coordenação e Administrador CK acessa a tela de mapeamento entre conteúdos escolares e processos seletivos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Coordenação e Administrador CK acessa a tela de mapeamento e"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-043: Validação de mapeamentos pedagógicos (principal)

**Gatilho:** Coordenação e Administrador CK inicia a ação "Validação de mapeamentos pedagógicos".  
**Ator:** Coordenação e Administrador CK  
**Funcionalidades:** FT-046 Validação de mapeamentos pedagógicos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Coordenação e Administrador CK acessa a tela de validação de mapeamentos pedagógicos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Coordenação e Administrador CK acessa a tela de validação de"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-044: Acompanhamento do progresso curricular (principal)

**Gatilho:** Coordenação inicia a ação "Acompanhamento do progresso curricular".  
**Ator:** Coordenação  
**Funcionalidades:** FT-047 Acompanhamento do progresso curricular

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Coordenação acessa a tela de acompanhamento do progresso curricular.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Coordenação acessa a tela de acompanhamento do progresso cur"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-045: Central de oportunidades acadêmicas (principal)

**Gatilho:** Aluno inicia a ação "Central de oportunidades acadêmicas".  
**Ator:** Aluno  
**Funcionalidades:** FT-048 Central de oportunidades acadêmicas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de central de oportunidades acadêmicas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de central de oportunidades acadêmicas."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-046: Gestão de vestibulares e processos seletivos (principal)

**Gatilho:** Administrador CK inicia a ação "Gestão de vestibulares e processos seletivos".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-049 Gestão de vestibulares e processos seletivos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de gestão de vestibulares e processos seletivos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de gestão de vestibulares e p"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-047: Recomendação de oportunidades por etapa escolar (principal)

**Gatilho:** Aluno inicia a ação "Recomendação de oportunidades por etapa escolar".  
**Ator:** Aluno  
**Funcionalidades:** FT-050 Recomendação de oportunidades por etapa escolar

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de recomendação de oportunidades por etapa escolar.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de recomendação de oportunidades por eta"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-048: Definição de objetivos acadêmicos (principal)

**Gatilho:** Aluno inicia a ação "Definição de objetivos acadêmicos".  
**Ator:** Aluno  
**Funcionalidades:** FT-051 Definição de objetivos acadêmicos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de definição de objetivos acadêmicos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de definição de objetivos acadêmicos."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-049: Identificação de conhecimentos necessários para cada objetivo (principal)

**Gatilho:** Aluno inicia a ação "Identificação de conhecimentos necessários para cada objetivo".  
**Ator:** Aluno  
**Funcionalidades:** FT-052 Identificação de conhecimentos necessários para cada objetivo

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de identificação de conhecimentos necessários para cada objetivo.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de identificação de conhecimentos necess"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-050: Motor próprio de recomendações educacionais (principal)

**Gatilho:** Sistema inicia a ação "Motor próprio de recomendações educacionais".  
**Ator:** Sistema  
**Funcionalidades:** FT-053 Motor próprio de recomendações educacionais

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Sistema acessa a tela de motor próprio de recomendações educacionais.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Sistema acessa a tela de motor próprio de recomendações educ"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-051: Biblioteca de recursos educacionais validados (principal)

**Gatilho:** Administrador CK e Coordenação inicia a ação "Biblioteca de recursos educacionais validados".  
**Ator:** Administrador CK e Coordenação  
**Funcionalidades:** FT-054 Biblioteca de recursos educacionais validados

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK e Coordenação acessa a tela de biblioteca de recursos educacionais validados.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK e Coordenação acessa a tela de biblioteca d"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-052: Lembretes de inscrições e processos seletivos (principal)

**Gatilho:** Aluno inicia a ação "Lembretes de inscrições e processos seletivos".  
**Ator:** Aluno  
**Funcionalidades:** FT-055 Lembretes de inscrições e processos seletivos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de lembretes de inscrições e processos seletivos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de lembretes de inscrições e processos s"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-053: Geração personalizada de planos de estudos (principal)

**Gatilho:** Aluno inicia a ação "Geração personalizada de planos de estudos".  
**Ator:** Aluno  
**Funcionalidades:** FT-056 Geração personalizada de planos de estudos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de geração personalizada de planos de estudos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de geração personalizada de planos de es"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-054: Configuração da disponibilidade de estudo (principal)

**Gatilho:** Aluno inicia a ação "Configuração da disponibilidade de estudo".  
**Ator:** Aluno  
**Funcionalidades:** FT-057 Configuração da disponibilidade de estudo

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de configuração da disponibilidade de estudo.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de configuração da disponibilidade de es"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-055: Registro de progresso individual (principal)

**Gatilho:** Aluno inicia a ação "Registro de progresso individual".  
**Ator:** Aluno  
**Funcionalidades:** FT-058 Registro de progresso individual

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de registro de progresso individual.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de registro de progresso individual."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-056: Identificação de conteúdos para revisão (principal)

**Gatilho:** Aluno inicia a ação "Identificação de conteúdos para revisão".  
**Ator:** Aluno  
**Funcionalidades:** FT-059 Identificação de conteúdos para revisão

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de identificação de conteúdos para revisão.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de identificação de conteúdos para revis"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-057: Reorganização do plano de estudos (principal)

**Gatilho:** Aluno inicia a ação "Reorganização do plano de estudos".  
**Ator:** Aluno  
**Funcionalidades:** FT-060 Reorganização do plano de estudos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de reorganização do plano de estudos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de reorganização do plano de estudos."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-058: Agenda pessoal do estudante (principal)

**Gatilho:** Aluno inicia a ação "Agenda pessoal do estudante".  
**Ator:** Aluno  
**Funcionalidades:** FT-061 Agenda pessoal do estudante

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de agenda pessoal do estudante.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de agenda pessoal do estudante."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-059: Diagnóstico de conhecimentos (principal)

**Gatilho:** Aluno inicia a ação "Diagnóstico de conhecimentos".  
**Ator:** Aluno  
**Funcionalidades:** FT-062 Diagnóstico de conhecimentos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de diagnóstico de conhecimentos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de diagnóstico de conhecimentos."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-060: Mural de oportunidades profissionais (principal)

**Gatilho:** Aluno inicia a ação "Mural de oportunidades profissionais".  
**Ator:** Aluno  
**Funcionalidades:** FT-063 Mural de oportunidades profissionais

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de mural de oportunidades profissionais.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de mural de oportunidades profissionais."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-061: Cadastro e gerenciamento de estágios e cursos (principal)

**Gatilho:** Secretaria, Coordenação e Administrador CK inicia a ação "Cadastro e gerenciamento de estágios e cursos".  
**Ator:** Secretaria, Coordenação e Administrador CK  
**Funcionalidades:** FT-064 Cadastro e gerenciamento de estágios e cursos

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria, Coordenação e Administrador CK acessa a tela de cadastro e gerenciamento de estágios e cursos.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria, Coordenação e Administrador CK acessa a tela de "]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-062: Filtragem de oportunidades por elegibilidade (principal)

**Gatilho:** Aluno inicia a ação "Filtragem de oportunidades por elegibilidade".  
**Ator:** Aluno  
**Funcionalidades:** FT-065 Filtragem de oportunidades por elegibilidade

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de filtragem de oportunidades por elegibilidade.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de filtragem de oportunidades por elegib"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-063: Validação e moderação de oportunidades (principal)

**Gatilho:** Administrador CK inicia a ação "Validação e moderação de oportunidades".  
**Ator:** Administrador CK  
**Funcionalidades:** FT-066 Validação e moderação de oportunidades

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK acessa a tela de validação e moderação de oportunidades.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK acessa a tela de validação e moderação de o"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-064: Expiração automática de oportunidades (principal)

**Gatilho:** Sistema inicia a ação "Expiração automática de oportunidades".  
**Ator:** Sistema  
**Funcionalidades:** FT-067 Expiração automática de oportunidades

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Sistema acessa a tela de expiração automática de oportunidades.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Sistema acessa a tela de expiração automática de oportunidad"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-065: Salvamento de oportunidades favoritas (principal)

**Gatilho:** Aluno inicia a ação "Salvamento de oportunidades favoritas".  
**Ator:** Aluno  
**Funcionalidades:** FT-068 Salvamento de oportunidades favoritas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de salvamento de oportunidades favoritas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de salvamento de oportunidades favoritas"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-066: Relatórios administrativos da instituição (principal)

**Gatilho:** Secretaria inicia a ação "Relatórios administrativos da instituição".  
**Ator:** Secretaria  
**Funcionalidades:** FT-071 Relatórios administrativos da instituição

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Secretaria acessa a tela de relatórios administrativos da instituição.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Secretaria acessa a tela de relatórios administrativos da in"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-067: Relatórios de atividades e entregas (principal)

**Gatilho:** Professor e Coordenação inicia a ação "Relatórios de atividades e entregas".  
**Ator:** Professor e Coordenação  
**Funcionalidades:** FT-072 Relatórios de atividades e entregas

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Professor e Coordenação acessa a tela de relatórios de atividades e entregas.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Professor e Coordenação acessa a tela de relatórios de ativi"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-068: Indicadores de engajamento estudantil (principal)

**Gatilho:** Administrador CK e Coordenação inicia a ação "Indicadores de engajamento estudantil".  
**Ator:** Administrador CK e Coordenação  
**Funcionalidades:** FT-073 Indicadores de engajamento estudantil

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Administrador CK e Coordenação acessa a tela de indicadores de engajamento estudantil.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Administrador CK e Coordenação acessa a tela de indicadores "]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-069: Exportação de relatórios em PDF (principal)

**Gatilho:** Gestores autorizados inicia a ação "Exportação de relatórios em PDF".  
**Ator:** Gestores autorizados  
**Funcionalidades:** FT-074 Exportação de relatórios em PDF

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Gestores autorizados acessa a tela de exportação de relatórios em pdf.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Gestores autorizados acessa a tela de exportação de relatóri"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-070: Exportação de dados em XLSX e CSV (principal)

**Gatilho:** Gestores autorizados inicia a ação "Exportação de dados em XLSX e CSV".  
**Ator:** Gestores autorizados  
**Funcionalidades:** FT-075 Exportação de dados em XLSX e CSV

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Gestores autorizados acessa a tela de exportação de dados em xlsx e csv.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Gestores autorizados acessa a tela de exportação de dados em"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-071: Instalação como PWA (principal)

**Gatilho:** Todos os usuários inicia a ação "Instalação como PWA".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-077 Instalação como PWA

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de instalação como pwa.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de instalação como pwa."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-072: Rascunhos offline e sincronização (principal)

**Gatilho:** Aluno inicia a ação "Rascunhos offline e sincronização".  
**Ator:** Aluno  
**Funcionalidades:** FT-078 Rascunhos offline e sincronização

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de rascunhos offline e sincronização.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de rascunhos offline e sincronização."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-073: Configurações de acessibilidade (principal)

**Gatilho:** Todos os usuários inicia a ação "Configurações de acessibilidade".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-079 Configurações de acessibilidade

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de configurações de acessibilidade.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de configurações de acessibi"]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-074: Temas claro e escuro (principal)

**Gatilho:** Todos os usuários inicia a ação "Temas claro e escuro".  
**Ator:** Todos os usuários  
**Funcionalidades:** FT-080 Temas claro e escuro

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Todos os usuários acessa a tela de temas claro e escuro.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Todos os usuários acessa a tela de temas claro e escuro."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

### FL-075: Personalização por etapa escolar (principal)

**Gatilho:** Aluno inicia a ação "Personalização por etapa escolar".  
**Ator:** Aluno  
**Funcionalidades:** FT-081 Personalização por etapa escolar

**Pré-condições:**
- Usuário autenticado com permissão para a ação.

**Passos:**
1. Aluno acessa a tela de personalização por etapa escolar.
2. Informa os dados necessários.
3. Sistema valida os dados no servidor.
4. Sistema processa e persiste a operação.
5. Sistema exibe confirmação e atualiza a lista.

**Fluxos alternativos:**
- Usuário cancela antes de concluir: nenhum dado é alterado.

**Exceções:**
- Dados inválidos: o sistema destaca os campos com erro e mantém o que foi preenchido.
- Sem permissão: o sistema retorna 403 e exibe mensagem explicativa.
- Falha de rede: o sistema informa e permite tentar novamente sem duplicar a operação.

**Validações:**
- Campos obrigatórios preenchidos.
- Regras de negócio da funcionalidade respeitadas.

**Pós-condições:**
- Operação registrada e visível para os perfis autorizados.

```mermaid
flowchart TD
  S0["Aluno acessa a tela de personalização por etapa escolar."]
  S1["Informa os dados necessários."]
  S2["Sistema valida os dados no servidor."]
  S3["Sistema processa e persiste a operação."]
  S4["Sistema exibe confirmação e atualiza a lista."]
  S0 --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
```

## 3. Estados e transições

_Não definido._

## 4. Comunicação entre módulos

- Escola e turmas: sem dependências diretas registradas.
- Atividades depende de: Escola e turmas
- Acompanhamento: sem dependências diretas registradas.
- Comunicação: sem dependências diretas registradas.
