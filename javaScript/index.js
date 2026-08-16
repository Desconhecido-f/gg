function verificarIdade() {
    const dataNascimento = document.getElementById("dataNascimento").value;
    
    if (!dataNascimento) {
        document.getElementById("aviso").textContent = "O campo de data está vazio.";
        return false;
    }

    const nascimento = new Date(dataNascimento);
    const hoje = new Date();

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const mesAtual = hoje.getMonth();
    const diaAtual = hoje.getDate();
    const mesNascimento = nascimento.getMonth();
    const diaNascimento = nascimento.getDate();

    if (mesAtual < mesNascimento || (mesAtual === mesNascimento && diaAtual < diaNascimento)) {
        idade--;
    }

    if (idade < 18) {
        document.getElementById("aviso").textContent = "Idade não apropriada. Acesso negado.";
        document.getElementById("aviso").style.color = "red";
        return false;
    } else {
        window.location.href = "../lista.html"; 
        return true;
    }
}

const campoData = document.getElementById("dataNascimento");

if (campoData) {
    campoData.onfocus = function() {
        document.getElementById("aviso").textContent = "Digite sua data de nascimento.";
        document.getElementById("aviso").style.color = "gray";
    };

    campoData.onblur = function() {
        if (!campoData.value) {
            document.getElementById("aviso").textContent = "O campo de data está vazio.";
        }
    };

    campoData.onchange = function() {
        console.log("Nova data selecionada: " + campoData.value);
    };

    // --- NOVO: Captura o acionamento da tecla Enter ---
    campoData.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault(); // Evita recarregar a página se o input estiver dentro de um <form>
            verificarIdade();
        }
    });
}