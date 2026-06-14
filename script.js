const inProduto = document.getElementById("inProduto");
const inCategoria = document.getElementById("inCategoria");
const inPreco = document.getElementById("inPreco");
const btnCriarCard = document.getElementById("btnCriarCard");
const btnLimparCards = document.getElementById("btnLimparCards");
const container = document.getElementById("container");
const outCards = document.getElementById("outCards");
const btnCriarLojinha = document.getElementById("btnCriarLojinha");

const produtos = JSON.parse(localStorage.getItem("produtos")) || [];
sessionStorage.getItem('cards') ? cards = JSON.parse(sessionStorage.getItem('cards')) : cards = [];

container.innerHTML = "";

btnCriarCard.addEventListener("click", criarCard);

var cards = [];

function criarCard() {
    const produto = inProduto.value;
    const categoria = inCategoria.value;
    const preco = inPreco.value;

    if (produto === "" || categoria === "" || preco === "") {
        alert("Preencha todos os campos!");
        return;
    }

    cards.push({
        produto: produto,
        categoria: categoria,
        preco: preco
    });

    container.innerHTML = ""; 
    for (let i = 0; i < cards.length; i++) {
        const detalhe = cards[i];
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <h2>${detalhe.produto}</h2>
            <p>Categoria: ${detalhe.categoria}</p>
            <p>Preço: R$ ${detalhe.preco}</p>
        `;
        container.appendChild(card);
        outCards.innerHTML = "Card criado com sucesso!";
    }
}
btnLimparCards.addEventListener("click", limparCards);

function limparCards() {
    cards = [];
    container.innerHTML = "";
    outCards.innerHTML = "Todos os cards foram limpos!";
}
btnCriarLojinha.addEventListener("click", criarLojinha);

function criarLojinha() {
   sessionStorage.setItem('cards', JSON.stringify(cards));
window.location.href = 'lojinha.html';
}
