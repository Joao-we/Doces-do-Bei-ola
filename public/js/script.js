const formulario = document.getElementById('formulario')
const inputNome = document.getElementById('nome')
const inputEmail = document.getElementById('email')
const inputSuges = document.getElementById('suges')
const mensagem = document.getElementById('situacaoPedidos')
const listarPedidos = document.getElementById('listarPedidos')
const btnEnviar = document.getElementById('enviarPedidos')
const pedido = document.getElementById('pedido')
const url = 'http://localhost:3000/pedidos'


formulario.addEventListener('submit', async (evento) => {

    evento.preventDefault()

    const nome = inputNome.value.trim()
    const email = inputEmail.value.trim()
    const suges = inputSuges.value.trim()

    if (!nome || !email || !suges) {
        exibirMensagem('Preencha todos os campos', 'erro')
        return
    }


    try {
        const resposta = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nome, email, suges })
        })

        const dados = await resposta.json()

        if (!dados.ok) {
            exibirMensagem(dados.mensagem || 'Erro ao cadastrar com o backend', 'erro')
        }

        formulario.reset()

        exibirMensagem('Pedidos cadastrado com sucesso', 'sucesso')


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