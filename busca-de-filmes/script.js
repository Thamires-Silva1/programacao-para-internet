const chaveApi = "5dfea86b";

const formulario = document.getElementById("form-filmes");
const campoBusca = document.getElementById("busca-filme");
const resultados = document.getElementById("resultados-filmes");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const pesquisa = campoBusca.value.trim();

    if (pesquisa === "") {
        mensagem.textContent = "Digite o nome de um filme.";
        return;
    }

    buscarFilmes(pesquisa);
});

async function buscarFilmes(nome) {
    mensagem.textContent = "Buscando filmes...";
    resultados.innerHTML = "";

    try {
        const endereco = "https://www.omdbapi.com/?apikey=" +
            chaveApi + "&s=" + encodeURIComponent(nome);

        const resposta = await fetch(endereco);
        const dados = await resposta.json();

        if (dados.Response === "False") {
            if (dados.Error === "Too many results.") {
                mensagem.textContent = "Muitos resultados encontrados. Tente pesquisar pelo nome completo do filme.";
            } else if (dados.Error === "Movie not found!") {
                mensagem.textContent = "Filme não encontrado. Confira o nome e tente novamente.";
            } else if (dados.Error === "Invalid API key!") {
                mensagem.textContent = "A chave da API é inválida. Verifique a configuração.";
            } else if (dados.Error === "Request limit reached!") {
                mensagem.textContent = "O limite de buscas foi atingido. Tente novamente mais tarde.";
            } else {
                mensagem.textContent = "Não foi possível realizar a busca. Tente novamente.";
            }
            return;
        }

        mensagem.textContent = "Resultados encontrados:";

        dados.Search.forEach(function(filme) {
            const cartao = document.createElement("article");
            cartao.className = "filme";

            const imagem = document.createElement("img");
            imagem.src = filme.Poster !== "N/A"
                ? filme.Poster
                : "https://placehold.co/300x400?text=Sem+imagem";
            imagem.alt = "Pôster do filme " + filme.Title;

            const titulo = document.createElement("h3");
            titulo.textContent = filme.Title;

            const ano = document.createElement("p");
            ano.textContent = "Ano: " + filme.Year;

            const tipo = document.createElement("p");
            tipo.textContent = "Tipo: " + filme.Type;

            cartao.appendChild(imagem);
            cartao.appendChild(titulo);
            cartao.appendChild(ano);
            cartao.appendChild(tipo);
            resultados.appendChild(cartao);
        });
    } catch (erro) {
        mensagem.textContent = "Não foi possível buscar os filmes. Verifique sua conexão.";
    }
}
