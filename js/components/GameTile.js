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
        this.markElement = document.createElement("span");
        this.mark = "";
    }

    setAttributes() {
        this.container.type = "button";
        this.container.setAttribute(
            "aria-label",
            `Board cell ${this.position + 1}`,
        );
        this.container.classList.add("game-tile");
        this.markElement.classList.add("game-tile-mark");
    }

    appendElements() {
        this.container.append(this.markElement);
    }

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
            this.markElement.style.webkitMaskImage = "";
            this.markElement.style.maskImage = "";
            this.markElement.style.backgroundColor = "transparent";
            this.container.setAttribute(
                "aria-label",
                `Board cell ${this.position + 1}`,
            );
            return;
        }

        const svg = mark === "X" ? getRandomXSVG() : getRandomOSVG();

        this.markElement.style.webkitMaskImage = `url("${svg}")`;
        this.markElement.style.maskImage = `url("${svg}")`;
        this.markElement.style.backgroundColor = "var(--color-text)";
        this.container.setAttribute(
            "aria-label",
            `Board cell ${this.position + 1}: ${mark}`,
        );
    }

    highlight() {
        this.markElement.style.backgroundColor = "var(--color-move-win)";
    }
}
