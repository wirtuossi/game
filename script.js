const games = [
  {
    title: "Counter-Strike 2",
    genre: "Шутер",
    year: 2023,
    rating: 9.2,
    popularity: 1,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg",
    note: "Змагальний FPS із найсильнішою кіберспортивною сценою на ПК.",
  },
  {
    title: "Dota 2",
    genre: "MOBA",
    year: 2013,
    rating: 9.0,
    popularity: 2,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg",
    note: "Глибока командна стратегія, де кожен матч може стати окремою історією.",
  },
  {
    title: "PUBG: Battlegrounds",
    genre: "Battle Royale",
    year: 2017,
    rating: 8.4,
    popularity: 3,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg",
    note: "Напружене виживання на великій мапі з акцентом на позиціювання.",
  },
  {
    title: "Apex Legends",
    genre: "Battle Royale",
    year: 2020,
    rating: 8.7,
    popularity: 4,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg",
    note: "Швидкий геройський шутер з рухом, здібностями та командним темпом.",
  },
  {
    title: "Rust",
    genre: "Survival",
    year: 2018,
    rating: 8.6,
    popularity: 5,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/252490/header.jpg",
    note: "Жорсткий survival-пісочниця про бази, ресурси та союзи на межі довіри.",
  },
  {
    title: "Baldur's Gate 3",
    genre: "RPG",
    year: 2023,
    rating: 9.8,
    popularity: 6,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    note: "Еталонна рольова пригода з виборами, тактикою та сильними персонажами.",
  },
  {
    title: "Grand Theft Auto V",
    genre: "Action",
    year: 2015,
    rating: 9.1,
    popularity: 7,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg",
    note: "Відкритий світ, сюжетна кампанія та онлайн-режим, що досі тримає аудиторію.",
  },
  {
    title: "Warframe",
    genre: "Action RPG",
    year: 2013,
    rating: 8.8,
    popularity: 8,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/230410/header.jpg",
    note: "Кооперативний sci-fi екшен із швидким паркуром і довгою прогресією.",
  },
  {
    title: "Elden Ring",
    genre: "RPG",
    year: 2022,
    rating: 9.7,
    popularity: 9,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    note: "Велика темна фентезі-пригода з відкритим світом і складними боями.",
  },
  {
    title: "Cyberpunk 2077",
    genre: "RPG",
    year: 2020,
    rating: 9.0,
    popularity: 10,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    note: "Неоновий RPG-екшен у Night City з сильною атмосферою та доповненням Phantom Liberty.",
  },
  {
    title: "War Thunder",
    genre: "Simulation",
    year: 2013,
    rating: 8.3,
    popularity: 11,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/236390/header.jpg",
    note: "Масштабні бої техніки: авіація, танки й флот у різних історичних епохах.",
  },
  {
    title: "Tom Clancy's Rainbow Six Siege",
    genre: "Tactical Shooter",
    year: 2015,
    rating: 8.5,
    popularity: 12,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/359550/header.jpg",
    note: "Тактичні раунди, руйнування оточення та оператори з унікальними гаджетами.",
  },
];

const gamesGrid = document.querySelector("#gamesGrid");
const ratingsList = document.querySelector("#ratingsList");
const searchInput = document.querySelector("#searchInput");
const genreFilter = document.querySelector("#genreFilter");
const sortSelect = document.querySelector("#sortSelect");

function fillGenres() {
  const genres = [...new Set(games.map((game) => game.genre))].sort();

  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    genreFilter.append(option);
  });
}

function getVisibleGames() {
  const query = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;

  return games
    .filter((game) => {
      const matchesQuery =
        game.title.toLowerCase().includes(query) ||
        game.genre.toLowerCase().includes(query);
      const matchesGenre = genre === "all" || game.genre === genre;
      return matchesQuery && matchesGenre;
    })
    .sort((a, b) => {
      if (sortSelect.value === "rating") return b.rating - a.rating;
      if (sortSelect.value === "year") return b.year - a.year;
      return a.popularity - b.popularity;
    });
}

function renderGames() {
  const visibleGames = getVisibleGames();

  gamesGrid.innerHTML = visibleGames
    .map(
      (game, index) => `
        <article class="game-card">
          <div class="cover-wrap">
            <img src="${game.image}" alt="${game.title}" loading="lazy">
            <span class="rank">#${index + 1}</span>
          </div>
          <div class="card-body">
            <div class="game-topline">
              <h3 class="game-title">${game.title}</h3>
              <span class="rating-badge">${game.rating.toFixed(1)}</span>
            </div>
            <div class="meta-row">
              <span class="pill">${game.genre}</span>
              <span class="pill">${game.year}</span>
            </div>
            <p>${game.note}</p>
            <div class="score-bar" aria-label="Рейтинг ${game.rating.toFixed(1)} з 10">
              <span style="--score: ${game.rating * 10}%"></span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  if (!visibleGames.length) {
    gamesGrid.innerHTML = `<p class="empty">Нічого не знайдено. Спробуйте інший запит або жанр.</p>`;
  }
}

function renderRatings() {
  const topRated = [...games].sort((a, b) => b.rating - a.rating).slice(0, 7);

  ratingsList.innerHTML = topRated
    .map(
      (game) => `
        <div class="rating-row">
          <strong>${game.title}</strong>
          <span>${game.rating.toFixed(1)}/10</span>
        </div>
      `,
    )
    .join("");
}

fillGenres();
renderGames();
renderRatings();

[searchInput, genreFilter, sortSelect].forEach((control) => {
  control.addEventListener("input", renderGames);
});
