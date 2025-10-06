import süßPorrage from "./süß.png";
import saltyPorrage from "./salt.png";
import goldenmilk from "./golden.jpg";
import haferdrink from "./hafer.jpg";

export function loadMenu() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const heading = document.createElement("h1");
    heading.textContent = "Unsere Speisekarte – Morizzl Porridge & More";

    const intro = document.createElement("p");
    intro.textContent = "Ob süß oder salzig, warm oder kalt – bei uns findest du nährendes Soulfood und belebende Getränke für jeden Geschmack.";

    const menuSections = [
        {
            title: "🥣 Süßes Porridge",
            items: [
                "Apfel-Zimt mit Mandelmus und Rosinen",
                "Beerenliebe mit Himbeeren, Blaubeeren und Vanille",
                "Banoffee – Banane, Erdnussbutter & dunkle Schokolade",
                "Kokos-Kardamom mit Datteln & Pistazien"
            ],
            image: süßPorrage,
            imageAlt: "Süßes Porridge"
        },
        {
            title: "🍛 Herzhaftes Porridge",
            items: [
                "Kräuterseitling & Frühlingslauch mit Miso-Tahini",
                "Süßkartoffel, Kurkuma & Spiegelei",
                "Tomate-Basilikum mit Cashew-Parmesan",
                "Avocado, Chiliöl & Sesam-Crunch"
            ],
            image: saltyPorrage,
            imageAlt: "Herzhaftes Porridge"
        },
        {
            title: "☕ Warme Getränke",
            items: [
                "Spezialitätenkaffee (Espresso, Flat White, Cappuccino)",
                "Goldene Milch (Kurkuma, Hafermilch, Zimt)",
                "Chai Latte (hausgemacht, vegan)",
                "Bio-Kräutertee & Ingwer-Zitronen-Aufguss"
            ],
            image: goldenmilk,
            imageAlt: "Goldene Milch"
        },
        {
            title: "🥤 Kalte Getränke",
            items: [
                "Hausgemachter Eistee (z. B. Pfirsich-Rosmarin)",
                "Kombucha (wechselnde Sorten)",
                "Hafer-Shake mit Banane & Kakao",
                "Still oder Sprudel (regional, plastikfrei)"
            ],
            image: haferdrink,
            imageAlt: "Haferdrink"
        }
    ];

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");

    menuSections.forEach(section => {
        const sectionEl = document.createElement("section");
        sectionEl.classList.add("menu-section");

        const titleEl = document.createElement("h2");
        titleEl.textContent = section.title;

        const flexWrapper = document.createElement("div");
        flexWrapper.classList.add("menu-flex");

        if (section.image) {
            const imageEl = document.createElement("img");
            imageEl.src = section.image;
            imageEl.alt = section.imageAlt || "";
            imageEl.classList.add("menu-image");
            flexWrapper.appendChild(imageEl);
        }

        const list = document.createElement("ul");
        section.items.forEach(item => {
            const listItem = document.createElement("li");
            listItem.textContent = item;
            list.appendChild(listItem);
        });

        flexWrapper.appendChild(list);
        sectionEl.appendChild(titleEl);
        sectionEl.appendChild(flexWrapper);
        menuContainer.appendChild(sectionEl);
    });

    content.appendChild(heading);
    content.appendChild(intro);
    content.appendChild(menuContainer);
}