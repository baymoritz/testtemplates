import "./styles.css";
// import "./pageload.js"
// import "./home.js"
// import "./menu.js"
// import "./about.js"

import { loadHome } from "./home.js"
import { loadAbout } from "./about.js"
import { loadMenu } from "./menu.js"


function deleteAllContent() {
    const content = document.getElementById("content");
    while (content.firstChild) {
        content.removeChild(content.firstChild);
    }
}

//pageload
loadHome();

// get element buttom about, when clicked, delete all in dom, after load about
const aboutButton = document.getElementById("aboutBtn");
aboutButton.addEventListener("click", () => {
    deleteAllContent();
    loadAbout();
});


//get elemnt button menu, wehen cliekd delete all, after load menu
const MenuButton = document.getElementById("MenuBtn");
MenuButton.addEventListener("click", () => {
    deleteAllContent();
    loadMenu();
});

//get elemnt button home, wehen cliekd delete all, after load home
const homeButton = document.getElementById("HomeBtn");
homeButton.addEventListener("click", () => {
    deleteAllContent();
    loadHome();
});


// console.log("Hallo")