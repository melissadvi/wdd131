const movies = [
    {
        title: "Spider-Man (2002)",
        actor: "Tobey Maguire",
        actors: ["Tobey Maguire"],
        year: 2002,
        universe: "Raimi Trilogy",
        note: ""
    },
    {
        title: "Spider-Man 2 (2004)",
        actor: "Tobey Maguire",
        actors: ["Tobey Maguire"],
        year: 2004,
        universe: "Raimi Trilogy",
        note: ""
    },
    {
        title: "Spider-Man 3 (2007)",
        actor: "Tobey Maguire",
        actors: ["Tobey Maguire"],
        year: 2007,
        universe: "Raimi Trilogy",
        note: ""
    },
    {
        title: "The Amazing Spider-Man (2012)",
        actor: "Andrew Garfield",
        actors: ["Andrew Garfield"],
        year: 2012,
        universe: "Amazing Spider-Man Universe",
        note: ""
    },
    {
        title: "The Amazing Spider-Man 2 (2014)",
        actor: "Andrew Garfield",
        actors: ["Andrew Garfield"],
        year: 2014,
        universe: "Amazing Spider-Man Universe",
        note: ""
    },
    {
        title: "Spider-Man: Homecoming (2017)",
        actor: "Tom Holland",
        actors: ["Tom Holland"],
        year: 2017,
        universe: "Marvel Cinematic Universe",
        note: ""
    },
    {
        title: "Spider-Man: Far From Home (2019)",
        actor: "Tom Holland",
        actors: ["Tom Holland"],
        year: 2019,
        universe: "Marvel Cinematic Universe",
        note: ""
    },
    {
        title: "Spider-Man: No Way Home (2021)",
        actor: "Tom Holland",
        actors: ["Tom Holland", "Tobey Maguire", "Andrew Garfield"],
        year: 2021,
        universe: "Marvel Cinematic Universe",
        note: "Also features Tobey Maguire and Andrew Garfield"
    },
    {
        title: "Spider-Man: Brand New Day (2026)",
        actor: "Tom Holland",
        actors: ["Tom Holland"],
        year: 2026,
        universe: "Marvel Cinematic Universe",
        note: ""
    }
];

const moviesList = document.getElementById("movies-list");
const actorFilter = document.getElementById("actor-filter");
const universeFilter = document.getElementById("universe-filter");
const sortOrder = document.getElementById("sort-order");

const STORAGE_KEY = "webOfVersionsWatchedMovies";

function getWatchedMovies() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveWatchedMovies(watchedTitles) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchedTitles));
}

function populateUniverseFilter() {
    const universes = [...new Set(movies.map(movie => movie.universe))];
    universeFilter.innerHTML = `<option value="all">All universes</option>` +
        universes.map(universe => `<option value="${universe}">${universe}</option>`).join("");
}

function getFilteredAndSortedMovies() {
    const selectedActor = actorFilter.value;
    const selectedUniverse = universeFilter.value;
    const order = sortOrder.value;

    const filtered = movies.filter(movie => {
        const matchesActor = !selectedActor || movie.actors.includes(selectedActor);
        const matchesUniverse = selectedUniverse === "all" || movie.universe === selectedUniverse;
        return matchesActor && matchesUniverse;
    });

    return filtered.sort((a, b) => order === "asc" ? a.year - b.year : b.year - a.year);
}

function formatCastDisplay(movie) {
    if (movie.actors.length > 1) {
        const guestActors = movie.actors.filter(name => name !== movie.actor).join(" & ");
        return `${movie.actor} <span class="cast-note">(with ${guestActors})</span>`;
    }
    return movie.actor;
}

function renderMovies() {
    const list = getFilteredAndSortedMovies();
    const watched = getWatchedMovies();

    if (list.length === 0) {
        moviesList.innerHTML = `<tr><td colspan="5">No movies match the selected filters.</td></tr>`;
        return;
    }

    moviesList.innerHTML = list.map(movie => {
        const isChecked = watched.includes(movie.title) ? "checked" : "";
        return `
            <tr>
                <td>
                    <input
                        type="checkbox"
                        class="watched-checkbox"
                        data-title="${movie.title}"
                        aria-label="Mark ${movie.title} as watched"
                        ${isChecked}
                    >
                </td>
                <td>${movie.title}</td>
                <td>${movie.year}</td>
                <td>${formatCastDisplay(movie)}</td>
                <td>${movie.universe}</td>
            </tr>
        `;
    }).join("");
}

moviesList.addEventListener("change", event => {
    if (!event.target.classList.contains("watched-checkbox")) return;

    const title = event.target.dataset.title;
    const currentWatched = new Set(getWatchedMovies());

    if (event.target.checked) {
        currentWatched.add(title);
    } else {
        currentWatched.delete(title);
    }

    saveWatchedMovies([...currentWatched]);
});

actorFilter.addEventListener("change", renderMovies);
universeFilter.addEventListener("change", renderMovies);
sortOrder.addEventListener("change", renderMovies);

populateUniverseFilter();
renderMovies();