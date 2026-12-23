async function requisicao(metodo, url, corpo) {
    const resposta = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: corpo ? JSON.stringify(corpo) : undefined,
    });
    const dados = resposta.status === 204 ? {} : await resposta.json().catch(() => ({}));
    return { ok: resposta.ok, status: resposta.status, dados };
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
