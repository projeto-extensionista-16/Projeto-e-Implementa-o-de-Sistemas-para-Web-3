# Checklist de acessibilidade (WCAG AA)

- [x] Contraste de texto normal acima de 4,5:1 (pares do protótipo no Figma: texto #14161F sobre fundo #F7F8FA, 17,0:1; branco sobre primária #3730A3, 9,9:1; erro #B42318 sobre #FEF3F2, 6,0:1; sucesso #05603A sobre #ECFDF3)
- [x] Todo campo tem `label` associado
- [x] Erros anunciados com `aria-live` e ligados ao campo por `aria-describedby`
- [x] Foco visível (contorno de 3 px) em todos os controles
- [x] Link "Pular para o conteúdo"
- [x] Um `h1` por página, landmarks `header`, `nav`, `main`, `footer`
- [x] Alvos de toque de 48 px
- [x] Cor nunca é o único canal (ícone ⚠, texto "Erro:", "Sucesso:")
- [ ] Teste manual só com teclado em todas as telas
- [ ] Teste com leitor de tela (NVDA ou Orca)
- [ ] Teste em 360, 768 e 1280 px sem rolagem horizontal
