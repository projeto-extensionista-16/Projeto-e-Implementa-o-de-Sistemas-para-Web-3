# Avaliação heurística — Quadro de Tarefas com Estrelas

Rascunho. Pela Aula 02, cada integrante inspeciona sozinho e depois a dupla consolida. Antes de entregar: conferir cada item no navegador, acrescentar as capturas de tela e ajustar a severidade conforme a opinião do grupo.

## Método
- Heurísticas de usabilidade de Nielsen (10).
- Severidade de 1 a 4: **1** cosmético, **2** pequeno, **3** grande (atrapalha a tarefa), **4** crítico (impede a tarefa).
- Sistema avaliado: este protótipo (login, quadro, cadastro de tarefa, parabéns).

## Tarefas avaliadas
1. **T1.** Entrar no sistema como responsável.
2. **T2.** Cadastrar uma tarefa nova.
3. **T3.** A criança marcar uma tarefa como feita e ver a recompensa.

## Problemas encontrados

| # | Tarefa e tela | Problema | Heurística | Impacto | Sev. | Correção proposta |
|---|---------------|----------|------------|---------|------|-------------------|
| 1 | T3, Quadro | O botão "Concluir" marca a tarefa como feita na hora, sem confirmação, e não há como desfazer. Um toque por engano dá estrelas indevidas. | 3. Controle e liberdade do usuário | A criança pode marcar sem querer e o responsável não corrige | 3 | Permitir desfazer por alguns segundos ou "Desmarcar" na tarefa feita |
| 2 | T2, Quadro | Não existe editar nem excluir tarefa. Um erro de digitação no cadastro fica para sempre. | 3. Controle e liberdade / 7. Flexibilidade e eficiência | O responsável não corrige a rotina | 3 | Adicionar editar e excluir (com confirmação) no card |
| 3 | T3, Quadro | O botão "Concluir" é só texto. Uma criança de 6 anos, que está começando a ler, pode não entendê-lo. | 2. Correspondência entre o sistema e o mundo real | Dificulta o uso pela criança, público principal | 3 | Acrescentar ícone de "check" ao botão e manter o texto |
| 4 | T1, Login | O botão "Entrar com Google" aparece desabilitado, sem explicar por quê. | 1. Visibilidade do estado do sistema | Parece defeito e confunde | 2 | Remover o botão ou indicar "Em breve" |
| 5 | T1, Login | A mensagem de erro é genérica ("E-mail ou senha incorretos"). Isso é bom para segurança, mas não diz o que fazer em seguida, e não há recuperação de senha. | 9. Ajudar a reconhecer e corrigir erros | O responsável que errou a senha fica sem saída | 2 | Sugerir verificar o e-mail e oferecer recuperação de senha |
| 6 | T2, Cadastro | A escolha do ícone é uma lista com o nome da tarefa e não mostra o ícone. | 6. Reconhecimento em vez de memorização | O responsável não vê o que está escolhendo | 2 | Mostrar os ícones como opções visuais selecionáveis |
| 7 | T2, Cadastro | As estrelas são digitadas num campo numérico, e o valor aceito (1 a 5) só aparece na dica. | 5. Prevenção de erros | Dá para digitar valor inválido e só ver o erro depois | 2 | Usar seletor de 1 a 5 estrelas clicável |
| 8 | Geral | Os dados ficam só na sessão. Ao sair ou fechar o navegador, as tarefas e estrelas se perdem, sem aviso. | 1. Visibilidade do estado do sistema | Perde-se o progresso da criança | 4 | Persistir em banco de dados (evolução prevista) e avisar enquanto isso |
| 9 | T3, Quadro | O botão flutuante "+ Nova tarefa" pode ficar sobre o último card em janelas baixas. | 4. Consistência e padrões | Pode esconder conteúdo | 1 | Manter espaço no fim da lista (já há margem) e testar em janelas baixas |
| 10 | Geral | A fonte Inter vem do Google Fonts. Sem internet, cai para a fonte do sistema e o visual muda. | 4. Consistência e padrões | Aparência diferente da prototipada | 1 | Hospedar a fonte no projeto |

## Os três problemas mais importantes
1. **#8, dados perdidos ao sair.** É o único de severidade 4 e anula o propósito do sistema.
2. **#1, concluir sem desfazer.** Atinge diretamente a criança, o usuário principal.
3. **#3, botão sem ícone para criança que mal lê.** Afeta o público-alvo logo na tarefa principal.

Sugestão: tratar os três na próxima versão do protótipo e do código.

## Pontos positivos observados
- Os formulários mostram erro, sucesso e espera, e o foco vai para o primeiro campo inválido (heurísticas 1 e 9).
- Contraste, rótulos e navegação por teclado seguem o checklist de acessibilidade (`docs/acessibilidade.md`).
- O layout funciona em 360, 768 e 1280 px sem rolagem horizontal (a confirmar nos testes manuais).

## Pendências do relatório
- [ ] Capturas de tela de cada problema (pasta `docs/heuristica/`).
- [ ] Cada integrante confirmar os problemas e a severidade.
- [ ] Confirmar com o professor se o sistema avaliado pode ser este.
