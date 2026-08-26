const API_URL = "https://api-xe7m.onrender.com";

const ranking = document.getElementById("ranking");

async function carregarRanking() {
    try {
        const resposta = await fetch(`${API_URL}/terminal/ranking`);

        if (!resposta.ok) {
            const erro = await resposta.json();

            throw new Error(
                erro.mensagem || "Erro ao consultar o ranking"
            );
        }

        const dados = await resposta.json();

        console.log("Ranking recebido:", dados);

        ranking.innerHTML = "";

        dados.ranking.forEach((equipe, index) => {
            const item = document.createElement("div");

            item.classList.add("equipe");

            if (index === 0) {
                item.classList.add("primeiro");
            } else if (index === 1) {
                item.classList.add("segundo");
            } else if (index === 2) {
                item.classList.add("terceiro");
            } else {
                item.classList.add("demais");
            }

            item.innerHTML = `
                <div class="posicao">
                    <span>${index + 1}º</span>
                </div>

                <div class="equipe-info">
                    <div class="equipe-icone"></div>

                    <div class="equipe-dados">
                        <strong>${equipe.nome}</strong>
                    </div>
                </div>

                <div class="tempo">
                    <strong>${equipe.tempo} ms</strong>
                    <span class="cronometro">◷</span>
                </div>
            `;

            ranking.appendChild(item);
        });

    } catch (erro) {
        console.error("Erro ao conectar com a API:", erro);

        ranking.innerHTML = `
            <div class="loading">
                Erro ao carregar o ranking.
            </div>
        `;
    }
}

carregarRanking();