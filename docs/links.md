# Entrega Parcial 1 — Índice e Links Oficiais

**Disciplina:** Projeto e Implementação de Sistemas para Web III (SEaD — UNIVASF)  
**Docente:** Prof. Dr. José Rodrigues Torres Neto  
**Projeto:** Quadro de Tarefas com Estrelas  
**Equipe:** Eduardo Guerra, Edmilson, Erick Francisco, Karina e Rita  

---

## 1. Links Principais da Entrega

- **Repositório no GitHub (código, docs, evidências e histórico):**  
  https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3

- **Backlog e Quadro de Tarefas (GitHub Issues `#2` a `#13`):**  
  https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues

- **Protótipo de Alta Fidelidade no Figma (fluxo navegável):**  
  https://www.figma.com/design/sBkvfc69pFOr92kMOvwwOU/Quadro-de-Tarefas-com-Estrelas---Prot%C3%B3tipo?node-id=0-1&p=f&t=roIf0d6TtY81wSS9-0

- **Pull Request da Entrega 1 (revisão e merge na `main`):**  
  https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/pull/1

---

## 2. Mapa de Entregáveis (Checklist da Aula 05)

| Entregável | Evidência / Arquivo no Pacote e no Repositório |
|---|---|
| **Documento de planejamento** | `planejamento.pdf` (no repositório: `docs/planejamento.pdf` e `docs/planejamento.md`) |
| **Backlog e quadro de tarefas** | `backlog.pdf` + 12 Issues abertas/concluídas no GitHub (`docs/backlog.md`) |
| **Avaliação heurística** | `relatorio.pdf` + 3 capturas reais em `docs/heuristica/evidencias/` |
| **Protótipo de alta fidelidade** | Link do Figma acima + `docs/prototipo/README.md` e capturas em `1440px` e `390px` |
| **Views responsivas e componentes** | `app/*.html`, `app/assets/css/estilo.css` e `app/assets/js/componentes.js` |
| **Validação e feedback** | `app/assets/js/validacao.js`, `app/assets/js/paginas/*.js` e revalidação PHP em `api/` |
| **Checklist de acessibilidade** | `acessibilidade.pdf` com medições WCAG 2.1 AA e testes em Chrome Headless |
| **Repositório atualizado** | `README.md` com instruções (PHP e estático) + histórico de commits e PR #1 |

---

## 3. Como Executar Localmente

- **Com PHP (front-end + API em sessão):** `php -S localhost:8080 -t app api/router.php`
- **Sem PHP (servidor estático com simulação automática em `sessionStorage`):** `python -m http.server 8080 -d app`
