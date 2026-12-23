# Relatório de Avaliação Heurística — Quadro de Tarefas com Estrelas

**Disciplina:** Projeto e Implementação de Sistemas para Web III (SEaD — UNIVASF)  
**Equipe:** Eduardo Guerra, Edmilson, Erick Francisco, Karina e Rita  
**Repositório:** https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3  
**Protótipo no Figma:** https://www.figma.com/design/sBkvfc69pFOr92kMOvwwOU/Quadro-de-Tarefas-com-Estrelas---Prot%C3%B3tipo?node-id=0-1&p=f&t=roIf0d6TtY81wSS9-0  

---

## 1. Escopo e Método da Avaliação

- **Sistema avaliado:** Quadro de Tarefas com Estrelas (protótipo navegável e interface inicial com 4 fluxos: Login, Quadro, Nova Tarefa e Parabéns).
- **Perfis de usuário:** Responsável adulto (cadastra rotina e acompanha progresso) e criança de 6 a 10 anos em fase de alfabetização (visualiza tarefas e marca como feitas).
- **Dispositivos inspecionados:** Celular (`360 px` e `390 px`), tablet (`768 px`) e desktop (`1280 px` e `1440 px`).
- **Critérios:** As **10 Heurísticas de Usabilidade de Jakob Nielsen**.
- **Escala de Severidade (1 a 4):**
  - **1 — Problema Cosmético:** corrigir apenas se houver tempo extra.
  - **2 — Problema Menor:** baixa prioridade de correção no protótipo.
  - **3 — Problema Grave:** alta prioridade antes da entrega final do sistema.
  - **4 — Catástrofe de Usabilidade:** correção obrigatória na evolução imediata.

### Tarefas Centrais Avaliadas
1. **T1:** Entrar no sistema como adulto responsável (`login.html`).
2. **T2:** Cadastrar uma nova tarefa com nome, ícone e estrelas (`tarefa-nova.html`).
3. **T3:** Marcar uma tarefa como concluída e visualizar a recompensa (`quadro.html` → `parabens.html`).

---

## 2. Problemas Encontrados, Evidências e Recomendações

