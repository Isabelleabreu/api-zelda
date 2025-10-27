const imageMap = {
    "anjean": "/img/anjean.webp",
    "animal companion": "/img/animal-companion.webp",
    "ancient oven": "/img/ancient-oven.webp",
    "angler fish": "/img/angler-fish.webp",
    "carben": "/img/carben.webp",
    "anche": "/img/anche.webp",
    "cara": "/img/link.webp",
    "captain krin": "/img/captain-krin.webp",
    "captain stalfos": "/img/captain-stalfos.webp",
    "captain keeta": "/img/captain-keeta.webp",
    "caprice": "/img/caprice.webp",
    "champion": "/img/champions.png",
    "flaxel": "/img/flaxel.png",
    "farore": "/img/farore.webp",
    "grog": "/img/grog.webp"
}

// Buscar personagens na API
fetch("https://zelda.fanapis.com/api/characters?limit=15")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("character-list");
    
    // Se a API não retornar nada
    if (!data.data || data.data.length === 0) {
      container.innerHTML = "<p>Nenhum personagem encontrado</p>";
      return;
    }

    // Gerar um card para cada personagem
    data.data.forEach(char => {
      const card = document.createElement("div");
      card.classList.add("card");

      const nameKey = char.name.trim().toLowerCase();

      // verifica se existe imagem, caso o personagem não tiver usar placeholder
      const imageSrc = imageMap[nameKey] || char.image || "/img/triforce.png";

      card.innerHTML = `
        <img src="${imageSrc}" alt="${char.name}">
        <h3>${char.name}</h3>
      `;

      // Clique no card → leva à página de detalhes
      card.addEventListener("click", () => {
        const nameParam = encodeURIComponent(char.name);
        window.location.href = `character.html?name=${nameParam}`;
      });

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.error("Erro na requisição:", error);
    container.innerHTML = "<p>Erro ao carregar personagens</p>";
  });
