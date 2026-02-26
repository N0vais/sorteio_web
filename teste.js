

function organizarNomeNoLugar() {
    statusText.textContent = "Organizando letras...";

    // 1. Pegar todas as letras que foram coletadas (a bagunça)
    // Supondo que você adicionou a classe 'letra-coletada' nelas
    const letrasColetadas = document.querySelectorAll('.letra-coletada'); 
    
    // Verificação de segurança
    if (letrasColetadas.length !== slotsDestino.length) {
        console.warn("Atenção: Número de letras coletadas diferente do tamanho do nome.");
    }

    // 2. Loop para mover cada letra
    letrasColetadas.forEach((elementoLetra, index) => {
        if (!slotsDestino[index]) return; // Segurança

        const slotAlvo = slotsDestino[index];

        // --- CÁLCULO DA MATEMÁTICA DO VOO ---
        
        // Pega a posição ATUAL da letra (na bagunça)
        const rectInicial = elementoLetra.getBoundingClientRect();
        
        // Pega a posição FINAL (o slot lá em cima)
        const rectFinal = slotAlvo.getBoundingClientRect();

        // Para animar, primeiro fixamos a letra na tela exatamente onde ela está
        elementoLetra.style.position = 'fixed';
        elementoLetra.style.left = rectInicial.left + 'px';
        elementoLetra.style.top = rectInicial.top + 'px';
        elementoLetra.style.margin = '0';
        elementoLetra.classList.add('letra-voando'); // Adiciona transição CSS

        // Pequeno delay para o navegador processar a posição 'fixed' antes de mover
        setTimeout(() => {
            // Agora mudamos as coordenadas para o destino
            elementoLetra.style.left = rectFinal.left + 'px';
            elementoLetra.style.top = rectFinal.top + 'px';
            
            // Opcional: tirar a borda ou fundo se quiser que pareça texto puro ao chegar
            // elementoLetra.style.background = 'transparent'; 
        }, 50 * index); // O "* index" faz elas saírem em escadinha, não todas juntas
    });

    // 3. Finalização após o tempo da animação (1.5s definido no CSS)
    setTimeout(() => {
        // Agora que "chegaram", podemos "colar" o texto no slot oficial
        // e remover os elementos voadores para limpar o DOM
        
        slotsDestino.forEach((slot, i) => {
            if (letrasColetadas[i]) {
                slot.textContent = letrasColetadas[i].textContent;
                slot.style.color = "#000"; // Cor final da letra
                letrasColetadas[i].remove(); // Remove o elemento que voou
            }
        });

        finalizarComFesta(); // Sua função de parabéns

    }, 2000); // Espera 2 segundos (1.5s do voo + folga)
}