| # | Tarefa e Localização | Descrição do Problema | Heurística de Nielsen | Impacto | Sev. | Justificativa da Prioridade | Correção Proposta | Evidência |
|---|---|---|---|---|---|---|---|---|
| 1 | T3 — `quadro.html` (Card de tarefa, botão "Concluir") | O botão "Concluir" marca a tarefa como feita na hora, sem confirmação, e não existe opção de desfazer. | **H3.** Controle e liberdade do usuário | Um toque acidental da criança atribui estrelas indevidamente sem possibilidade de correção pelo responsável. | **3** | Atinge diretamente a tarefa principal da criança sem permitir reversão de erro. | Adicionar ação "Desmarcar" no card concluído ou barra temporária de desfazer. | [02-quadro-sem-desfazer-e-editar.png](evidencias/02-quadro-sem-desfazer-e-editar.png) |
| 2 | T2 — `quadro.html` (Cards de tarefa) | Não existem botões para editar ou excluir uma tarefa após o cadastro. | **H3.** Controle e liberdade / **H7.** Flexibilidade e eficiência | Qualquer erro de digitação no nome ou na quantidade de estrelas exige manter a tarefa errada na rotina. | **3** | Impede a manutenção básica da rotina cadastrada pelo responsável. | Incluir ações de editar e excluir (com diálogo de confirmação antes de apagar). | [02-quadro-sem-desfazer-e-editar.png](evidencias/02-quadro-sem-desfazer-e-editar.png) |
| 3 | T3 — `quadro.html` (Botão "Concluir" no card) | O botão de conclusão exibe apenas o texto "Concluir", sem ícone visual de confirmação ("check"). | **H2.** Correspondência entre o sistema e o mundo real | Crianças de 6 anos em início de alfabetização podem hesitar ao identificar a ação apenas pela palavra. | **3** | Reduz a autonomia do público infantil logo no ponto central de interação. | Adicionar ícone de "check" (`✓`) ao lado do texto "Concluir" no botão do card. | [02-quadro-sem-desfazer-e-editar.png](evidencias/02-quadro-sem-desfazer-e-editar.png) |
| 4 | T1 — `login.html` (Botão "Entrar com Google") | O botão "Entrar com Google" aparece desabilitado, sem mensagem explicando o motivo na tela. | **H1.** Visibilidade do estado do sistema | O usuário pode achar que o botão está quebrado ou que houve falha no carregamento da página. | **2** | Causa dúvida pontual na tela de entrada, mas o login por e-mail continua funcionando. | Remover o botão até a integração ficar pronta ou exibir rótulo visível "Em breve". | [01-login-erro-e-google-desabilitado.png](evidencias/01-login-erro-e-google-desabilitado.png) |
| 5 | T1 — `login.html` (Alerta de erro no login) | A mensagem de erro informa apenas "E-mail ou senha incorretos", sem link ou orientação para recuperar senha. | **H9.** Recuperação de erros | Um responsável que esqueceu a senha não encontra caminho de saída na interface. | **2** | Existe alternativa de tentar novamente, porém faltam orientações para recuperação de acesso. | Manter a segurança da mensagem e adicionar fluxo de "Esqueci minha senha". | [01-login-erro-e-google-desabilitado.png](evidencias/01-login-erro-e-google-desabilitado.png) |
| 6 | T2 — `tarefa-nova.html` (Campo `<select>` "Ícone") | A escolha do ícone usa um `<select>` textual ("Escovar os dentes", "Arrumar a cama") sem pré-visualizar o ícone SVG. | **H6.** Reconhecimento vs. memorização | O responsável escolhe sem ver a figura que aparecerá para a criança no quadro. | **2** | Causa esforço adicional de interpretação, mas não impede o cadastro da tarefa. | Substituir o `<select>` por botões de rádio visuais exibindo cada ícone junto ao texto. | [03-cadastro-select-e-estrelas.png](evidencias/03-cadastro-select-e-estrelas.png) |
| 7 | T2 — `tarefa-nova.html` (Campo "Quantidade de estrelas") | A quantidade de estrelas usa `<input type="number">`, permitindo digitar valores fora da faixa antes da validação. | **H5.** Prevenção de erros | O usuário só descobre que digitou um número inválido após sair do campo ou tentar salvar. | **2** | A validação impede o salvamento errado, mas a entrada livre aumenta a chance de erro. | Substituir por seletor clicável de 1 a 5 estrelas (radio group acessível). | [03-cadastro-select-e-estrelas.png](evidencias/03-cadastro-select-e-estrelas.png) |
| 8 | Geral — Todas as telas autenticadas | Na versão atual (sem banco), os dados ficam apenas na sessão/navegador e se perdem ao encerrar, sem aviso explícito. | **H1.** Visibilidade do estado do sistema | Todo o progresso de tarefas e estrelas da criança desaparece após sair ou fechar a sessão. | **4** | É o único problema de severidade 4 porque compromete a continuidade real do sistema. | Persistir tarefas e estrelas em banco relacional (Módulo 2) e exibir aviso temporário no modo demonstração. | [02-quadro-sem-desfazer-e-editar.png](evidencias/02-quadro-sem-desfazer-e-editar.png) |
| 9 | T3 — `quadro.html` (Botão flutuante "+ Nova tarefa" no desktop) | Em janelas desktop de altura reduzida, o botão fixo no canto inferior direito pode ficar próximo ao último card se houver muitos itens. | **H4.** Consistência e padrões | Pode sobrepor parte da área visual do último card em rolagens específicas. | **1** | Impacto visual limitado e já mitigado com `padding-bottom: 5rem` no container. | Garantir espaçamento inferior seguro ou fixar a ação no cabeçalho da listagem. | [02-quadro-sem-desfazer-e-editar.png](evidencias/02-quadro-sem-desfazer-e-editar.png) |
| 10 | Geral — Todas as telas (`<head>`) | A tipografia `Inter` é carregada via Google Fonts; sem conexão com a internet ocorre fallback para a fonte do sistema. | **H4.** Consistência e padrões | Pequena variação tipográfica em ambientes offline. | **1** | Problema puramente cosmético que não prejudica a leitura nem a conclusão das tarefas. | Hospedar os arquivos `.woff2` da fonte localmente em `app/assets/fonts/`. | — |

---

## 3. Síntese dos Três Problemas Mais Importantes (Prioridade para Evolução)

1. **#8 — Perda de dados ao encerrar sessão (Severidade 4 — H1):** É o único problema crítico; será tratado no Módulo 2 com modelagem relacional e persistência via PDO.
2. **#1 — Concluir tarefa sem opção de desfazer (Severidade 3 — H3):** Afeta diretamente a tarefa principal da criança e gera inconsistência no saldo de estrelas em caso de toque acidental.
3. **#3 — Botão "Concluir" sem ícone visual (Severidade 3 — H2):** Reduz o reconhecimento imediato por crianças de 6 a 10 anos em fase de alfabetização.

---

## 4. Pontos Positivos Identificados na Inspeção

- **Feedback imediato e acessível (H1 e H9):** Todos os formulários exibem mensagens claras de erro (`⚠`), sucesso (`✓`) e estado de espera (`Entrando…` / `Salvando…`) com bloqueio de envio duplicado e foco automático no primeiro campo inválido.
- **Prevenção e recuperação guiada no cliente (H5 e H9):** Campos possuem validação nativa HTML5 combinada com `Constraint Validation API`, `aria-invalid` e `aria-describedby` apontando exatamente o que corrigir.
- **Responsividade e contraste (H8 e WCAG AA):** Layout limpo, sem elementos concorrentes com a tarefa principal, com contraste validado acima de `4,5:1` e zero rolagem horizontal em `360 px`, `768 px` e `1280 px`.
