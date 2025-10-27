const params = new URLSearchParams(window.location.search);
const charName = params.get("name");

const container = document.getElementById("character-details");

if (!charName) {
  container.innerHTML = "<p>Nenhum personagem selecionado.</p>";
} else {
  // Buscar personagem pelo nome
  fetch(`https://zelda.fanapis.com/api/characters?name=${charName}`)
    .then(res => res.json())
    .then(data => {
      if (!data.data || data.data.length === 0) {
        container.innerHTML = `<p>Personagem "${charName}" não encontrado</p>`;
        return;
      }

      const char = data.data[0]; // pega o primeiro resultado

      // Exibir detalhes
      container.innerHTML = `
        <div class="character-card">
          <h2>${char.name}</h2>
          <p><strong>Jogo:</strong> ${char.appearances?.join(", ") || "Desconhecido"}</p>
          <p><strong>Descrição:</strong> ${char.description || "Sem descrição disponível."}</p>
        </div>
      `;
    })
    .catch(err => {
      console.error(err);
      container.innerHTML = "<p>Erro ao carregar detalhes do personagem 😢</p>";
    });
}
