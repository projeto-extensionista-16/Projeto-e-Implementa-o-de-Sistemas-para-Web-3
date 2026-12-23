# Quadro de Tarefas com Estrelas

Projeto da disciplina **Projeto e Implementação de Sistemas para Web III (SEaD — UNIVASF)**.  
Equipe: **Eduardo Guerra, Edmilson, Erick Francisco, Karina e Rita** (divisão de papéis abaixo).

- **Protótipo no Figma:** [Quadro de Tarefas com Estrelas — Protótipo](https://www.figma.com/design/sBkvfc69pFOr92kMOvwwOU/Quadro-de-Tarefas-com-Estrelas---Prot%C3%B3tipo?node-id=0-1&p=f&t=roIf0d6TtY81wSS9-0)
- **Repositório GitHub:** https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3

---

## Problema
Crianças de 6 a 10 anos nem sempre lembram ou se motivam a fazer as tarefas do dia. O sistema transforma a rotina em um quadro visual com recompensas em estrelas.

## Público
Crianças de 6 a 10 anos e os adultos responsáveis. Só o adulto faz login; da criança guardamos no máximo um apelido.

## Equipe e divisão de papéis

| Área | Integrantes | Responsabilidades |
|------|-------------|-------------------|
| Frontend e Design | Eduardo, Erick | Interface web mobile-first (login, quadro, cadastro de tarefa, parabéns), componentes reutilizáveis, validação e feedback nos formulários, acessibilidade e consumo da API |
| Backend | Rita, Erick | API em PHP, regras de negócio (use cases), autenticação do responsável, validação no servidor |
| Banco de Dados e Documentação | Edmilson, Karina, Eduardo | Modelagem conceitual e lógica (DER), dicionário de dados, integridade relacional, proteção dos dados e documentação |

## Funcionalidades
- Login do responsável, com validação acessível e feedback de erro claro
- Quadro de tarefas (cards com ícone, nome, botão "Concluir", barra de progresso e total de estrelas)
- Cadastro de tarefa com validação no cliente e no servidor
- Tela de parabéns após concluir uma tarefa com atualização de saldo

## Tecnologias
- **api/**: PHP sem framework, devolvendo JSON, em camadas (DTOs, use cases, repositories).
- **app/**: HTML5 semântico (`header`, `nav`, `main`, `footer`), CSS puro mobile-first (Flexbox e Grid) e JavaScript em módulos (`type="module"`). Sem framework CSS: o CSS puro basta para as quatro telas e garante controle total de contraste, foco e responsividade.

## Como rodar

### Opção 1 — Com servidor PHP (front-end + API em sessão)
```bash
php -S localhost:8080 -t app api/router.php
```

### Opção 2 — Apenas front-end estático (sem PHP instalado)
```bash
python -m http.server 8080 -d app
```
*(Ou use `npx serve app` / Live Server no VS Code. Quando o back-end PHP não está ativo, `app/assets/js/api.js` ativa automaticamente a simulação em `sessionStorage` mantendo as mesmas regras de validação.)*

Abra `http://localhost:8080`. Login de demonstração: qualquer e-mail válido e senha com 6 ou mais caracteres.

## Estrutura
Front-end e back-end ficam separados no mesmo repositório:

- `api/public/index.php`: rotas da API (`/api/login`, `/api/tarefas`, `/api/tarefas/{id}/concluir`)
- `api/src/Dtos/`: entrada de dados e validação no servidor
- `api/src/UseCases/`: regras de negócio, uma classe por ação, com método `execute()`
- `api/src/Repositories/`: acesso aos dados (hoje na sessão; troca por banco sem mexer nos use cases)
- `app/*.html`: páginas (`login.html`, `quadro.html`, `tarefa-nova.html`, `parabens.html`)
- `app/assets/css/`: estilos (`estilo.css`)
- `app/assets/js/`: `api.js` (chamadas HTTP + fallback local), `componentes.js` (botão, campo, seleção, card, alerta), `validacao.js`, `layout.js` e `paginas/` (um módulo por tela)
- `docs/`: planejamento, backlog, avaliação heurística, protótipo e checklist de acessibilidade

## Documentação e Entregáveis (Entrega Parcial 1)
- **Índice e Links Oficiais:** [docs/links.pdf](docs/links.pdf) ([versão Markdown](docs/links.md))
- **Documento de Planejamento:** [docs/planejamento.pdf](docs/planejamento.pdf) ([versão Markdown](docs/planejamento.md))
- **Relatório de Avaliação Heurística:** [docs/heuristica/relatorio.pdf](docs/heuristica/relatorio.pdf) ([versão Markdown](docs/heuristica/relatorio.md) e [evidências](docs/heuristica/evidencias/))
- **Protótipo e Design System:** [docs/prototipo/README.md](docs/prototipo/README.md) ([Figma navegável](https://www.figma.com/design/sBkvfc69pFOr92kMOvwwOU/Quadro-de-Tarefas-com-Estrelas---Prot%C3%B3tipo?node-id=0-1&p=f&t=roIf0d6TtY81wSS9-0))
- **Backlog e Quadro Kanban:** [docs/backlog.pdf](docs/backlog.pdf) ([versão Markdown](docs/backlog.md) e [GitHub Issues](https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3/issues))
- **Checklist de Acessibilidade (WCAG AA):** [docs/acessibilidade.pdf](docs/acessibilidade.pdf) ([versão Markdown](docs/acessibilidade.md))
