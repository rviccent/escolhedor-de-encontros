const dates = [
    {
        name: "Lanche feito em casa",
        description: "Fazer lanches caseiros juntos.",
        budget: "baixo",
        place: "casa",
        vibe: "divertido",
        emoji: "🍔"
    },
    {
        name: "Dormir em casa",
        description: "Dormir um na casa do outro.",
        budget: "baixo",
        place: "casa",
        vibe: "divertido",
        emoji: "🛏️"
    },
    {
        name: "Mc Donalds",
        description: "Ir juntos no Mc Donalds.",
        budget: "alto",
        place: "fora",
        vibe: "romantico",
        emoji: "🍟"
    },
    {
        name: "Comer sushi",
        description: "Ir em restaurante de comida japonesa.",
        budget: "alto",
        place: "fora",
        vibe: "romantico",
        emoji: "🍣"
    },
    {
        name: "Cinema",
        description: "Ir ver um filme juntos.",
        budget: "medio",
        place: "fora",
        vibe: "tranquilo",
        emoji: "🎬"
    },
    {
        name: "Thermas",
        description: "Ir no parque aquático e curtir o dia.",
        budget: "alto",
        place: "fora",
        vibe: "divertido",
        emoji: "🌊"
    },
    {
        name: "Piquenique",
        description: "Levar comidas simples e aproveitar ao ar livre.",
        budget: "baixo",
        place: "fora",
        vibe: "romantico",
        emoji: "🧺"
    },
    {
        name: "Cafeteria",
        description: "Tomar café e conversar bastante.",
        budget: "medio",
        place: "fora",
        vibe: "tranquilo",
        emoji: "☕"
    },
    {
        name: "Noite de jogos",
        description: "Jogar videogame ou jogo de tabuleiro juntos.",
        budget: "baixo",
        place: "casa",
        vibe: "divertido",
        emoji: "🎮"
    },
    {
        name: "Maratona de filmes",
        description: "Escolher filmes e preparar petiscos.",
        budget: "baixo",
        place: "casa",
        vibe: "tranquilo",
        emoji: "🍿"
    },
    {
        name: "Jantar romântico em casa",
        description: "Preparar uma refeição especial juntos.",
        budget: "medio",
        place: "casa",
        vibe: "romantico",
        emoji: "🍝"
    },
    {
        name: "Sorveteria",
        description: "Tomar sorvete e passear juntos.",
        budget: "baixo",
        place: "fora",
        vibe: "tranquilo",
        emoji: "🍦"
    },
    {
        name: "Boliche",
        description: "Um encontro divertido para sair da rotina.",
        budget: "medio",
        place: "fora",
        vibe: "divertido",
        emoji: "🎳"
    },
    {
        name: "Ver o pôr do sol",
        description: "Escolher um lugar bonito e curtir o momento.",
        budget: "baixo",
        place: "fora",
        vibe: "romantico",
        emoji: "🌇"
    },
    {
        name: "Cozinhar sobremesa",
        description: "Fazer brigadeiro, bolo ou mousse juntos.",
        budget: "baixo",
        place: "casa",
        vibe: "romantico",
        emoji: "🍰"
    },
    {
        name: "Passeio no shopping",
        description: "Andar, comer algo e curtir o ambiente.",
        budget: "medio",
        place: "fora",
        vibe: "divertido",
        emoji: "🛍️"
    },
    {
        name: "Restaurante diferente",
        description: "Conhecer um lugar novo para comer.",
        budget: "alto",
        place: "fora",
        vibe: "romantico",
        emoji: "🍷"
    },
    {
        name: "Karaokê",
        description: "Cantar e dar risada juntos.",
        budget: "medio",
        place: "fora",
        vibe: "divertido",
        emoji: "🎤"
    },
    {
        name: "Passeio no parque",
        description: "Caminhar e conversar em um lugar tranquilo.",
        budget: "baixo",
        place: "fora",
        vibe: "tranquilo",
        emoji: "🌳"
    },
    {
        name: "Spa em casa",
        description: "Fazer um momento relaxante com filmes e cuidados.",
        budget: "medio",
        place: "casa",
        vibe: "tranquilo",
        emoji: "🕯️"
    }
];

function chooseDate() {
    const budget = document.getElementById("budget").value;
    const place = document.getElementById("place").value;
    const vibe = document.getElementById("vibe").value;

    const exactMatches = dates.filter(date =>
        date.budget === budget &&
        date.place === place &&
        date.vibe === vibe
    );

    const resultDiv = document.getElementById("result");

    if (exactMatches.length > 0) {
        const random = exactMatches[Math.floor(Math.random() * exactMatches.length)];

        resultDiv.style.display = "block";
        resultDiv.innerHTML = `
            <h2>✨ Sugestão de Encontro</h2>
            <h3>${random.emoji} ${random.name}</h3>
            <p>${random.description}</p>
            <button onclick="sortAgain()">🎲 Sortear outro</button>
        `;
        return;
    }

    const similarMatches = dates.filter(date =>
        date.place === place || date.vibe === vibe || date.budget === budget
    );

    if (similarMatches.length > 0) {
        const random = similarMatches[Math.floor(Math.random() * similarMatches.length)];

        resultDiv.style.display = "block";
        resultDiv.innerHTML = `
            <h2>💡 Não achei uma opção exata</h2>
            <h3>${random.emoji} ${random.name}</h3>
            <p>${random.description}</p>
            <p><strong>Sugestão parecida com o que vocês escolheram.</strong></p>
            <button onclick="sortAgain()">🎲 Sortear outro</button>
        `;
        return;
    }

    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
        <h2>😢 Nenhuma opção encontrada</h2>
        <p>Tente mudar os filtros.</p>
    `;
}

function sortAgain() {
    chooseDate();
}