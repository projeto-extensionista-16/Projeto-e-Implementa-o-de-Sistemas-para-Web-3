# Documento de Planejamento — Quadro de Tarefas com Estrelas

**Disciplina:** Projeto e Implementação de Sistemas para Web III (SEaD — UNIVASF)  
**Docente:** Prof. Dr. José Rodrigues Torres Neto  
**Entrega:** Entrega Parcial 1 — Planejamento e Interface Responsiva  
**Repositório:** https://github.com/projeto-extensionista-16/Projeto-e-Implementa-o-de-Sistemas-para-Web-3  
**Protótipo Figma:** https://www.figma.com/design/sBkvfc69pFOr92kMOvwwOU/Quadro-de-Tarefas-com-Estrelas---Prot%C3%B3tipo?node-id=0-1&p=f&t=roIf0d6TtY81wSS9-0  

---

## 1. Equipe e Divisão de Papéis

| Integrante | Área Principal | Responsabilidades na Entrega 1 e Evolução |
|---|---|---|
| **Eduardo Guerra** | Front-end / Modelagem | Estruturação semântica HTML5, responsividade CSS, acessibilidade WCAG AA, modelagem conceitual/lógica (DER) |
| **Erick Francisco** | Front-end / Back-end | Arquitetura inicial em camadas (PHP DTOs, Use Cases, Repositories), componentes JS modulares, prototipação no Figma |
| **Rita** | Back-end / Qualidade | Regras de negócio em PHP, autenticação do responsável, validação no servidor e revisão heurística |
| **Edmilson** | Banco de Dados / Planejamento | Modelagem de dados, dicionário de dados, planejamento ágil e revisão dos critérios de aceite |
| **Karina** | Banco de Dados / Documentação | Integridade relacional, proteção de dados (LGPD), documentação de requisitos e acessibilidade |

---

## 2. Problema Real e Ponto de Partida

### Problema
Crianças de 6 a 10 anos frequentemente esquecem ou sentem pouca motivação para cumprir tarefas simples da rotina diária (escovar os dentes, arrumar a cama, fazer a lição, guardar brinquedos). Os adultos responsáveis, por sua vez, acabam dependendo de lembretes verbais repetitivos ou planilhas/anotações em papel difíceis de acompanhar pelo celular.

### Ponto de Partida (Escopo de Web II → Evolução em Web III)
O ponto de partida do projeto é um sistema web em PHP com arquitetura em camadas (DTOs, Use Cases e Repositories) e interface inicial centrada em quatro fluxos principais: **Login do responsável**, **Quadro de tarefas**, **Cadastro de nova tarefa** e **Tela de recompensa (Parabéns)**.  

Na evolução proposta para **Web III**, o sistema é reestruturado em três módulos:
- **Módulo 1 (Atual — Planejamento e Interface):** avaliação heurística de usabilidade, prototipação em alta fidelidade no Figma com design system mínimo, implementação responsiva mobile-first (`360px` a `1440px`), componentes reutilizáveis, validação no cliente com feedback imediato e conformidade com acessibilidade **WCAG 2.1 AA**.
- **Módulo 2 (Banco de Dados, API e Segurança):** substituição do armazenamento temporário em sessão por banco relacional (migrations, seeds, PDO), endpoints completos de edição/exclusão/desfazer e boas práticas de segurança e LGPD (minimização de dados infantis).
- **Módulo 3 (Qualidade e Publicação):** relatórios de progresso semanal, gráficos de estrelas, testes automatizados e publicação em ambiente de produção.

---

## 3. Objetivos do Projeto

### Objetivo Geral
Desenvolver uma aplicação web responsiva, acessível e intuitiva que transforme a rotina doméstica infantil em um quadro visual de tarefas com recompensa em estrelas, permitindo que o adulto gerencie atividades e a criança acompanhe e conclua suas missões com autonomia.

