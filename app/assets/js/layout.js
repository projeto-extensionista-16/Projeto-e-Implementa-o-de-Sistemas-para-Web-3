import { api } from './api.js';

export function atualizarSaldo(total) {
    const saldo = document.getElementById('saldo');
    if (!saldo) return;
    saldo.textContent = `★ ${total}`;
    saldo.setAttribute('aria-label', `${total} ${total === 1 ? 'estrela' : 'estrelas'} no total`);
}

export function montarLayout({ autenticado = false } = {}) {
    const topo = document.getElementById('topo');
    if (autenticado) {
        topo.className = 'barra';
        topo.innerHTML = `
            <div class="container barra__interno">
                <a class="barra__marca" href="quadro.html">Estrelas</a>
                <nav class="barra__lado" aria-label="Navegação principal">
                    <span class="saldo" id="saldo" role="status">★ 0</span>
                    <a class="barra__sair" href="login.html" id="sair">Sair</a>
                </nav>
            </div>`;
        document.getElementById('sair').addEventListener('click', async (evento) => {
            evento.preventDefault();
            await api.logout();
            window.location.href = 'login.html';
        });
        api.listarTarefas().then(({ ok, dados }) => ok && atualizarSaldo(dados.total));
    } else {
        topo.hidden = true;
    }

    const rodape = document.getElementById('rodape');
    rodape.className = 'rodape';
    rodape.textContent = 'Projeto e Implementação de Sistemas para Web III · UNIVASF';
}
