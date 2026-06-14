const container = document.getElementById("container");
const btnVoltar = document.getElementById("btnVoltar");

const cards =JSON.parse(
sessionStorage.getItem('cards')
);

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
};

btnVoltar.addEventListener("click", voltar);
function voltar() {
   sessionStorage.setItem('cards', JSON.stringify(cards));
window.location.href = 'index.html';
}
