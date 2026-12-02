const referencesMain = document.querySelector("main");

const projectReferences = [
    {
        category: "Articles & Character Research",
        items: [
            {
                text: "Kameen, Liz. \"In Defense of Tom Holland's Spider-Man.\" The Comenian, October 27, 2023.",
                label: "The Comenian",
                url: "https://comenian.org/9795/opinions/in-defense-of-tom-hollands-spider-man/"
            },
            {
                text: "\"Tobey Maguire, Tom Holland, and Spider-Man Film Coverage.\" Yahoo Entertainment.",
                label: "Yahoo Entertainment",
                url: "https://www.yahoo.com/entertainment/tobey-maguire-tom-holland-more-150017791.html"
            },
            {
                text: "\"Peter Parker (2002 film series character).\" Wikipedia.",
                label: "Wikipedia",
                url: "https://en.wikipedia.org/wiki/Peter_Parker_(2002_film_series_character)"
            }
        ]
    },
    {
        category: "Images & Visual Assets",
        items: [
            {
                text: "Web of Versions emblem (images/logo.svg) — original vector graphic created by Melissa A. Vieira for this project.",
                label: "",
                url: ""
            },
            {
                text: "Spider-Man hero image (images/spider-man.webp) — sourced from Tobey Maguire Spider-Man collection on Pinterest.",
                label: "Pinterest",
                url: "https://www.pinterest.com/gridlocked2079/tobey-maguire-spider-man/"
            },
            {
                text: "Andrew Garfield Spider-Man suit image (images/andrew-garfield.webp) and coverage — Rolling Stone Brasil, January 14, 2011.",
                label: "Rolling Stone Brasil",
                url: "https://rollingstone.com.br/noticia/veja-a-primeira-imagem-de-andrew-garfield-com-a-roupa-de-homem-aranha/"
            },
            {
                text: "Tobey Maguire Spider-Man portrait reference (images/tobey-maguire.webp) — r/Spiderman, Reddit.",
                label: "Reddit (r/Spiderman)",
                url: "https://www.reddit.com/r/Spiderman/comments/o9c1or/happy_birthday_to_tobey_maguire/"
            },
            {
                text: "Tom Holland Spider-Man portrait (images/tom-holland.webp) — photo courtesy of Polygon via The Comenian.",
                label: "The Comenian / Polygon",
                url: "https://comenian.org/9795/opinions/in-defense-of-tom-hollands-spider-man/"
            }
        ]
    },
    {
        category: "Typography & Comic Origins",
        items: [
            {
                text: "Oswald and Open Sans font families loaded from Google Fonts.",
                label: "Google Fonts",
                url: "https://fonts.google.com/"
            },
            {
                text: "Spider-Man creation and origin context referencing Stan Lee, Steve Ditko, and Amazing Fantasy #15 (1962), alongside theatrical release years and character appearances.",
                label: "",
                url: ""
            }
        ]
    }
];

function formatReferenceItem(item) {
    if (item.url) {
        return `<li>${item.text} (<a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.label}</a>)</li>`;
    }
    return `<li>${item.text}</li>`;
}

function renderReferences() {
    referencesMain.innerHTML = `
        <section>
            <h2>Project References</h2>
            <p>Sources, articles, image credits, and typography used in Web of Versions.</p>
            ${projectReferences.map(group => `
                <article class="card">
                    <h3>${group.category}</h3>
                    <ul>
                        ${group.items.map(item => formatReferenceItem(item)).join("")}
                    </ul>
                </article>
            `).join("")}
        </section>
    `;
}

renderReferences();