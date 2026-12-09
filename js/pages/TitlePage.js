import { renderPage } from "../util/viewUtil.js";

export class TitlePage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.commonContainer = document.getElementById("common-container");

        this.scrollLeft = document.createElement("div");
        this.scrollLeftTrack = document.createElement("div");
        this.scrollRight = document.createElement("div");
        this.scrollRightTrack = document.createElement("div");

        this.titlePair = document.createElement("div");
        this.titleLogo = document.createElement("div");
        this.description = document.createElement("p");
    }

    setAttributes() {
        this.commonContainer.classList.add("title-container");
        this.scrollLeft.classList.add("scroll-left");
        this.scrollLeftTrack.classList.add("scroll-track");
        this.scrollRight.classList.add("scroll-right");
        this.scrollRightTrack.classList.add("scroll-track");
        this.titlePair.classList.add("title-pair");
        this.titleLogo.classList.add("title-logo");

        this.description.textContent = "Press [Enter] to start";
    }

    appendElements() {
        for (let index = 0; index < 4; index++) {
            this.scrollLeftTrack.append(this.createScrollingText());
            this.scrollRightTrack.append(this.createScrollingText());
        }

        this.scrollLeft.append(this.scrollLeftTrack);
        this.scrollRight.append(this.scrollRightTrack);
        this.titlePair.append(this.titleLogo, this.description);

        this.commonContainer.append(
            this.scrollLeft,
            this.titlePair,
            this.scrollRight,
        );
    }

    setEvents() {
        this.handleKeyDown = (event) => {
            if (event.key === "Enter") {
                document.removeEventListener("keydown", this.handleKeyDown);
                renderPage("menu");
            }
        };

        document.addEventListener("keydown", this.handleKeyDown);
    }

    createScrollingText() {
        const span = document.createElement("span");
        span.textContent = "tic tac toe tic tac toe tic tac toe";
        return span;
    }
}
