import { loadHomePage } from "./homepage.js";
import { loadMenuPage } from "./menu.js";
import { loadAboutPage } from "./about.js";

loadHomePage();

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        let current_id = e.currentTarget.id;

        if (current_id === "home-btn") {
            loadHomePage();
        } else if (current_id === "menu-btn") {
            loadMenuPage();
        } else if (current_id === "about-btn") {
            loadAboutPage();
        };
    });
});