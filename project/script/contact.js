const contactMain = document.querySelector("main");
const MESSAGES_KEY = "webOfVersionsContactMessages";

function getSavedMessages() {
    try {
        return JSON.parse(localStorage.getItem(MESSAGES_KEY)) || [];
    } catch {
        return [];
    }
}

function saveMessage(entry) {
    const messages = getSavedMessages();
    messages.push(entry);
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
}

function clearSavedMessages() {
    localStorage.removeItem(MESSAGES_KEY);
}

function escapeHtml(text) {
    const replacements = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };
    return String(text).replace(/[&<>"']/g, char => replacements[char]);
}

function renderSavedMessagesList(messages) {
    if (messages.length === 0) {
        return `<p>No messages saved yet.</p>`;
    }

    return messages.map(msg => `
        <article class="card">
            <h3>${escapeHtml(msg.name)} (${escapeHtml(msg.era)})</h3>
            <p><strong>Email:</strong> ${escapeHtml(msg.email)}</p>
            <p>${escapeHtml(msg.message)}</p>
        </article>
    `).join("");
}

function renderContactPage() {
    const messages = getSavedMessages();

    contactMain.innerHTML = `
        <section>
            <h2>Contact Web of Versions</h2>
            <p>Share feedback, suggest movie comparisons, or send a question about the project.</p>
            <form id="contact-form" class="contact-form" novalidate>
                <div class="form-field">
                    <label for="visitor-name">Name</label>
                    <input type="text" id="visitor-name" name="visitorName" required>
                </div>
                <div class="form-field">
                    <label for="visitor-email">Email</label>
                    <input type="email" id="visitor-email" name="visitorEmail" required>
                </div>
                <div class="form-field">
                    <label for="favorite-era">Favorite Spider-Man Era</label>
                    <select id="favorite-era" name="favoriteEra">
                        <option value="Raimi Trilogy">Raimi Trilogy (2002–2007)</option>
                        <option value="Amazing Spider-Man Universe">The Amazing Spider-Man (2012–2014)</option>
                        <option value="Marvel Cinematic Universe">MCU Spider-Man (2016–2026)</option>
                    </select>
                </div>
                <div class="form-field">
                    <label for="visitor-message">Message</label>
                    <textarea id="visitor-message" name="visitorMessage" rows="5" required></textarea>
                </div>
                <button type="submit" class="button">Send Message</button>
            </form>
            <div id="form-feedback" role="status" aria-live="polite"></div>
        </section>
        <section>
            <h2>Saved Messages (${messages.length})</h2>
            <div id="saved-messages" class="cards-grid">
                ${renderSavedMessagesList(messages)}
            </div>
            ${messages.length > 0
                ? `<button type="button" id="clear-messages-btn" class="button">Clear Saved Messages</button>`
                : ``
            }
        </section>
    `;
}

contactMain.addEventListener("submit", event => {
    if (event.target.id !== "contact-form") return;
    event.preventDefault();

    const nameInput = document.getElementById("visitor-name");
    const emailInput = document.getElementById("visitor-email");
    const eraInput = document.getElementById("favorite-era");
    const messageInput = document.getElementById("visitor-message");
    const feedback = document.getElementById("form-feedback");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const era = eraInput.value;
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
        feedback.innerHTML = `<p class="error-text">Please fill out your name, email, and message before submitting.</p>`;
        return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
        feedback.innerHTML = `<p class="error-text">Please enter a valid email address.</p>`;
        return;
    }

    saveMessage({ name, email, era, message });
    renderContactPage();
    document.getElementById("form-feedback").innerHTML = `<p class="success-text">Thank you, ${escapeHtml(name)}! Your message has been saved.</p>`;
});

contactMain.addEventListener("click", event => {
    if (event.target.id !== "clear-messages-btn") return;
    clearSavedMessages();
    renderContactPage();
    document.getElementById("form-feedback").innerHTML = `<p class="success-text">Saved messages cleared.</p>`;
});

renderContactPage();