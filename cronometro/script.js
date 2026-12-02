const campoTempo = document.getElementById("tempo");
const listaParadas = document.getElementById("lista-paradas");
const botaoIniciar = document.getElementById("iniciar");
const botaoPausar = document.getElementById("pausar");
const botaoZerar = document.getElementById("zerar");

let horarioInicio = null;
let tempoTotal = 0;
let intervalo = null;

function formatarTempo(milissegundos) {
    const segundosTotais = Math.floor(milissegundos / 1000);
    const horas = Math.floor(segundosTotais / 3600);
    const minutos = Math.floor((segundosTotais % 3600) / 60);
    const segundos = segundosTotais % 60;

    return String(horas).padStart(2, "0") + ":" +
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");
}

function atualizarCronometro() {
    let tempoAtual = tempoTotal;

    if (horarioInicio !== null) {
        tempoAtual += new Date().getTime() - horarioInicio;
    }

    campoTempo.textContent = formatarTempo(tempoAtual);
}

function iniciarCronometro() {
    if (intervalo !== null) {
        return;
    }

    horarioInicio = new Date().getTime();
    intervalo = setInterval(atualizarCronometro, 100);
    botaoPausar.textContent = "Pausar";
}

function pausarCronometro() {
    if (intervalo === null) {
        return;
    }

    const agora = new Date().getTime();
    tempoTotal += agora - horarioInicio;
    horarioInicio = null;

    clearInterval(intervalo);
    intervalo = null;

    atualizarCronometro();

    const parada = document.createElement("li");
    parada.textContent = "Pausado em " + formatarTempo(tempoTotal);
    listaParadas.appendChild(parada);

    botaoPausar.textContent = "Continuar";
}

function alternarPausa() {
    if (intervalo === null) {
        iniciarCronometro();
    } else {
        pausarCronometro();
    }
}

function zerarCronometro() {
    clearInterval(intervalo);
    intervalo = null;
    horarioInicio = null;
    tempoTotal = 0;

    campoTempo.textContent = "00:00:00";
    listaParadas.innerHTML = "";
    botaoPausar.textContent = "Pausar";
}

botaoIniciar.addEventListener("click", iniciarCronometro);
botaoPausar.addEventListener("click", alternarPausa);
botaoZerar.addEventListener("click", zerarCronometro);

document.addEventListener("keydown", function(evento) {
    if (evento.code === "Space") {
        evento.preventDefault();
        alternarPausa();
    } else if (evento.key.toLowerCase() === "p") {
        pausarCronometro();
    } else if (evento.key === "Escape") {
        zerarCronometro();
    }
});