### Objetivos Específicos (Entrega 1)
1. Planejar o escopo viável do projeto com requisitos testáveis e backlog priorizado em histórias de usuário.
2. Inspecionar a usabilidade do fluxo principal por meio das **10 Heurísticas de Nielsen**, priorizando correções de alto impacto.
3. Construir protótipo navegável de alta fidelidade no Figma com estados padrão, foco, erro e sucesso.
4. Implementar as 4 telas responsivas em **HTML5 semântico**, **CSS3 puro mobile-first** e **JavaScript modular**, garantindo validação, prevenção de envio duplicado e conformidade **WCAG AA**.

---

## 4. Público-Alvo e Personas

### Público-Alvo
- **Adultos responsáveis** (pais, mães, tutores): gerenciam o acesso, cadastram as tarefas diárias e acompanham o saldo de estrelas.
- **Crianças de 6 a 10 anos** (em fase de alfabetização): visualizam seus cards de tarefa no celular ou computador e marcam as atividades concluídas com poucos toques.

> **Princípio de privacidade (LGPD):** apenas o adulto realiza login com e-mail e senha; da criança armazena-se no máximo um apelido, sem coleta de dados sensíveis ou exposição pública.

### Persona 1 — Mariana Souza (Adulta Responsável)
- **Perfil:** 34 anos, analista administrativa, mãe de um menino de 7 anos. Acessa o sistema principalmente pelo celular à noite ou pela manhã antes do trabalho.
- **Objetivo:** Cadastrar as tarefas do dia em menos de 1 minuto e acompanhar rapidamente o que já foi cumprido sem precisar cobrar o filho o tempo todo.
- **Frustrações:** Formulários confusos no celular, perda de dados digitados após erro de validação, falta de confirmação clara ao salvar.
- **Tarefa Central (T1 e T2):** Entrar na conta, cadastrar uma nova tarefa com ícone e quantidade de estrelas e verificar se apareceu no quadro.
- **Jornada Resumida:**
  1. *Descoberta/Acesso:* Abre o link no celular e digita e-mail e senha.
  2. *Cadastro:* Toca em **+ Nova tarefa**, informa nome, escolhe o ícone e define de 1 a 5 estrelas.
  3. *Validação e Salvamento:* Recebe feedback imediato se faltar algum campo ou vê `"Salvando..."` seguido de alerta de sucesso no quadro.
  4. *Acompanhamento:* Confere o progresso na barra superior e o saldo de estrelas acumulado.

### Persona 2 — Lucas (Criança — 7 anos)
- **Perfil:** Estudante do 2º ano do ensino fundamental, está consolidando a leitura e usa o tablet ou o celular da mãe sob supervisão.
- **Objetivo:** Entender visualmente o que precisa fazer hoje, marcar a tarefa como concluída com um toque grande e ver quantas estrelas ganhou.
- **Frustrações:** Botões pequenos difíceis de tocar, textos longos ou técnicos, telas sem resposta visual imediata após clicar.
- **Tarefa Central (T3):** Localizar uma tarefa no quadro, tocar em **Concluir** e visualizar a recompensa na tela de **Parabéns**.
- **Jornada Resumida:**
  1. *Visualização:* Abre o quadro já autenticado pela mãe e identifica as tarefas pelos ícones e títulos curtos.
  2. *Execução:* Conclui a atividade fora da tela e toca no botão **Concluir** (`>= 44px`).
  3. *Recompensa:* Visualiza a tela **Parabéns!** com o selo de estrela, a quantidade ganha e o novo total atualizado.
  4. *Retorno:* Toca em **Voltar ao quadro** e vê a tarefa marcada como `✓ Feita`.

---

## 5. Levantamento de Requisitos

### Requisitos Funcionais (RF)
| ID | Requisito (verificável) | Módulo |
|---|---|---|
| **RF01** | O sistema permite que o responsável entre com e-mail válido e senha de no mínimo 6 caracteres. | Módulo 1 |
| **RF02** | O sistema exibe o quadro com todas as tarefas em cards contendo ícone, nome, quantidade de estrelas e ação de conclusão. | Módulo 1 |
| **RF03** | O sistema exibe barra de progresso e saldo total de estrelas somando apenas tarefas concluídas. | Módulo 1 |
| **RF04** | O responsável pode cadastrar nova tarefa informando nome (1 a 40 caracteres), ícone e estrelas (1 a 5). | Módulo 1 |
| **RF05** | Ao concluir uma tarefa pendente, o sistema redireciona para a tela de recompensa exibindo o ganho e o total atualizado. | Módulo 1 |
| **RF06** | O responsável pode editar, excluir (com confirmação) ou desfazer a conclusão de uma tarefa. | Módulo 2 |
| **RF07** | O sistema persiste usuários e tarefas em banco de dados relacional com API REST. | Módulo 2 |

