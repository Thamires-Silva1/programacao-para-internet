const visor = document.getElementById("visor");
const mensagem = document.getElementById("mensagem");

document.querySelectorAll("[data-valor]").forEach(function(botao) {
    botao.addEventListener("click", function() {
        visor.value += botao.dataset.valor;
        mensagem.textContent = "";
    });
});

document.getElementById("limpar").addEventListener("click", function() {
    visor.value = "";
    mensagem.textContent = "";
});

document.getElementById("calcular").addEventListener("click", function() {
    const expressao = visor.value;

    if (expressao === "" || !/^[0-9+\-*/.]+$/.test(expressao)) {
        mensagem.textContent = "Digite uma expressão matemática válida.";
        return;
    }

    try {
        const resultado = eval(expressao);

        if (!Number.isFinite(resultado)) {
            mensagem.textContent = "Não é possível dividir por zero.";
            return;
        }

        visor.value = resultado;
        mensagem.textContent = "";
    } catch (erro) {
        mensagem.textContent = "Expressão inválida.";
    }
});
