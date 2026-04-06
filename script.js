function adicionarItem() {
    const input = document.getElementById("item");
    const prioridadeSelect = document.getElementById("idprioridade");
    const texto = input.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const li = document.createElement("li");
    li.className = "item-tarefa";
    
    // Aplicando cor de prioridade
    const cores = { alta: "#ffcccb", media: "#fff9c4", baixa: "#c8e6c9" };
    li.style.backgroundColor = cores[prioridadeSelect.value];

    li.innerHTML = `<span>${texto}</span>`;

    // Criamos o botão e já dizemos para ele: "Você está no To-do"
    const btnProximo = document.createElement("button");
    btnProximo.textContent = "➡️";
    
    let statusAtual = "To-do"; 
    btnProximo.onclick = () => {
        statusAtual = moverTarefa(li, statusAtual, btnProximo);
    };

    const btnRemove = document.createElement("button");
    btnRemove.textContent = "❌";
    btnRemove.onclick = () => {
    
        const colunaOndeEstava = statusAtual; 
        li.remove();
        atualizarContador(colunaOndeEstava);
    };

    li.appendChild(btnProximo);
    li.appendChild(btnRemove);

    document.getElementById("To-do").appendChild(li);
    atualizarContador("To-do");

    input.value = "";
}

//função para mover
function moverTarefa(li, statusAtual, botao) {
    const colunas = ["To-do", "Doing", "Done"];
    const indiceAtual = colunas.indexOf(statusAtual);
    const proximoIndice = indiceAtual + 1;

    if (proximoIndice < colunas.length) {
        const novoStatus = colunas[proximoIndice];
        
        // Move o elemento para a nova lista
        document.getElementById(novoStatus).appendChild(li);
        
        // Atualiza os contadores usando as variáveis que já temos
        atualizarContador(statusAtual);
        atualizarContador(novoStatus);

        if (novoStatus === "Done") {
            botao.style.display = "none";
            li.style.backgroundColor = "#e0e0e0";
        }

        return novoStatus; // Retorna o novo status para atualizar a variável lá no onclick
    }
    return statusAtual;
}

function atualizarContador(idColuna) {
    const lista = document.getElementById(idColuna);
    document.getElementById("qtd-" + idColuna).textContent = lista.children.length;
}