# Quadro de Tarefas com Estrelas

Projeto da disciplina Projeto e Implementação de Sistemas para Web III (UNIVASF).
Equipe: Eduardo, Edmilson, Erick, Karina e Rita (divisão de papéis abaixo).

## Problema
Crianças de 6 a 10 anos nem sempre lembram ou se motivam a fazer as tarefas do dia. O sistema transforma a rotina em um quadro visual com recompensas em estrelas.

## Público
Crianças de 6 a 10 anos e os adultos responsáveis. Só o adulto faz login; da criança guardamos no máximo um apelido.

## Equipe e divisão de papéis

| Área | Integrantes | Responsabilidades |
|------|-------------|-------------------|
| Frontend | Eduardo, Erick | Interface web mobile-first (login, quadro, cadastro de tarefa, parabéns), componentes reutilizáveis, validação e feedback nos formulários, acessibilidade e consumo da API |
| Backend | Rita, Erick | API em PHP, regras de negócio (use cases), autenticação do responsável, validação no servidor |
| Banco de Dados e Modelagem | Edmilson, Karina, Eduardo | Modelagem conceitual e lógica (DER), dicionário de dados, integridade relacional e proteção dos dados |

## Funcionalidades
- Login do responsável, com erro claro
- Quadro de tarefas (cards com ícone, nome, botão "Feito" e total de estrelas)
- Cadastro de tarefa com validação
- Tela de parabéns após concluir uma tarefa

## Tecnologias
- **api/**: PHP sem framework, devolvendo JSON, em camadas (DTOs, use cases, repositories), inspirada na arquitetura do projeto AgendaDeVoo.
- **app/**: HTML5 semântico, CSS puro mobile-first (Flexbox e Grid) e JavaScript em módulos. Sem framework CSS: o CSS puro basta para quatro telas e facilita o controle de acessibilidade.

## Como rodar
```bash
php -S localhost:8080 -t app api/router.php
```
Abra http://localhost:8080. O `router.php` é só para desenvolvimento: manda `/api/*` para a API e serve o resto de `app/`. Login de demonstração: qualquer e-mail válido e senha com 6 ou mais caracteres. Os dados ficam na sessão (protótipo, sem banco).

## Estrutura
Front-end e back-end ficam separados no mesmo repositório:

- `api/public/index.php`: rotas da API (`/api/login`, `/api/tarefas`, `/api/tarefas/{id}/concluir`)
- `api/src/Dtos/`: entrada de dados e validação no servidor
- `api/src/UseCases/`: regras de negócio, uma classe por ação, com método `execute()`
- `api/src/Repositories/`: acesso aos dados (hoje na sessão; troca por banco sem mexer nos use cases)
- `app/*.html`: páginas (login, quadro, nova tarefa, parabéns)
- `app/assets/css/`: estilos
- `app/assets/js/`: `api.js` (chamadas HTTP), `componentes.js` (botão, campo, card, alerta), `validacao.js`, `layout.js` e `paginas/` (um módulo por tela)
- `docs/`: backlog, avaliação heurística, protótipo e checklist de acessibilidade

## Documentação
- [Backlog](docs/backlog.md)
- [Checklist de acessibilidade](docs/acessibilidade.md)
- Protótipo Figma: ver `docs/prototipo/`
