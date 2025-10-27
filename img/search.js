const btn = document.getElementById("searchBtn");
const input = document.getElementById("searchInput");
const results = document.getElementById("searchResults");

btn.addEventListener("click", () => {
  const term = input.value.trim();
  if (!term) {
    results.innerHTML = "<p>Digite algo para buscar!</p>";
    return;
  }

  results.innerHTML = "<p>Buscando...</p>";

  fetch(`https://zelda.fanapis.com/api/characters?name=${term}`)
    .then(res => res.json())
    .then(data => {
      results.innerHTML = "";
      if (data.data.length === 0) {
        results.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
      }

      data.data.forEach(char => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
          <img src="${char.image}" alt="${char.name}">
          <h3>${char.name}</h3>
        `;
        card.addEventListener("click", () => {
          window.location.href = `character.html?id=${char.id}`;
        });
        results.appendChild(card);
      });
    })
    .catch(() => {
      results.innerHTML = "<p>Erro ao buscar personagens.</p>";
    });
});
