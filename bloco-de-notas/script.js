let notas = JSON.parse(localStorage.getItem("minhasNotas")) || [];
let notaSelecionada = null;

const listaNotas = document.getElementById("lista-notas");
const tituloNota = document.getElementById("titulo-nota");
const textoNota = document.getElementById("texto-nota");
const mensagem = document.getElementById("mensagem");

function salvarNoNavegador() {
    localStorage.setItem("minhasNotas", JSON.stringify(notas));
}

function mostrarNotas() {
    listaNotas.innerHTML = "";

    notas.forEach(function(nota) {
        const item = document.createElement("li");
        const botao = document.createElement("button");
        botao.textContent = nota.titulo || "Nota sem título";

        botao.addEventListener("click", function() {
            notaSelecionada = nota.id;
            tituloNota.value = nota.titulo;
            textoNota.value = nota.texto;
            mensagem.textContent = "";
        });

        item.appendChild(botao);
        listaNotas.appendChild(item);
    });
}

document.getElementById("salvar-nota").addEventListener("click", function() {
    const titulo = tituloNota.value.trim();
    const texto = textoNota.value.trim();

    if (titulo === "" || texto === "") {
        mensagem.textContent = "Preencha o título e o texto da nota.";
        return;
    }

    if (notaSelecionada === null) {
        notas.push({
            id: Date.now(),
            titulo: titulo,
            texto: texto
        });
    } else {
        const nota = notas.find(function(item) {
            return item.id === notaSelecionada;
        });
        nota.titulo = titulo;
        nota.texto = texto;
    }

    salvarNoNavegador();
    mostrarNotas();
    mensagem.textContent = "Nota salva com sucesso!";
});

document.getElementById("nova-nota").addEventListener("click", function() {
    notaSelecionada = null;
    tituloNota.value = "";
    textoNota.value = "";
    mensagem.textContent = "";
});

document.getElementById("excluir-nota").addEventListener("click", function() {
    if (notaSelecionada === null) {
        mensagem.textContent = "Selecione uma nota para excluir.";
        return;
    }

    if (confirm("Tem certeza que deseja excluir esta nota?")) {
        notas = notas.filter(function(nota) {
            return nota.id !== notaSelecionada;
        });

        salvarNoNavegador();
        mostrarNotas();
        notaSelecionada = null;
        tituloNota.value = "";
        textoNota.value = "";
        mensagem.textContent = "Nota excluída.";
    }
});

mostrarNotas();
