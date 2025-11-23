// Função para criar um card
function createCard(game, index) {
  const card = document.createElement("div");
  card.className = "game-card";
  card.style.animationDelay = `${index * 100}ms`;
  card.dataset.genre = game.genre;

  card.innerHTML = `
        <div class="card-image-container">
            <img src="${game.image}" alt="${game.title}" class="card-image">
            <div class="image-overlay"></div>
            <div class="year-badge" style="background: ${game.color}">${
    game.year
  }</div>
        </div>
        <div class="card-content">
            <h3 class="card-title">${game.title}</h3>
            <div class="genre-badge">${game.genre}</div>
            <div class="characters-section">
                <p class="characters-label">Personagens</p>
                <div class="characters-list">
                    ${game.characters
                      .map(
                        (char) => `<span class="character-tag">${char}</span>`
                      )
                      .join("")}
                </div>
            </div>
            <p class="card-description">${game.description}</p>
            <div class="hover-line" style="background: ${game.color}"></div>
        </div>
    `;

  return card;
}

// Função para renderizar os cards
function renderCards(games) {
  const container = document.getElementById("card-container");
  container.innerHTML = "";

  games.forEach((game, index) => {
    container.appendChild(createCard(game, index));
  });
}

// Event listeners para os botões de filtro
document.addEventListener("DOMContentLoaded", () => {
  let allGames = [];

  // Função para filtrar jogos
  function filterGames(genre) {
    if (genre === "all") {
      renderCards(allGames);
    } else {
      const filtered = allGames.filter((game) => game.genre === genre);
      renderCards(filtered);
    }
  }

  fetch("data.json")
    .then((response) => response.json())
    .then((data) => {
      allGames = data;
      // Renderizar todos os cards inicialmente
      renderCards(allGames);

      // Adicionar event listeners aos botões de filtro
      const filterButtons = document.querySelectorAll(".filter-btn");
      filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
          filterButtons.forEach((btn) => btn.classList.remove("active"));
          button.classList.add("active");

          const filter = button.dataset.filter;
          filterGames(filter);
        });
      });
    });
});
