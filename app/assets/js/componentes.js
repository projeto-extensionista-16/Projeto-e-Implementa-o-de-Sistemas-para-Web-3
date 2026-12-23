function el(tag, classe, texto) {
    const no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined) no.textContent = texto;
    return no;
}

export function botao(rotulo, { tipo = 'submit', classe = '', rotuloAcessivel } = {}) {
    const b = el('button', `btn ${classe}`.trim());
    b.type = tipo;
    b.append(el('span', 'btn__texto', rotulo));
    if (rotuloAcessivel) b.setAttribute('aria-label', rotuloAcessivel);
    return b;
}

const ICONES = {
    email: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    senha: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    olho: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
};

function iconeSvg(nome, classe) {
    const span = el('span', classe);
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = ICONES[nome];
    return span;
}

export function campo({ id, rotulo, tipo = 'text', dica = '', icone = '', alternarSenha = false, atributos = {} }) {
    const bloco = el('div', 'campo');
    const label = el('label', 'campo__rotulo', rotulo);
    label.htmlFor = id;
    bloco.append(label);

    const descricao = [`${id}-erro`];
    if (dica) {
        const p = el('p', 'campo__dica', dica);
        p.id = `${id}-dica`;
        descricao.push(p.id);
        bloco.append(p);
    }

    const entrada = el('input', 'campo__entrada');
    entrada.id = id;
    entrada.name = id;
    entrada.type = tipo;
    entrada.setAttribute('aria-describedby', descricao.join(' '));
    Object.entries(atributos).forEach(([nome, valor]) => entrada.setAttribute(nome, valor));

    const erro = el('p', 'campo__erro');
    erro.id = `${id}-erro`;
    erro.setAttribute('aria-live', 'polite');

    if (icone) {
        const grupo = el('div', 'campo__grupo');
        entrada.classList.add('campo__entrada--icone');
        grupo.append(iconeSvg(icone, 'campo__icone'), entrada);
        if (alternarSenha) {
            entrada.classList.add('campo__entrada--alternar');
            const alternar = el('button', 'campo__alternar');
            alternar.type = 'button';
            alternar.setAttribute('aria-label', 'Mostrar senha');
            alternar.setAttribute('aria-pressed', 'false');
            alternar.append(iconeSvg('olho', ''));
            alternar.addEventListener('click', () => {
                const visivel = entrada.type === 'password';
                entrada.type = visivel ? 'text' : 'password';
                alternar.setAttribute('aria-pressed', String(visivel));
                alternar.setAttribute('aria-label', visivel ? 'Ocultar senha' : 'Mostrar senha');
            });
            grupo.append(alternar);
        }
        bloco.append(grupo, erro);
    } else {
        bloco.append(entrada, erro);
    }
    return bloco;
}

export function selecao({ id, rotulo, opcoes }) {
    const bloco = el('div', 'campo');
    const label = el('label', 'campo__rotulo', rotulo);
    label.htmlFor = id;
    const select = el('select', 'campo__entrada');
    select.id = id;
    select.name = id;
    select.required = true;
    select.setAttribute('aria-describedby', `${id}-erro`);
    Object.entries(opcoes).forEach(([valor, texto]) => {
        const o = el('option', '', texto);
        o.value = valor;
        select.append(o);
    });
    const erro = el('p', 'campo__erro');
    erro.id = `${id}-erro`;
    erro.setAttribute('aria-live', 'polite');
    bloco.append(label, select, erro);
    return bloco;
}

const TIPOS_ALERTA = {
    erro: { icone: '⚠ ', titulo: 'Erro: ', papel: 'alert' },
    sucesso: { icone: '✓ ', titulo: 'Sucesso: ', papel: 'status' },
    info: { icone: '', titulo: 'Aviso: ', papel: 'status' },
};

export function alerta(mensagem, tipo = 'erro') {
    const { icone, titulo, papel } = TIPOS_ALERTA[tipo];
    const a = el('div', `alerta alerta--${tipo}`);
    a.setAttribute('role', papel);
    const marca = el('span', '', icone);
    marca.setAttribute('aria-hidden', 'true');
    a.append(marca, el('span', 'sr-only', titulo), document.createTextNode(mensagem));
    return a;
}

export function iconeTarefa(chave) {
    const img = el('img', 'card__icone');
    img.src = `assets/img/icones/${chave}.svg`;
    img.alt = '';
    img.width = 48;
    img.height = 48;
    return img;
}

export function cardTarefa(tarefa, aoConcluir) {
    const card = el('li', 'card');
    const estrelas = el('p', 'card__estrelas', `★ ${tarefa.estrelas} ${tarefa.estrelas === 1 ? 'estrela' : 'estrelas'}`);
    const corpo = el('div', 'card__corpo');
    corpo.append(el('h2', 'card__titulo', tarefa.nome), estrelas);
    card.append(iconeTarefa(tarefa.icone), corpo);

    if (tarefa.feita) {
        card.append(el('span', 'card__status', 'Feita'));
    } else {
        const b = botao('Concluir', {
            tipo: 'button',
            classe: 'btn--card',
            rotuloAcessivel: `Concluir a tarefa ${tarefa.nome}`,
        });
        b.addEventListener('click', () => aoConcluir(tarefa, b));
        card.append(b);
    }
    return card;
}
