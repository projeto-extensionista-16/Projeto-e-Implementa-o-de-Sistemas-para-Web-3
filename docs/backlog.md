# Backlog do Produto e Quadro de Tarefas

Cada item do backlog possui prioridade definida pelo valor para o usuário, história no padrão `Como [usuário], quero [ação], para [benefício]` e critérios de aceite verificáveis.  
As histórias devem ser registradas como **Issues no GitHub** com rótulos de prioridade (`prioridade: alta`, `prioridade: media`, `prioridade: baixa`) e organizadas no **Quadro Kanban** (`A fazer`, `Em andamento`, `Concluído`).

---

## Quadro Kanban (Status Atual — Entrega 1)

| A fazer (Próximas Sprints — Módulo 2) | Em andamento (Fechamento Entrega 1) | Concluído (Entrega 1) |
|---|---|---|
| **US-09** ([Issue #10](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/10)) Desfazer conclusão da tarefa | **US-07** ([Issue #8](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/8)) Validação manual final com leitor de tela | **US-01** ([Issue #2](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/2)) Login do responsável com feedback acessível |
| **US-10** ([Issue #11](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/11)) Editar e excluir tarefa com confirmação | | **US-02** ([Issue #3](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/3)) Cadastro de nova tarefa com validação |
| **US-11** ([Issue #12](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/12)) Seletor visual de ícones e estrelas (1 a 5) | | **US-03** ([Issue #4](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/4)) Listagem responsiva em cards (`360/768/1280px`) |
| **US-12** ([Issue #13](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/13)) Persistência em banco de dados (PDO) | | **US-04** ([Issue #5](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/5)) Concluir tarefa em um toque (`>= 44px`) |
| | | **US-05** ([Issue #6](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/6)) Tela de recompensa (Parabéns) anunciada |
| | | **US-06** ([Issue #7](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/7)) Saldo de estrelas e barra de progresso |
| | | **US-08** ([Issue #9](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues/9)) Botão Sair e encerramento de sessão |

---

## Histórias de Usuário — Entrega 1 e Evolução Pós-Heurística

| # | Prioridade | Status Kanban | História de usuário | Critérios de aceite |
|---|---|---|---|---|
| 1 | Alta | Concluído | Como responsável, quero entrar no sistema, para acessar o quadro da criança. | Erro claro com dados inválidos; campos com rótulo (`label`); foco vai ao primeiro campo inválido; bloqueio de envio duplicado (`Entrando…`). |
| 2 | Alta | Concluído | Como responsável, quero cadastrar uma tarefa com nome, ícone e estrelas, para montar a rotina. | Nome obrigatório (até 40 letras); estrelas de 1 a 5; validação no cliente e no servidor; mensagem de sucesso no retorno ao quadro. |
| 3 | Alta | Concluído | Como criança, quero ver minhas tarefas em cards, para saber o que fazer. | Card com ícone, nome, estrelas e ação; layout funciona em `360`, `768` e `1280 px` sem rolagem horizontal. |
| 4 | Alta | Concluído | Como criança, quero marcar uma tarefa como feita em poucos toques, para ganhar estrelas. | Botão "Concluir" com alvo mínimo de `44 px` e `aria-label` descritivo; estado de espera (`Salvando…`) sem envio duplicado. |
| 5 | Média | Concluído | Como criança, quero uma tela de parabéns, para me sentir recompensada. | Mostra o ganho da tarefa e o novo total de estrelas; região anunciada via `role="status"` para leitor de tela. |
| 6 | Média | Concluído | Como responsável, quero ver o total de estrelas, para acompanhar o progresso. | Total visível na barra superior e barra de progresso atualizada em porcentagem (`aria-valuenow`). |
| 7 | Média | Em andamento | Como usuário, quero navegar só pelo teclado, para usar sem mouse. | Foco visível com contraste `>= 3:1` (`outline: 3px solid #0b57d0`); link "Pular para o conteúdo"; ordem lógica de tabulação testada em todas as telas. |
| 8 | Baixa | Concluído | Como responsável, quero sair do sistema, para proteger meus dados. | Link "Sair" encerra a sessão no servidor/navegador e redireciona para a tela de login. |
| 9 | Alta | A fazer | *(Heurística #1)* Como responsável, quero desfazer a conclusão de uma tarefa marcada por engano, para corrigir o saldo de estrelas. | Opção "Desmarcar" ou desfazer visível após conclusão; saldo de estrelas recalculado corretamente; exige confirmação ou feedback claro. |
| 10 | Alta | A fazer | *(Heurística #2)* Como responsável, quero editar e excluir tarefas existentes, para corrigir erros na rotina. | Botão de editar preenche formulário existente; botão de excluir abre diálogo de confirmação antes de apagar permanentemente. |
| 11 | Média | A fazer | *(Heurísticas #6 e #7)* Como responsável, quero escolher o ícone e as estrelas de forma visual ao cadastrar, para evitar erros de digitação. | Seletor visual exibindo os ícones SVG e controle clicável de 1 a 5 estrelas com suporte a teclado. |
| 12 | Alta | A fazer | *(Heurística #8)* Como responsável, quero que as tarefas e estrelas fiquem salvas no banco de dados, para não perder o progresso ao sair. | Persistência via PDO no Módulo 2; dados mantidos após encerrar sessão ou fechar o navegador. |

---

## Modelo para Cadastro das Issues no GitHub

Para registrar o backlog na aba **Issues** do repositório no GitHub, crie uma issue para cada linha `#1` a `#12` acima usando o formato:

- **Título:** `[US-01] Login do responsável com validação acessível`
- **Labels:** `prioridade: alta` (ou `media`/`baixa`) e `entrega-1` / `modulo-2`
- **Corpo:**
  ```markdown
  **História de Usuário**
  Como responsável, quero entrar no sistema, para acessar o quadro da criança.

  **Critérios de Aceite**
  - [x] Erro claro com dados inválidos
  - [x] Todos os campos possuem `<label>` associado e `aria-describedby`
  - [x] Foco automático vai ao primeiro campo inválido
  - [x] Botão exibe estado de espera ("Entrando…") e bloqueia envio duplicado
  ```
