import { api } from '../api.js';
import { alerta, botao, campo } from '../componentes.js';
import { montarLayout } from '../layout.js';
import { ativarValidacao } from '../validacao.js';

montarLayout();

const mensagem = document.getElementById('mensagem');
const formulario = document.getElementById('formulario');

formulario.append(
    campo({
        id: 'email', rotulo: 'E-mail', tipo: 'email', icone: 'email',
        atributos: { required: '', autocomplete: 'email', placeholder: 'nome@email.com' },
    }),
    campo({
        id: 'senha', rotulo: 'Senha', tipo: 'password', icone: 'senha', alternarSenha: true,
        atributos: { required: '', minlength: '6', autocomplete: 'current-password', placeholder: 'Digite sua senha' },
    }),
    botao('Entrar'),
);

ativarValidacao(formulario, async () => {
    const { ok, dados } = await api.login(formulario.elements.email.value.trim(), formulario.elements.senha.value);
    if (ok) {
        window.location.href = 'quadro.html';
        return undefined;
    }
    mensagem.replaceChildren(alerta(dados.erro ?? 'Não foi possível entrar. Tente novamente.'));
    return undefined;
}, { mensagem, textoEspera: 'Entrando…' });