### Requisitos Não Funcionais (RNF)
| ID | Requisito (verificável) |
|---|---|
| **RNF01** | As 4 telas funcionam sem rolagem horizontal nas larguras `360px`, `768px`, `1280px` e `1440px`. |
| **RNF02** | A interface utiliza HTML5 semântico (`header`, `nav`, `main`, `footer`), um único `<h1>` por página e CSS puro mobile-first. |
| **RNF03** | O JavaScript é organizado em ES Modules (`type="module"`), sem variáveis globais soltas e sem scripts/eventos inline no HTML. |
| **RNF04** | Todos os formulários validam os campos no cliente (Constraint Validation API), bloqueiam envio duplicado e exibem estados de erro, espera e sucesso. |
| **RNF05** | A interface atende à **WCAG 2.1 nível AA**: contraste mínimo `4,5:1` (texto normal) e `3:1` (foco/componentes), alvos de toque `>= 44px` e navegação integral por teclado. |

### Regras de Negócio (RN)
| ID | Regra |
|---|---|
| **RN01** | Somente o adulto responsável possui autenticação por e-mail e senha; dados pessoais da criança não são exigidos. |
| **RN02** | Uma tarefa só pode receber entre **1 e 5 estrelas** e nome de até **40 caracteres**. |
| **RN03** | Cada tarefa concluída soma suas estrelas ao saldo apenas uma vez (idempotência na conclusão). |
| **RN04** | Toda validação feita no JavaScript do cliente deve ser revalidada no servidor PHP (`NovaTarefaDto`, `AutenticarResponsavel`). |

---

## 6. Funcionalidades da Evolução (Módulos 1, 2 e 3)

### Módulo 1 — Interface e Usabilidade (Entrega Atual)
- Fluxo completo navegável em alta fidelidade no Figma (`Login → Quadro → Nova Tarefa → Parabéns`).
- 4 views responsivas com componentes reutilizáveis (`botão`, `campo`, `seleção`, `cardTarefa`, `alerta`).
- Validação acessível nos formulários com `aria-invalid`, `aria-describedby`, `aria-live="polite"` e foco automático no primeiro campo com erro.
- Modo híbrido da API no front-end: comunica com o back-end PHP (`/api/*`) e possui simulação automática em `sessionStorage` caso seja aberto em servidor estático.

### Módulo 2 — Persistência, CRUD Completo e Melhorias Heurísticas
- Correção dos 3 problemas críticos levantados na Avaliação Heurística: persistência em banco de dados (MySQL/SQLite via PDO), opção de desfazer conclusão e ações de editar/excluir tarefa com diálogo de confirmação.
- Seletor visual de ícones e seletor clicável de 1 a 5 estrelas no cadastro.

### Módulo 3 — Qualidade, Relatórios e Publicação
- Histórico semanal de estrelas ganhas, filtro por status (pendentes/feitas), testes automatizados e publicação em produção.

---

## 7. Planejamento Ágil (Scrum na Disciplina)

- **Product Goal:** *Oferecer às famílias um quadro digital simples, acessível e motivador para acompanhar a rotina infantil com recompensas em estrelas, evoluindo do protótipo responsivo à aplicação web persistida e segura.*
- **Definition of Done (DoD) da Entrega 1:**
  - Código versionado no GitHub com participação da equipe.
  - `README.md` atualizado com problema, público, tecnologias e instruções de execução.
  - Telas funcionando localmente em `360px`, `768px` e `1280px` sem rolagem horizontal.
  - Documentação completa em `docs/`: planejamento, avaliação heurística com evidências, backlog e checklist de acessibilidade.
