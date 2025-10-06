export function loadAbout() {

    const content = document.getElementById("content");
    content.innerHTML = ""; // Vorherige Inhalte löschen

    const heading = document.createElement("h1");
    heading.textContent = "Über uns";

    const aboutText = document.createElement("p");
    aboutText.textContent = `
        Morizzl – das ist nicht nur ein Name, sondern eine Herzensangelegenheit.
        Das Restaurant wurde von einem musikliebenden Gründer ins Leben gerufen, 
        der seine Leidenschaft für nährendes Essen und kreative Begegnungen mit in die Küche bringt.
        Was als Idee zwischen Beats, Büchern und Gesprächen mit Freund:innen entstand, wurde Wirklichkeit: 
        Ein Ort, an dem Porridge nicht langweilig, sondern inspirierend schmeckt.
    `;

    const visionText = document.createElement("p");
    visionText.textContent = `
        Unser Ziel ist es, gesunde, liebevoll zubereitete Speisen anzubieten, 
        die Körper und Geist nähren – ob süß oder herzhaft, ob vegan oder vegetarisch. 
        Dabei setzen wir auf saisonale Zutaten, nachhaltige Prozesse und eine offene, herzliche Atmosphäre. 
        Schön, dass du da bist.
    `;

    content.appendChild(heading);
    content.appendChild(aboutText);
    content.appendChild(visionText);
}