import { api, exigirLogin } from '../api.js';
import { botao, campo, selecao } from '../componentes.js';
import { montarLayout } from '../layout.js';
import { ativarValidacao } from '../validacao.js';

if (await exigirLogin()) {
    montarLayout({ autenticado: true });

    const mensagem = document.getElementById('mensagem');
    const formulario = document.getElementById('formulario');
    formulario.append(
        campo({
            id: 'nome', rotulo: 'Nome da tarefa',
            atributos: { required: '', maxlength: '40', placeholder: 'Ex.: Arrumar a cama' },
        }),
        selecao({
            id: 'icone', rotulo: 'Ícone',
            opcoes: { escova: 'Escovar os dentes', cama: 'Arrumar a cama', livro: 'Estudar ou ler', urso: 'Guardar os brinquedos' },
        }),
        campo({
            id: 'estrelas', rotulo: 'Quantidade de estrelas', tipo: 'number', dica: 'De 1 a 5.',
            atributos: { required: '', min: '1', max: '5', value: '1' },
        }),
        botao('Salvar tarefa'),
    );

    ativarValidacao(formulario, async () => {
        const { ok, dados } = await api.criarTarefa({
            nome: formulario.elements.nome.value,
            icone: formulario.elements.icone.value,
            estrelas: formulario.elements.estrelas.value,
        });
        if (ok) {
            window.location.href = 'quadro.html?nova=1';
            return undefined;
        }
        return dados.erros ?? { nome: dados.erro ?? 'Não foi possível salvar. Tente de novo.' };
    }, { mensagem, textoEspera: 'Salvando...' });
}
