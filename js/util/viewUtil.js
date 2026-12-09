import { MenuPage } from "../pages/MenuPage.js";
import { TitlePage } from "../pages/TitlePage.js";
import { GamePage } from "../pages/GamePage.js";

export const renderPage = (page) => {
    const commonContainer = document.getElementById("common-container");
    commonContainer.replaceChildren();
    commonContainer.classList = "";

    switch (page) {
        case "title":
            zoomBackgroundOut();
            new TitlePage();
            break;
        case "menu":
            zoomBackgroundIn();
            new MenuPage();
            break;
        case "game":
            new GamePage();
            break;
    }
};

const zoomBackgroundIn = () => {
    const parentContainer = document.getElementById("main-container");
    parentContainer.classList = "";
    parentContainer.classList.add("bg-in-game");
};

const zoomBackgroundOut = () => {
    const parentContainer = document.getElementById("main-container");
    parentContainer.classList = "";
    parentContainer.classList.add("bg-start");
};
