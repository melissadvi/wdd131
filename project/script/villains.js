const villains = [
    {
        name: "Green Goblin (Norman Osborn)",
        actor: "Willem Dafoe",
        universe: "Raimi Trilogy",
        firstAppearance: "Spider-Man (2002)",
        returnedInNoWayHome: true,
        summary: "Driven by the Goblin formula and corporate betrayal, Norman creates a deeply personal rivalry with Peter Parker."
    },
    {
        name: "Doctor Octopus (Otto Octavius)",
        actor: "Alfred Molina",
        universe: "Raimi Trilogy",
        firstAppearance: "Spider-Man 2 (2004)",
        returnedInNoWayHome: true,
        summary: "A brilliant scientist whose neural inhibitor fails, allowing his AI-controlled mechanical tentacles to take over."
    },
    {
        name: "Sandman (Flint Marko)",
        actor: "Thomas Haden Church",
        universe: "Raimi Trilogy",
        firstAppearance: "Spider-Man 3 (2007)",
        returnedInNoWayHome: true,
        summary: "An escaped convict transformed into living sand during a particle physics test while trying to support his daughter."
    },
    {
        name: "The Lizard (Curt Connors)",
        actor: "Rhys Ifans",
        universe: "Amazing Spider-Man Universe",
        firstAppearance: "The Amazing Spider-Man (2012)",
        returnedInNoWayHome: true,
        summary: "A geneticist who tests cross-species regeneration serum on himself, mutating into a reptilian predator."
    },
    {
        name: "Electro (Max Dillon)",
        actor: "Jamie Foxx",
        universe: "Amazing Spider-Man Universe",
        firstAppearance: "The Amazing Spider-Man 2 (2014)",
        returnedInNoWayHome: true,
        summary: "An overlooked Oscorp electrical engineer transformed into a high-voltage being after an accident with electric eels."
    },
    {
        name: "Vulture (Adrian Toomes)",
        actor: "Michael Keaton",
        universe: "Marvel Cinematic Universe",
        firstAppearance: "Spider-Man: Homecoming (2017)",
        returnedInNoWayHome: false,
        summary: "A salvage contractor turned black-market arms dealer using recovered Chitauri and Stark technology."
    },
    {
        name: "Mysterio (Quentin Beck)",
        actor: "Jake Gyllenhaal",
        universe: "Marvel Cinematic Universe",
        firstAppearance: "Spider-Man: Far From Home (2019)",
        returnedInNoWayHome: false,
        summary: "A former Stark Industries holography specialist who stages elemental attacks to present himself as a hero."
    }
];

const villainsMain = document.querySelector("main");
const FAVORITE_VILLAINS_KEY = "webOfVersionsFavoriteVillains";

function getFavoriteVillains() {
    try {
        return JSON.parse(localStorage.getItem(FAVORITE_VILLAINS_KEY)) || [];
    } catch {
        return [];
    }
}

function saveFavoriteVillains(favorites) {
    localStorage.setItem(FAVORITE_VILLAINS_KEY, JSON.stringify(favorites));
}

function setupVillainsPage() {
    const universes = [...new Set(villains.map(villain => villain.universe))];

    villainsMain.innerHTML = `
        <section>
            <h2>Spider-Man Villains</h2>
            <p>Meet the main villains across Spider-Man's film universes. Several adversaries from the Raimi Trilogy and The Amazing Spider-Man Universe also crossed over into the MCU in <em>Spider-Man: No Way Home</em> (2021).</p>
            <div class="filters">
                <div>
                    <label for="villain-universe-filter">Universe</label>
                    <select id="villain-universe-filter">
                        <option value="all">All universes</option>
                        ${universes.map(universe => `<option value="${universe}">${universe}</option>`).join("")}
                    </select>
                </div>
                <div>
                    <label for="crossover-filter">Multiverse Appearance</label>
                    <select id="crossover-filter">
                        <option value="all">All villains</option>
                        <option value="nwh">Appeared in No Way Home (2021)</option>
                    </select>
                </div>
            </div>
            <div id="villains-grid" class="cards-grid"></div>
        </section>
    `;
}

function renderVillains() {
    const selectedUniverse = document.getElementById("villain-universe-filter").value;
    const crossoverOnly = document.getElementById("crossover-filter").value;
    const grid = document.getElementById("villains-grid");
    const favorites = getFavoriteVillains();

    const filteredVillains = villains.filter(villain => {
        const matchesUniverse = selectedUniverse === "all" || villain.universe === selectedUniverse;
        const matchesCrossover = crossoverOnly === "all" || villain.returnedInNoWayHome;
        return matchesUniverse && matchesCrossover;
    });

    if (filteredVillains.length === 0) {
        grid.innerHTML = `<p>No villains match the selected filters.</p>`;
        return;
    }

    grid.innerHTML = filteredVillains.map(villain => {
        const isFavorite = favorites.includes(villain.name);
        const buttonText = isFavorite ? "Favorited" : "Add to Favorites";
        const crossoverNote = villain.returnedInNoWayHome
            ? `<p class="crossover-badge">Also appeared in Spider-Man: No Way Home (2021)</p>`
            : ``;

        return `
            <article class="card">
                <h3>${villain.name}</h3>
                <p><strong>Actor:</strong> ${villain.actor}</p>
                <p><strong>Original Universe:</strong> ${villain.universe}</p>
                <p><strong>First Film:</strong> ${villain.firstAppearance}</p>
                ${crossoverNote}
                <p>${villain.summary}</p>
                <button
                    type="button"
                    class="button favorite-btn"
                    data-villain="${villain.name}"
                    aria-pressed="${isFavorite}"
                >${buttonText}</button>
            </article>
        `;
    }).join("");
}

villainsMain.addEventListener("change", event => {
    if (event.target.id === "villain-universe-filter" || event.target.id === "crossover-filter") {
        renderVillains();
    }
});

villainsMain.addEventListener("click", event => {
    const button = event.target.closest(".favorite-btn");
    if (!button) return;

    const villainName = button.dataset.villain;
    const updatedFavorites = new Set(getFavoriteVillains());

    if (updatedFavorites.has(villainName)) {
        updatedFavorites.delete(villainName);
    } else {
        updatedFavorites.add(villainName);
    }

    saveFavoriteVillains([...updatedFavorites]);
    renderVillains();
});

setupVillainsPage();
renderVillains();