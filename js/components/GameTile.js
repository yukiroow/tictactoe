import { getRandomOSVG, getRandomXSVG } from "../util/assetUtil.js";

export class GameTile {
    constructor(position = 0) {
        this.position = position;
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.container = document.createElement("button");
        this.mark = "";
    }

    setAttributes() {
        this.container.type = "button";
        this.container.setAttribute(
            "aria-label",
            `Board cell ${this.position + 1}`,
        );
        this.container.classList.add("game-tile");
    }

    appendElements() {}

    setEvents() {}

    setMark(mark) {
        if (this.mark === mark) {
            return;
        }

        this.mark = mark;
        this.container.classList.toggle(
            "occupied",
            mark === "X" || mark === "O",
        );

        if (mark !== "X" && mark !== "O") {
            this.container.style.webkitMaskImage = "";
            this.container.style.maskImage = "";
            this.container.style.backgroundColor = "transparent";
            this.container.setAttribute(
                "aria-label",
                `Board cell ${this.position + 1}`,
            );
            return;
        }

        const svg = mark === "X" ? getRandomXSVG() : getRandomOSVG();

        this.container.style.webkitMaskImage = `url("${svg}")`;
        this.container.style.maskImage = `url("${svg}")`;
        this.container.style.backgroundColor = "var(--color-text)";
        this.container.setAttribute(
            "aria-label",
            `Board cell ${this.position + 1}: ${mark}`,
        );
    }
}
