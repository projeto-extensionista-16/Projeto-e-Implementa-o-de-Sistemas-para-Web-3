import { api, exigirLogin } from '../api.js';
import { alerta, cardTarefa } from '../componentes.js';
import { atualizarSaldo, montarLayout } from '../layout.js';

const mensagem = document.getElementById('mensagem');
const lista = document.getElementById('lista');

async function concluir(tarefa, botao) {
    botao.disabled = true;
    botao.setAttribute('aria-busy', 'true');
    botao.querySelector('.btn__texto').textContent = 'Salvando…';
    const { ok, dados } = await api.concluirTarefa(tarefa.id);
    if (ok) {
        const parametros = new URLSearchParams({ nome: tarefa.nome, estrelas: tarefa.estrelas });
        window.location.href = `parabens.html?${parametros}`;
        return;
    }
    mensagem.replaceChildren(alerta(dados.erro ?? 'Não foi possível salvar. Tente de novo.'));
    await carregar();
}

async function carregar() {
    const { ok, dados } = await api.listarTarefas();
    if (!ok) {
        mensagem.replaceChildren(alerta('Não foi possível carregar as tarefas.'));
        return;
    }
    const feitas = dados.tarefas.filter((t) => t.feita).length;
    const total = dados.tarefas.length;
    const percentual = total ? Math.round((feitas / total) * 100) : 0;

    atualizarSaldo(dados.total);
    document.getElementById('resumo').textContent = `${feitas} de ${total} ${total === 1 ? 'tarefa concluída' : 'tarefas concluídas'}`;
    document.getElementById('barra').style.width = `${percentual}%`;
    document.getElementById('progresso').setAttribute('aria-valuenow', String(percentual));
    lista.replaceChildren(...dados.tarefas.map((t) => cardTarefa(t, concluir)));
    if (!total) {
        mensagem.replaceChildren(alerta('Nenhuma tarefa ainda. Toque em "Nova tarefa" para criar a primeira.', 'info'));
    }
}

if (await exigirLogin()) {
    montarLayout({ autenticado: true });
    if (new URLSearchParams(window.location.search).has('nova')) {
        mensagem.append(alerta('Tarefa salva com sucesso.', 'sucesso'));
    }
    await carregar();
}
