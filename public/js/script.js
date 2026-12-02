const formulario = document.getElementById('formulario')
const inputNome = document.getElementById('nome')
const inputEmail = document.getElementById('email')
const inputSuges = document.getElementById('suges')
const mensagem = document.getElementById('situacaoPedidos')
const url = '/pedidos'


formulario.addEventListener('submit', async (evento) => {

    evento.preventDefault()

    const nome = inputNome.value.trim()
    const email = inputEmail.value.trim()
    const suges = inputSuges.value.trim()


    if (!nome || !email || !suges) {
        exibirMensagem('Preencha todos os campos', 'erro')
        return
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

    try {
        const resposta = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nome, email, suges })
        })
        if (!resposta.ok) {
            throw new Error(`Resposta ${resposta.status}`)
        }
        const dados = await resposta.json()

        if (!dados.ok) {
            exibirMensagem(dados.mensagem || 'Erro ao cadastrar com o backend', 'erro')
        }

        formulario.reset()

        exibirMensagem('Pedido cadastrado com sucesso', 'sucesso')


    } catch (e) {
        console.error('erro ao cadastrar pedido', e)
        exibirMensagem('Erro ao cadastrar pedido', 'erro')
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