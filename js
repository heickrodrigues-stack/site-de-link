// 1. Array contendo a lista dos seus links e sites
const meusLinks = [
    {
        titulo: "Meu Site Oficial",
        url: "https://www.seu-site.com",
        icone: "🌐"
    },
    {
        titulo: "Instagram",
        url: "https://www.instagram.com",
        icone: "📸"
    },
    {
        titulo: "Canal no YouTube",
        url: "https://www.youtube.com",
        icone: "🎥"
    },
    {
        titulo: "Meu GitHub",
        url: "https://www.github.com",
        icone: "💻"
    },
    {
        titulo: "Meu LinkedIn",
        url: "https://www.linkedin.com",
        icone: "💼"
    }
];

// 2. Função para renderizar (gerar) os links na tela automaticamente
function carregarLinks() {
    const container = document.getElementById("links-container");

    // Limpa o container antes de adicionar
    container.innerHTML = "";

    // Percorre cada item da lista e cria o elemento HTML
    meusLinks.forEach(item => {
        // Cria a tag <a>
        const linkElement = document.createElement("a");
        linkElement.href = item.url;
        linkElement.target = "_blank";
        linkElement.className = "link-card";
        
        // Define o conteúdo do botão com ícone e título
        linkElement.innerHTML = `<span>${item.icone}</span> ${item.titulo}`;

        // Adiciona o botão dentro da div container
        container.appendChild(linkElement);
    });
}

// 3. Executa a função assim que a página terminar de carregar
document.addEventListener("DOMContentLoaded", carregarLinks);
