import { api, exigirLogin } from '../api.js';
import { alerta } from '../componentes.js';
import { montarLayout } from '../layout.js';

if (await exigirLogin()) {
    montarLayout({ autenticado: true });

    const parametros = new URLSearchParams(window.location.search);
    const nome = parametros.get('nome');
    const ganhas = Number(parametros.get('estrelas'));
    if (nome && ganhas > 0) {
        const texto = `Você concluiu "${nome}" e ganhou ${ganhas} ${ganhas === 1 ? 'estrela' : 'estrelas'}!`;
        document.getElementById('mensagem').append(alerta(texto, 'sucesso'));
    }

    const { ok, dados } = await api.listarTarefas();
    if (ok) {
        const total = dados.total;
        document.getElementById('total-agora').textContent = `★ Agora você tem ${total} ${total === 1 ? 'estrela' : 'estrelas'}`;
    }
}
