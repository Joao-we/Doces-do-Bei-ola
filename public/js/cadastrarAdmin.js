const formCadastro = document.getElementById('formCadastroAdmin')
const inputNome = document.getElementById('nome')
const inputCadastro = document.getElementById('cadastro')
const inputSenha = document.getElementById('senha')
const mensagem = document.getElementById('exibirMensagem')
const urlAdmin = '/admin'


formCadastro.addEventListener('submit', async (evento) => {
    evento.preventDefault()

    const nome = inputNome.value.trim()
    const cadastro = inputCadastro.value.trim()
    const senha = inputSenha.value.trim()

    if (!nome || !cadastro || !senha) {
        return exibirMensagem('Todos os campos devem ser preenchidos', 'erro')
    }

    const verificarNome = /^[\p{L}\s]+$/u.test(nome)

    if (!verificarNome) {
        return exibirMensagem('Nome deve ser somente letras', 'erro')
    }

    if (nome.length < 3) {
        return exibirMensagem('Nome dever ter no minimo 3 caracteres', 'erro')
    }

    if (nome.length > 30) {
        return exibirMensagem('nome deve ter no maximo 30 caracteres', 'erro')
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
        const resposta = await fetch(urlAdmin, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nome, cadastro, senha })
        })

        if (resposta.status === 409) {
            return exibirMensagem('Cadastro ja existe', 'erro')
        }

        if (!resposta.ok) {
            throw new Error(`Resposta ${resposta.status}`)
        }

        const resultado = await resposta.json()

        if (resultado.error) {
            return exibirMensagem('Erro ao fazer cadastro', 'erro')
        }
        exibirMensagem('Cadastro feito com sucesso', 'sucesso')
        formCadastro.reset()

        setTimeout(() => {
            window.location.href = '/painelAdmin'
        }, 2000)

    } catch (e) {
        console.error('erro ao cadastrar pedido', e)
        exibirMensagem('Erro ao fazer cadastro', 'erro')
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