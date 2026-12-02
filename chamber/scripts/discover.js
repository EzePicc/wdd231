import { places } from "../data/discover.mjs";

const discoverGrid = document.querySelector("#discover-grid");

function displayPlaces() {
    discoverGrid.innerHTML = "";

    places.forEach((place) => {
        const card = document.createElement("article");

        card.classList.add("discover-card");

        card.innerHTML = `
            <h2>${place.name}</h2>

            <figure>
                <img src="images/${place.image}"
                    alt="${place.name}"
                    loading="lazy"
                    width="300"
                    height="200">
            </figure>

            <address>
                ${place.address}
            </address>

            <p>
                ${place.description}
            </p>

            <button type="button">Learn More</button>
        `;

        discoverGrid.appendChild(card);
    });
}

function displayVisitMessage() {
    const visitMessage = document.querySelector("#visitor-message");

    const currentVisit = Date.now();
    const lastVisit = localStorage.getItem("lastVisit");

    if (!lastVisit) {
        visitMessage.textContent =
            "Welcome! Let us know if you have any questions.";
    } else {
        const elapsedTime = currentVisit - Number(lastVisit);
        const millisecondsPerDay = 1000 * 60 * 60 * 24;

        const daysSinceVisit = Math.floor(
            elapsedTime / millisecondsPerDay
        );

        if (daysSinceVisit < 1) {
            visitMessage.textContent =
                "Back so soon! Awesome!";
        } else if (daysSinceVisit === 1) {
            visitMessage.textContent =
                "You last visited 1 day ago.";
        } else {
            visitMessage.textContent =
                `You last visited ${daysSinceVisit} days ago.`;
        }
    }

    localStorage.setItem("lastVisit", currentVisit);
}

function displayFooterInformation() {
    document.querySelector("#current-year").textContent =
        new Date().getFullYear();

    document.querySelector("#last-modified").textContent =
        new Date(document.lastModified).toLocaleString("en-US", {
            dateStyle: "long"
        });
}

displayPlaces();
displayVisitMessage();
displayFooterInformation();