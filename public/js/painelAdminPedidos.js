const listarPedidos = document.getElementById('listaPedidos')
const mensagem = document.getElementById('exibirMensagem')
const url = 'http://localhost:3000/pedidos'

document.addEventListener('DOMContentLoaded', mostrarPedidos)


async function mostrarPedidos() {
    try {

        const resposta = await fetch(url)

        if (!resposta.ok) {
            throw new Error(`Resposta: ${resposta.status}`)
        }

        const resultado = await resposta.json()

        listarPedidos.innerHTML = ''
        resultado.forEach(item => {
            const lista = document.createElement('li')

            const btnExcluir = document.createElement('button')

            btnExcluir.innerHTML = `Excluir`

            btnExcluir.classList.add('excluir')
            lista.innerHTML = `Nome: ${item.nome} - Email: ${item.email} - Sugestão: ${item.suges} `

            lista.appendChild(btnExcluir)

            listarPedidos.appendChild(lista)

            btnExcluir.dataset.id = item.id

            btnExcluir.addEventListener('click', (evento) => {
                const id = evento.target.dataset.id
                const confirmar = confirm('Deseja remover esse pedido')
                if (confirmar) {
                    deletarPedido(id)
                }
            })
        })
    } catch (error) {
        console.error(error.message)
    }
}



async function deletarPedido(id) {
    try {
        const resposta = await fetch(`/pedidos/${id}`, {
            method: 'DELETE'
        })
        if (!resposta.ok) {
            throw new Error(`Resposta ${resposta.status}`)
        }
        const dados = await resposta.json()

        exibirMensagem('Pedido removido com sucesso', 'sucesso')

        mostrarPedidos()

    } catch (e) {
        console.error('Erro ao deletar pedido', e)
        exibirMensagem(dados.mensagem, 'erro')
    }
}


function exibirMensagem(texto, tipo) {
    mensagem.innerHTML = texto
    mensagem.dataset.tipo = tipo
    setTimeout(() => {
        mensagem.innerHTML = ''
        mensagem.removeAttribute('data-tipo')
    }, 4000);
}