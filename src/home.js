import restaurantImg from "./restaurant.jpg"; // Wichtig für Webpack!

export function loadHome() {
    const content = document.getElementById("content");
    content.innerHTML = ""; // Alte Inhalte entfernen

    // Hauptüberschrift
    const heading = document.createElement("h1");
    heading.textContent = "Willkommen bei Morizzl – Porridge & Soul";

    // Bild
    const image = document.createElement("img");
    image.src = restaurantImg;
    image.alt = "Einblick ins Restaurant Morizzl";
    image.style.borderRadius = "12px";
    image.style.marginTop = "1rem";

    // Slogan
    const slogan = document.createElement("h2");
    slogan.textContent = "Porridge neu gedacht – warm, nährend, magisch.";

    // Beschreibung
    const paragraph = document.createElement("p");
    paragraph.textContent = "Tauche ein in eine Welt voller Aromen: Unser Porridge ist mehr als ein Frühstück – es ist ein Ritual. Regional, bio, mit Liebe gekocht.";

    // Highlights
    const highlights = document.createElement("ul");
    highlights.innerHTML = `
        <li>🌾 Frisch geschroteter Hafer</li>
        <li>🍯 Hausgemachte Toppings mit saisonalen Früchten</li>
        <li>🌿 Vegane & glutenfreie Optionen</li>
        <li>☕ Specialty Coffee & selbstgemachte Goldene Milch</li>
    `;

    // Öffnungszeiten
    const hours = document.createElement("p");
    hours.innerHTML = `<strong>Öffnungszeiten:</strong><br>
        Montag – Freitag: 8:00 – 14:00<br>
        Samstag & Sonntag: 9:00 – 15:00`;

    // Call-to-Action
    const cta = document.createElement("p");
    cta.textContent = "Komm vorbei und starte deinen Tag mit einem Lächeln und einer warmen Schale voller Glück.";

    // Anhängen an DOM
    content.appendChild(heading);
    content.appendChild(image);
    content.appendChild(slogan);
    content.appendChild(paragraph);
    content.appendChild(highlights);
    content.appendChild(hours);
    content.appendChild(cta);
}