const form = document.getElementById('formAdm')
const inputCadastro = document.getElementById('cadastro')
const inputSenha = document.getElementById('senha')
const mensagem = document.getElementById('situacaoPedidos')
const urlAdminLogin = '/admin/login'

form.addEventListener('submit', async (evento) => {

    evento.preventDefault()

    const cadastro = inputCadastro.value.trim()
    const senha = inputSenha.value.trim()

    if (!cadastro || !senha) {
        exibirMensagem('Todos os campos devem ser preenchidos', 'erro')
        return
    }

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
        const resposta = await fetch(urlAdminLogin, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ cadastro, senha })
        })

        if (!resposta.ok) {
            throw new Error(`Resposta ${resposta.status}`)
        }
        const resultado = await resposta.json()

        if (resultado.erro) {
            return exibirMensagem(resultado.erro || 'Erro ao fazer login', 'erro')
        }

        exibirMensagem(resultado.sucesso, 'sucesso')
        setTimeout(() => {
            window.location.href = '/painelAdmin'
        }, 500)

    } catch (e) {
        console.error('erro ao cadastrar pedido', e)
        exibirMensagem('Erro ao fazer Login', 'erro')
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