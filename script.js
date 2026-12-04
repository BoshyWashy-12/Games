
// ======================================
// COMPLEX ALGEBRA PROBLEMS - GAME LIBRARY
// ======================================

// Add your games to this list as you create them.

const games = [
    {
        id: "escape-grid",
        name: "Escape Grid",
        category: "Arcade",
        description: "Escape the maze while avoiding increasingly intelligent enemies.",
        image: "assets/thumbnails/escape-grid.png",
        link: "games/escape-grid/",
        featured: true,
        dateAdded: "2026-12-04"
    }
];

// Website state
let activeCategory = "All";
let searchQuery = "";

let favourites = JSON.parse(
    localStorage.getItem("gameFavourites") || "[]"
);

// ======================================
// GAME CARD CREATION
// ======================================

function createGameCard(game) {
    const isFavourite = favourites.includes(game.id);

    return `
        <article class="game-card">
            <a href="${game.link}">
                <img
                    class="game-image"
                    src="${game.image}"
                    alt="${game.name}"
                    onerror="this.style.display='none'"
                >
            </a>

            <div class="game-info">
                <h3>${game.name}</h3>
                <p>${game.category} · ${game.description}</p>

                <div class="card-actions">
                    <a href="${game.link}" class="play-button">
                        PLAY NOW
                    </a>

                    <button
                        class="favourite-button ${isFavourite ? 'selected' : ''}"
                        onclick="toggleFavourite('${game.id}')"
                        aria-label="Toggle favourite"
                    >
                        ${isFavourite ? '♥' : '♡'}
                    </button>
                </div>
            </div>
        </article>
    `;
}

// ======================================
// DISPLAY GAMES
// ======================================

function displayGames() {
    const grid = document.getElementById("game-grid");

    const filteredGames = games.filter(game => {
        const matchesSearch =
            game.name.toLowerCase().includes(searchQuery) ||
            game.description.toLowerCase().includes(searchQuery);

        const matchesCategory =
            activeCategory === "All" ||
            game.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    grid.innerHTML = filteredGames.length
        ? filteredGames.map(createGameCard).join("")
        : "<p>No games found.</p>";
}

// ======================================
// FEATURED GAMES
// ======================================

function displayFeatured() {
    const featured = games.filter(game => game.featured);

    document.getElementById("featured-games").innerHTML =
        featured.length
            ? featured.map(createGameCard).join("")
            : "<p>No featured games yet.</p>";
}

// ======================================
// FAVOURITES
// ======================================

function toggleFavourite(id) {
    if (favourites.includes(id)) {
        favourites = favourites.filter(item => item !== id);
    } else {
        favourites.push(id);
    }

    localStorage.setItem(
        "gameFavourites",
        JSON.stringify(favourites)
    );

    displayGames();
    displayFeatured();
    displayFavourites();
}

function displayFavourites() {
    const favouriteGames = games.filter(game =>
        favourites.includes(game.id)
    );

    document.getElementById("favourite-games").innerHTML =
        favouriteGames.length
            ? favouriteGames.map(createGameCard).join("")
            : "<p>You haven't added any favourites yet.</p>";
}

// ======================================
// CATEGORY FILTERS
// ======================================

function displayCategories() {
    const categories = [
        "All",
        ...new Set(games.map(game => game.category))
    ];

    const container = document.getElementById("categories");

    container.innerHTML = categories.map(category => `
        <button
            class="category-button ${
                activeCategory === category ? "active" : ""
            }"
            onclick="selectCategory('${category}')"
        >
            ${category}
        </button>
    `).join("");
}

function selectCategory(category) {
    activeCategory = category;

    displayCategories();
    displayGames();
}

// ======================================
// SEARCH
// ======================================

document.getElementById("search").addEventListener("input", event => {
    searchQuery = event.target.value.toLowerCase().trim();
    displayGames();
});

// ======================================
// RECENTLY ADDED
// ======================================

// The newest games are shown first.
function displayRecentlyAdded() {
    const recentGames = [...games]
        .sort((a, b) =>
            new Date(b.dateAdded) - new Date(a.dateAdded)
        )
        .slice(0, 4);

    const section = document.getElementById("recent-games");

    if (section) {
        section.innerHTML = recentGames.map(createGameCard).join("");
    }
}

// ======================================
// INITIALISE WEBSITE
// ======================================

displayCategories();
displayGames();
displayFeatured();
displayFavourites();
displayRecentlyAdded();
