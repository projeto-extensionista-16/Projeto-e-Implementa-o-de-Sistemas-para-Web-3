# Protótipo de Alta Fidelidade e Design System — Quadro de Tarefas com Estrelas

**Link do Protótipo Navegável no Figma:**  
https://www.figma.com/design/sBkvfc69pFOr92kMOvwwOU/Quadro-de-Tarefas-com-Estrelas---Prot%C3%B3tipo?node-id=0-1&p=f&t=roIf0d6TtY81wSS9-0

---

## 1. Fluxo Completo Navegável (4 Telas)

```text
[1. Login (login.html)] ──(Entrar válido)──▶ [2. Quadro (quadro.html)]
                                                  │              ▲
                                   (+ Nova tarefa)│              │(Salvar tarefa / Voltar)
                                                  ▼              │
                                         [3. Nova Tarefa (tarefa-nova.html)]
                                                  
[2. Quadro (quadro.html)] ──(Concluir tarefa)──▶ [4. Parabéns (parabens.html)] ──(Voltar ao quadro)──▶ [2. Quadro]
```

Todas as 4 telas possuem versão responsiva para **celular (`360 px` / `390 px`)**, **tablet (`768 px`)** e **desktop (`1280 px` / `1440 px`)**.

---

## 2. Design System Mínimo

### Paleta de Cores e Contraste (WCAG AA)
| Token CSS | Hexadecimal | Uso | Contraste verificado |
|---|---|---|---|
| `--cor-primaria` | `#3730a3` | Botões principais, marca e saldo | `9,93:1` com texto `#ffffff` |
| `--cor-texto` | `#14161f` | Títulos e texto principal | `16,97:1` sobre `#f7f8fa` |
| `--cor-secundario` | `#515668` | Subtítulos, dicas e rodapé | `7,29:1` sobre `#ffffff` |
| `--cor-foco` | `#0b57d0` | Contorno de foco de teclado (`3 px`) | `6,39:1` sobre `#ffffff` |
| `--cor-erro` / `--cor-erro-fundo` | `#b42318` / `#fef3f2` | Estados e alertas de erro | `6,05:1` |
| `--cor-sucesso` / `--cor-sucesso-fundo` | `#05603a` / `#ecfdf3` | Estados de sucesso e status "Feita" | `7,26:1` |

### Escala Tipográfica e Espaçamentos
- **Fonte base:** `Inter` (`16 px` / `1rem` no corpo, `1.625rem` para `h1`, `1.125rem` para destaques, `0.875rem` para dicas e rodapé).
- **Escala de espaçamento e raios:** múltiplos de `4 px` (`8px`, `12px`, `16px`, `24px`, `32px`); raios `10px` (controles), `14px` (cards) e `20px` (painéis).

### Componentes Reutilizáveis (`app/assets/js/componentes.js` + `app/assets/css/estilo.css`)
1. **Botão (`.btn`, `.btn--contorno`, `.btn--card`):** estados padrão, hover (`#2e2784`), foco (`3px solid #0b57d0`), espera (`disabled` + `aria-busy="true"` + texto *"Entrando…"* / *"Salvando…"*).
2. **Campo e Seleção (`.campo`, `.campo__entrada`, `.campo__erro`):** `<label>` visível, ícone opcional, alternância de visibilidade de senha (`aria-pressed`), estado de foco (`2px` sólido) e estado de erro (`aria-invalid="true"` + mensagem `⚠`).
3. **Card de Tarefa (`.card`):** ícone SVG, título, estrelas e ação de concluir (ou badge `✓ Feita`).
4. **Alerta (`.alerta--erro`, `.alerta--sucesso`, `.alerta--info`):** usado em `login.html`, `quadro.html`, `tarefa-nova.html` e `parabens.html` com `role="alert"` / `role="status"`.

---

## 3. Matriz Problema × Heurística × Tela (Aula 03)

| Problema identificado na Avaliação | Heurística de Nielsen | Tela do Protótipo / Sistema | Tratamento na Entrega 1 / Próxima Evolução |
|---|---|---|---|
| Formulário sem feedback claro ao enviar | H1 (Visibilidade do estado) / H9 (Erros) | `Login` e `Nova Tarefa` | **Tratado na Entrega 1:** alertas de erro/sucesso, estado de espera e foco no primeiro erro |
| Dificuldade de toque em botões no celular | H7 (Eficiência) / WCAG 2.5.8 | `Quadro` e `Login` | **Tratado na Entrega 1:** alvos de `44 px` a `52 px` e grade 1 coluna no mobile |
| Concluir tarefa sem opção de desfazer | H3 (Controle e liberdade) | `Quadro` | Planejado no Backlog (`US-09`) para a Sprint do Módulo 2 |
| Ausência de edição/exclusão de tarefas | H3 / H7 | `Quadro` | Planejado no Backlog (`US-10`) para a Sprint do Módulo 2 |
| Seleção textual de ícones e campo numérico de estrelas | H5 (Prevenção) / H6 (Reconhecimento) | `Nova Tarefa` | Planejado no Backlog (`US-11`) com seletor visual de ícones e estrelas |
| Dados perdidos ao encerrar sessão | H1 (Visibilidade do estado) | Geral (Sessão) | Planejado no Backlog (`US-12`) com persistência em banco via PDO no Módulo 2 |

---

## 4. Telas Capturadas (Desktop 1440 px e Mobile 390 px)

| Tela | Desktop (`1440 px`) | Mobile (`390 px`) |
|---|---|---|
| **Login** | [01-login-desktop.png](evidencias/01-login-desktop.png) | [01-login-mobile.png](evidencias/01-login-mobile.png) |
| **Quadro de Tarefas** | [02-quadro-desktop.png](evidencias/02-quadro-desktop.png) | [02-quadro-mobile.png](evidencias/02-quadro-mobile.png) |
| **Nova Tarefa** | [03-nova-tarefa-desktop.png](evidencias/03-nova-tarefa-desktop.png) | [03-nova-tarefa-mobile.png](evidencias/03-nova-tarefa-mobile.png) |
| **Parabéns** | [04-parabens-desktop.png](evidencias/04-parabens-desktop.png) | [04-parabens-mobile.png](evidencias/04-parabens-mobile.png) |
| **Estado de Erro (Validação)** | — | [05-validacao-cliente-erro.png](evidencias/05-validacao-cliente-erro.png) |
