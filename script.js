let participantes = [];
let elementoParaDeletar = null;
let nomeParaDeletar = "";

// Função nova para verificar se libera ou bloqueia o botão
function atualizarEstadoBotao() {
    const btn = document.getElementById('btn-iniciar');
    if (participantes.length > 0) {
        btn.disabled = false; // Libera
    } else {
        btn.disabled = true; // Bloqueia
    }
}

function adicionarParticipante() {
    const nomeInput = document.getElementById('input-nome');
    const sobrenomeInput = document.getElementById('input-sobrenome');
    const listaDiv = document.getElementById('lista-nomes');
    const mensagemVazia = document.getElementById('mensagem-vazia');
    const contadorSpan = document.getElementById('contador');

    const nome = nomeInput.value.trim();
    const sobrenome = sobrenomeInput.value.trim();

    if (nome === '' || sobrenome === '') {
        alert('Preencha nome e sobrenome!');
        return;
    }

    const nomeCompleto = `${nome} ${sobrenome}`;
    participantes.push(nomeCompleto);

    mensagemVazia.classList.add('hidden');

    const novoItem = document.createElement('div');
    novoItem.classList.add('participant-item');
    novoItem.innerHTML = `
                <div class="name-wrapper"><i class="fa-solid fa-user"></i><span>${nomeCompleto}</span></div>
                <button class="btn-delete" onclick="abrirModalExclusao(this, '${nomeCompleto}')"><i class="fa-solid fa-trash"></i></button>
            `;

    listaDiv.appendChild(novoItem);
    contadorSpan.textContent = participantes.length;

    // Atualiza o botão após adicionar
    atualizarEstadoBotao();

    nomeInput.value = '';
    sobrenomeInput.value = '';
    nomeInput.focus();
}

function abrirModalExclusao(botao, nome) {
    elementoParaDeletar = botao.parentElement;
    nomeParaDeletar = nome;
    document.getElementById('nome-no-modal').textContent = nome;
    document.getElementById('modal-delete').classList.remove('hidden');
}

function fecharModal() {
    document.getElementById('modal-delete').classList.add('hidden');
    elementoParaDeletar = null;
    nomeParaDeletar = "";
}

function confirmarExclusao() {
    if (elementoParaDeletar) {
        elementoParaDeletar.remove();
        const index = participantes.indexOf(nomeParaDeletar);
        if (index > -1) participantes.splice(index, 1);

        document.getElementById('contador').textContent = participantes.length;

        if (participantes.length === 0) {
            document.getElementById('mensagem-vazia').classList.remove('hidden');
        }

        // Atualiza o botão após excluir (se ficar vazio, bloqueia)
        atualizarEstadoBotao();

        fecharModal();
    }
}

// Função que leva para a próxima página
function irParaSorteio() {
    // Salva a lista no navegador para a outra página poder ler
    localStorage.setItem('participantesSorteio', JSON.stringify(participantes));
    // Redireciona
    window.location.href = 'sorteio.html';
}

document.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') adicionarParticipante();
});