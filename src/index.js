import "./styles.css";
import { defaultPage } from "./defaultPage.js"
import { menuPage } from "./menuPage.js";
import { contactPage } from "./contactPage.js";

(() => {

    // Declaring variables
    const navEl = document.querySelector('nav');
    const contentEl = document.getElementById('content');

    // Run default page
    defaultPage(contentEl);

    // Adding listener to the buttons.
    navEl.addEventListener('click', (e)=> {
        if(e.target.textContent === "About") {
            defaultPage(contentEl);
        };
        
        if(e.target.textContent === "Menu") {
            menuPage(contentEl);
        };

        if(e.target.textContent === "Contact") {
            contactPage(contentEl);
        }
    });

})();
