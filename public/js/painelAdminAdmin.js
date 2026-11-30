const listaAdmins = document.getElementById('listaAdmins')
const urlAdmin = 'http://localhost:3000/admin'

document.addEventListener('DOMContentLoaded', mostrarAdm)


async function mostrarAdm() {
    try {
        const resposta = await fetch(urlAdmin)
        if (!resposta.ok) {
            throw new Error(`Resposta ${resposta.status}`)
        }

        const resultado = await resposta.json()


        listaAdmins.innerHTML = ''
        resultado.forEach(item => {
            const lista = document.createElement('li')

            const btnEditar = document.createElement('button')
            const btnExcluir = document.createElement('button')

            btnEditar.innerHTML = 'Editar'
            btnExcluir.innerHTML = 'Excluir'

            btnEditar.classList.add('editar')
            btnExcluir.classList.add('excluir')

            lista.innerHTML = `Nome: ${item.nome} - Cadastro: ${item.cadastro}`

            lista.appendChild(btnExcluir)
            lista.appendChild(btnEditar)

            listaAdmins.appendChild(lista)

            btnExcluir.dataset.id = item.id

            btnEditar.addEventListener('click', (evento) =>{
                window.location.href = '/trocarSenha'
            }, 2000)

            btnExcluir.addEventListener('click', (evento) =>{
                const id = evento.target.dataset.id
                const confirmar = confirm('Deseja remover esse admin')
                if(confirmar){
                    deletarAdm(id)
                }
            })
        })
    } catch (error) {
        console.error(error.message)
    }
}

async function deletarAdm(id) {
    try {
        const resposta = await fetch(`/admin/${id}`, {
            method: 'DELETE'
        })
        if (!resposta.ok) {
            throw new Error(`Resposta ${resposta.status}`)
        }
        const dados = await resposta.json()

        exibirMensagem('Admin removido com sucesso', 'sucesso')

        mostrarAdm()

    } catch (e) {
        console.error('Erro ao deletar admin', e)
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