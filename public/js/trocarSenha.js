const formTrocarSenha = document.getElementById('formTrocarSenha')
const inputCadastro = document.getElementById('cadastro')
const inputSenha = document.getElementById('senha')
const mensagem = document.getElementById('situacaoPedidos')

const urlAdmin = '/admin'


formTrocarSenha.addEventListener('submit', async (evento) => {
    evento.preventDefault()

    const cadastro = inputCadastro.value.trim()
    const senha = inputSenha.value.trim()

    if (cadastro.length !== 5) {
        return exibirMensagem('Cadastro deve ter 5 caracteres', 'erro')
    }

    const verificarCadastro = /^\d+$/.test(cadastro)

    if (!verificarCadastro) {
        return exibirMensagem('Cadastro deve conter somente numeros', 'erro')
    }

    if (senha.length < 8 || senha.length > 12) {
        exibirMensagem('Senha deve ter entre 8 e 12 caracteres', 'erro')
        return
    }

    try {
        const resposta = await fetch(urlAdmin, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ cadastro, senha })
        })

        const resultado = await resposta.json()

        if (!resposta.ok) {
            return exibirMensagem(resultado.erro, 'erro')
        }

        exibirMensagem(resultado.sucesso, 'sucesso')
        setTimeout(() => {
            window.location.href = '/login'
        }, 800);


    } catch (e) {
        console.error('Erro ao trocar senha', e)
        exibirMensagem('Erro ao conectar com o servidor', 'erro')
    }
})


function exibirMensagem(texto, tipo) {
    mensagem.innerHTML = texto
    mensagem.dataset.tipo = tipo
    setTimeout(() => {
        mensagem.innerHTML = ''
        mensagem.removeAttribute('data-tipo')
    }, 4000);
}