// Array padrão caso o usuário abra o site pela primeira vez
const linksPadrao = [
    { id: 1, titulo: "Meu Portfolio", url: "https://www.google.com" },
    { id: 2, titulo: "Instagram", url: "https://www.instagram.com" },
    { id: 3, titulo: "GitHub", url: "https://www.github.com" }
];

// Carrega os links do LocalStorage ou usa a lista padrão
let meusLinks = JSON.parse(localStorage.getItem('meus_links')) || linksPadrao;

const containerLinks = document.getElementById("links-container");
const formLink = document.getElementById("link-form");
const inputTitulo = document.getElementById("input-titulo");
const inputUrl = document.getElementById("input-url");

// Função para renderizar os links na tela
function renderizarLinks() {
    containerLinks.innerHTML = "";

    if (meusLinks.length === 0) {
        containerLinks.innerHTML = `<p style="text-align:center; color: var(--text-secondary);">Nenhum link cadastrado.</p>`;
        return;
    }

    meusLinks.forEach(item => {
        // Wrapper do Card + Botão Deletar
        const wrapper = document.createElement("div");
        wrapper.className = "link-wrapper";

        // Botão do Link
        const linkCard = document.createElement("a");
        linkCard.href = item.url;
        linkCard.target = "_blank";
        linkCard.className = "link-card";
        linkCard.innerHTML = `
            <span>${item.titulo}</span>
            <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.85rem; opacity: 0.7;"></i>
        `;

        // Botão de Excluir
        const btnDelete = document.createElement("button");
        btnDelete.className = "btn-delete";
        btnDelete.title = "Excluir link";
        btnDelete.innerHTML = `<i class="fa-solid fa-trash-can"></i>`;
        btnDelete.onclick = () => removerLink(item.id);

        wrapper.appendChild(linkCard);
        wrapper.appendChild(btnDelete);
        containerLinks.appendChild(wrapper);
    });

    // Salva a lista atualizada no navegador
    localStorage.setItem('meus_links', JSON.stringify(meusLinks));
}

// Função para adicionar um novo link
formLink.addEventListener("submit", (e) => {
    e.preventDefault();

    const novoTitulo = inputTitulo.value.trim();
    let novaUrl = inputUrl.value.trim();

    // Adiciona https:// se o usuário esquecer
    if (!novaUrl.startsWith('http://') && !novaUrl.startsWith('https://')) {
        novaUrl = 'https://' + novaUrl;
    }

    const novoItem = {
        id: Date.now(), // Gera um ID único
        titulo: novoTitulo,
        url: novaUrl
    };

    meusLinks.push(novoItem);
    renderizarLinks();

    // Limpa os campos do formulário
    inputTitulo.value = "";
    inputUrl.value = "";
});

// Função para remover um link
function removerLink(id) {
    meusLinks = meusLinks.filter(item => item.id !== id);
    renderizarLinks();
}

// Inicializa a página carregando os links
document.addEventListener("DOMContentLoaded", renderizarLinks);
