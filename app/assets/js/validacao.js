import { alerta } from './componentes.js';

const MENSAGENS = {
    valueMissing: 'Preencha este campo.',
    typeMismatch: 'Digite um valor válido.',
    tooShort: 'Digite mais caracteres.',
    rangeUnderflow: 'O valor é menor que o permitido.',
    rangeOverflow: 'O valor é maior que o permitido.',
};

function mensagemDe(campo) {
    const chave = Object.keys(MENSAGENS).find((c) => campo.validity[c]);
    return chave ? MENSAGENS[chave] : campo.validationMessage;
}

export function definirErro(campo, mensagem) {
    const area = document.getElementById(`${campo.id}-erro`);
    if (mensagem) {
        campo.setAttribute('aria-invalid', 'true');
    } else {
        campo.removeAttribute('aria-invalid');
    }
    if (area) area.textContent = mensagem;
}

function validarCampo(campo) {
    definirErro(campo, campo.checkValidity() ? '' : mensagemDe(campo));
}

// aoEnviar devolve um objeto { campo: mensagem } com erros do servidor, ou nada se deu certo.
export function ativarValidacao(formulario, aoEnviar, { mensagem, textoEspera = 'Enviando…' } = {}) {
    formulario.setAttribute('novalidate', '');
    const campos = [...formulario.querySelectorAll('input, select, textarea')];
    campos.forEach((campo) => campo.addEventListener('blur', () => validarCampo(campo)));

    let enviando = false;
    formulario.addEventListener('submit', async (evento) => {
        evento.preventDefault();
        if (enviando) return;

        campos.forEach(validarCampo);
        if (!formulario.checkValidity()) {
            mensagem?.replaceChildren(alerta('Confira os campos.'));
            const primeiro = formulario.querySelector(':invalid');
            primeiro.focus();
            return;
        }

        enviando = true;
        const botao = formulario.querySelector('button[type="submit"]');
        const texto = botao.querySelector('.btn__texto');
        const original = texto.textContent;
        botao.disabled = true;
        botao.setAttribute('aria-busy', 'true');
        texto.textContent = textoEspera;
        mensagem?.replaceChildren(alerta('Aguarde...', 'info'));

        const errosServidor = await aoEnviar(formulario);

        enviando = false;
        botao.disabled = false;
        botao.removeAttribute('aria-busy');
        texto.textContent = original;

        if (errosServidor) {
            mensagem?.replaceChildren(alerta('Confira os campos.'));
            let primeiroComErro = null;
            Object.entries(errosServidor).forEach(([nome, texto]) => {
                const campo = formulario.elements[nome];
                if (campo) {
                    definirErro(campo, texto);
                    primeiroComErro ??= campo;
                }
            });
            primeiroComErro?.focus();
        }
    });
}
