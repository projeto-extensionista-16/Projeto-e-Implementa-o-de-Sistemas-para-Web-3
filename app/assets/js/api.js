const CHAVE_SESSAO = 'estrelas_responsavel';
const CHAVE_TAREFAS = 'estrelas_tarefas';
const ICONES_VALIDOS = new Set(['escova', 'cama', 'livro', 'urso']);

const TAREFAS_INICIAIS = [
    { id: 1, nome: 'Escovar os dentes', icone: 'escova', estrelas: 1, feita: false },
    { id: 2, nome: 'Arrumar a cama', icone: 'cama', estrelas: 2, feita: false },
    { id: 3, nome: 'Fazer a lição', icone: 'livro', estrelas: 3, feita: false },
];

function lerTarefas() {
    const salvo = sessionStorage.getItem(CHAVE_TAREFAS);
    if (salvo) return JSON.parse(salvo);
    sessionStorage.setItem(CHAVE_TAREFAS, JSON.stringify(TAREFAS_INICIAIS));
    return structuredClone(TAREFAS_INICIAIS);
}

function estadoQuadro() {
    const tarefas = lerTarefas();
    const total = tarefas.filter((t) => t.feita).reduce((soma, t) => soma + t.estrelas, 0);
    return { tarefas, total };
}

function simuladorLocal(metodo, url, corpo = {}) {
    const responsavel = sessionStorage.getItem(CHAVE_SESSAO);

    if (metodo === 'POST' && url === '/api/login') {
        const email = String(corpo.email ?? '').trim();
        const senha = String(corpo.senha ?? '');
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && senha.length >= 6) {
            sessionStorage.setItem(CHAVE_SESSAO, email);
            return { ok: true, status: 200, dados: { email } };
        }
        return { ok: false, status: 401, dados: { erro: 'E-mail ou senha incorretos. Confira os dados e tente de novo.' } };
    }

    if (metodo === 'POST' && url === '/api/logout') {
        sessionStorage.removeItem(CHAVE_SESSAO);
        sessionStorage.removeItem(CHAVE_TAREFAS);
        return { ok: true, status: 204, dados: {} };
    }

    if (!responsavel) {
        return { ok: false, status: 401, dados: { erro: 'Faça login para continuar.' } };
    }

    if (metodo === 'GET' && url === '/api/sessao') {
        return { ok: true, status: 200, dados: { email: responsavel } };
    }

    if (metodo === 'GET' && url === '/api/tarefas') {
        return { ok: true, status: 200, dados: estadoQuadro() };
    }

    if (metodo === 'POST' && url === '/api/tarefas') {
        const nome = String(corpo.nome ?? '').trim();
        const estrelas = Number(corpo.estrelas);
        const icone = ICONES_VALIDOS.has(corpo.icone) ? corpo.icone : 'urso';
        const erros = {};
        if (!nome || [...nome].length > 40) {
            erros.nome = 'Digite o nome da tarefa com até 40 letras.';
        }
        if (!Number.isInteger(estrelas) || estrelas < 1 || estrelas > 5) {
            erros.estrelas = 'Escolha de 1 a 5 estrelas.';
        }
        if (Object.keys(erros).length > 0) {
            return { ok: false, status: 422, dados: { erros } };
        }
        const tarefas = lerTarefas();
        tarefas.push({ id: tarefas.length + 1, nome, icone, estrelas, feita: false });
        sessionStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
        return { ok: true, status: 201, dados: {} };
    }

    const concluir = url.match(/^\/api\/tarefas\/(\d+)\/concluir$/);
    if (metodo === 'POST' && concluir) {
        const id = Number(concluir[1]);
        const tarefas = lerTarefas();
        const tarefa = tarefas.find((t) => t.id === id && !t.feita);
        if (!tarefa) {
            return { ok: false, status: 404, dados: { erro: 'Tarefa não encontrada ou já concluída.' } };
        }
        tarefa.feita = true;
        sessionStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
        return { ok: true, status: 200, dados: { tarefa, ...estadoQuadro() } };
    }

    return { ok: false, status: 404, dados: { erro: 'Rota não encontrada.' } };
}

async function requisicao(metodo, url, corpo) {
    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: { 'Content-Type': 'application/json' },
            body: corpo ? JSON.stringify(corpo) : undefined,
        });
        const tipo = resposta.headers.get('content-type') ?? '';
        if (resposta.status === 204 || tipo.includes('application/json')) {
            const dados = resposta.status === 204 ? {} : await resposta.json().catch(() => ({}));
            return { ok: resposta.ok, status: resposta.status, dados };
        }
    } catch {
        // Sem back-end PHP ativo: segue para a simulação local em sessionStorage.
    }
    return simuladorLocal(metodo, url, corpo);
}

export const api = {
    login: (email, senha) => requisicao('POST', '/api/login', { email, senha }),
    logout: () => requisicao('POST', '/api/logout'),
    sessao: () => requisicao('GET', '/api/sessao'),
    listarTarefas: () => requisicao('GET', '/api/tarefas'),
    criarTarefa: (tarefa) => requisicao('POST', '/api/tarefas', tarefa),
    concluirTarefa: (id) => requisicao('POST', `/api/tarefas/${id}/concluir`),
};

export async function exigirLogin() {
    const { ok } = await api.sessao();
    if (!ok) {
        window.location.href = 'login.html';
    }
    return ok;
}
