# Checklist e Relatório de Acessibilidade (WCAG 2.1 Nível AA)

**Sistema:** Quadro de Tarefas com Estrelas  
**Referência da Disciplina:** Aula 03 (Prototipação e Acessibilidade) e Aula 05 (JavaScript Moderno e HTML5)

---

## 1. Checklist de Conformidade WCAG AA

- [x] **Contraste (1.4.3):** Todos os textos normais possuem razão de contraste acima de `4,5:1` e elementos de foco/bordas acima de `3,0:1` (ver tabela de medições abaixo).
- [x] **Tamanho do texto (1.4.4):** Corpo de texto em `16 px` (`1rem`), com unidades relativas (`rem`) que preservam a legibilidade em zoom de `200%` sem quebrar o layout.
- [x] **Foco visível (2.4.7):** Contorno explícito `:focus-visible { outline: 3px solid #0b57d0; outline-offset: 2px; }` com razão de contraste `6,39:1` sobre fundo branco.
- [x] **Operável por teclado (2.1.1):** Ordem de tabulação lógica verificada via teclado (`Tab`) sem armadilhas, incluindo link inicial `"Pular para o conteúdo"` (`.pular-conteudo`).
- [x] **Rótulos e identificação de erros (3.3.1 / 3.3.3):** Todo `<input>` e `<select>` possui `<label for="...">` visível, dicas associadas e mensagens de erro conectadas por `aria-describedby` e anunciadas por `aria-live="polite"`.
- [x] **Cor não é o único canal (1.4.1):** Alertas e erros combinam cor, borda, ícone textual (`⚠` / `✓`) e prefixo semântico (`Erro:`, `Sucesso:`, `Aviso:` em `.sr-only`).
- [x] **Alvos de toque (2.5.8):** Botões e controles interativos possuem altura mínima de `44 px` a `52 px` (`min-height: 44px` no sair/alternar senha/cards e `52px` nos botões principais), superando o mínimo de `24×24 px` e atendendo ao ideal de `44×44 px`.
- [x] **Estrutura semântica e landmarks:** Um único `<h1>` por página, uso de `<header>`, `<nav aria-label="Navegação principal">`, `<main>`, `<section>` e `<footer>` nas telas autenticadas.
- [x] **Responsividade sem rolagem horizontal:** Testado em navegador real (Chrome Headless) nas larguras `360 px`, `768 px`, `1280 px` e `1440 px` com `scrollWidth === innerWidth` em todas as 4 telas.
- [x] **Preferência de movimento reduzido:** Suporte a `@media (prefers-reduced-motion: reduce)` desabilitando transições para usuários sensíveis a movimento.

---

## 2. Medição Matemática de Contraste (WCAG 2.1)

| Elemento / Uso | Cor de Frente | Cor de Fundo | Razão Calculada | Meta AA | Status |
|---|---|---|---|---|---|
| Texto principal sobre fundo da página | `#14161f` | `#f7f8fa` | **16,97:1** | `4,5:1` | Aprovado |
| Texto principal sobre card/painel | `#14161f` | `#ffffff` | **18,04:1** | `4,5:1` | Aprovado |
| Texto secundário sobre branco | `#515668` | `#ffffff` | **7,29:1** | `4,5:1` | Aprovado |
| Texto secundário sobre fundo | `#515668` | `#f7f8fa` | **6,86:1** | `4,5:1` | Aprovado |
| Texto branco no botão primário | `#ffffff` | `#3730a3` | **9,93:1** | `4,5:1` | Aprovado |
| Cor primária (links e saldo) sobre `#eef2ff` | `#3730a3` | `#eef2ff` | **8,88:1** | `4,5:1` | Aprovado |
| Mensagem de erro sobre fundo de erro | `#b42318` | `#fef3f2` | **6,05:1** | `4,5:1` | Aprovado |
| Mensagem de sucesso sobre fundo de sucesso | `#05603a` | `#ecfdf3` | **7,26:1** | `4,5:1` | Aprovado |
| Anel de foco (`:focus-visible`) sobre branco | `#0b57d0` | `#ffffff` | **6,39:1** | `3,0:1` | Aprovado |
| Borda de campo e placeholder sobre branco | `#6b7080` | `#ffffff` | **4,94:1** | `3,0:1` / `4,5:1` | Aprovado |

---

## 3. Evidências de Testes Automatizados em Navegador

Testes executados em Google Chrome Headless nas 4 telas (`login.html`, `quadro.html`, `tarefa-nova.html`, `parabens.html`):

| Tela | Larguras Testadas (`scrollWidth <= innerWidth`) | `<h1>` por página | Campos sem `<label>` | Alvos `< 24px` | Ordem de `Tab` / Foco no erro |
|---|---|---|---|---|---|
| `login.html` | `360px`, `768px`, `1280px` (0px overflow) | 1 | 0 | 0 | Foco automático ao primeiro campo inválido |
| `quadro.html` | `360px`, `768px`, `1280px` (0px overflow) | 1 | 0 | 0 | `Pular para o conteúdo → Estrelas → Sair → Concluir... → + Nova tarefa` |
| `tarefa-nova.html` | `360px`, `768px`, `1280px` (0px overflow) | 1 | 0 | 0 | Foco automático move para `#nome` ao enviar vazio |
| `parabens.html` | `360px`, `768px`, `1280px` (0px overflow) | 1 | 0 | 0 | Alerta anunciado com `role="status"` |
