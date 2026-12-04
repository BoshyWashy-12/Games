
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
        link: "https://boshywashy-12.github.io/EscapeGrid/",
        featured: true,
        dateAdded: "2026-12-04"
    },
    {
        id: "costa-libre",
        name: "Costa Libre",
        category: "Driving",
        description: "Explore open worlds, drive cars and enjoy free-roam driving.",
        image: "assets/thumbnails/costa-libre.png",
        link: "https://tuffgameshere.github.io/cardriving/",
        featured: true,
        dateAdded: "2026-12-04"
    },    
    {
        id: "afterglow",
        name: "Afterglow",
        category: "Driving",
        description: "Explore Nova Vale, customise cars and compete in street races.",
        image: "assets/thumbnails/afterglow.png",
        link: "https://afterglow.teachingtools.dev/",
        featured: true,
        dateAdded: "2026-12-05"
    },      
    {
        id: "highway-unleashed",
        name: "Highway Unleashed",
        category: "Driving",
        description: "Hit the highway and experience high-speed driving.",
        image: "assets/thumbnails/highway-unleashed.png",
        link: "https://rory-25.github.io/HighwayUnleashed-Good/",
        featured: true,
        dateAdded: "2026-12-05"
    },
    {
    id: "racinglive",
    name: "RacingLive",
    category: "Driving",
    description: "Experience the heat and race against AI or people across 10 different maps.",
    image: "assets/thumbnails/racinglive.png",
    link: "https://racinglive.app/game/",
    featured: true,
    dateAdded: "2026-12-05"
}
];

let activeCategory = "All";
let searchQuery = "";

let favourites = JSON.parse(
    localStorage.getItem("gameFavourites") || "[]"
);

function createGameCard(game) {
    const isFavourite = favourites.includes(game.id);

    return `
        <article class="game-card">
            <a href="${game.link}">
                <img class="game-image"
                     src="${game.image}"
                     alt="${game.name}"
                     onerror="this.style.display='none'">
            </a>

            <div class="game-info">
                <h3>${game.name}</h3>
                <p>${game.category} · ${game.description}</p>

                <div class="card-actions">
                    <a href="${game.link}"
                       class="play-button"
                       target="${game.id === 'costa-libre' ? '_blank' : '_self'}"
                       rel="noopener noreferrer">
                        PLAY NOW
                    </a>

                    <button
                        class="favourite-button ${isFavourite ? 'selected' : ''}"
                        onclick="toggleFavourite('${game.id}')"
                        aria-label="Toggle favourite">
                        ${isFavourite ? '♥' : '♡'}
                    </button>
                </div>
            </div>
        </article>
    `;
}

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

function displayFeatured() {
    const featured = games.filter(game => game.featured);

    document.getElementById("featured-games").innerHTML =
        featured.length
            ? featured.map(createGameCard).join("")
            : "<p>No featured games yet.</p>";
}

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
    displayRecentlyAdded();
}

function displayFavourites() {
    const favouriteGames = games.filter(
        game => favourites.includes(game.id)
    );

    document.getElementById("favourite-games").innerHTML =
        favouriteGames.length
            ? favouriteGames.map(createGameCard).join("")
            : "<p>You haven't added any favourites yet.</p>";
}

function displayCategories() {
    const categories = [
        "All",
        ...new Set(games.map(game => game.category))
    ];

    const container = document.getElementById("categories");

    container.innerHTML = categories.map(category => `
        <button class="category-button ${
            activeCategory === category ? "active" : ""
        }" onclick="selectCategory('${category}')">
            ${category}
        </button>
    `).join("");
}

function selectCategory(category) {
    activeCategory = category;
    displayCategories();
    displayGames();
}

document.getElementById("search").addEventListener("input", event => {
    searchQuery = event.target.value.toLowerCase().trim();
    displayGames();
});

function displayRecentlyAdded() {
    const recentGames = [...games]
        .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
        .slice(0, 4);

    const section = document.getElementById("recent-games");

    if (section) {
        section.innerHTML = recentGames.map(createGameCard).join("");
    }
}

displayCategories();
displayGames();
displayFeatured();
displayFavourites();
displayRecentlyAdded();
