import { getRandomOSVG, getRandomXSVG } from "../util/assetUtil.js";
import { getLobbyScores } from "../service/storageService.js";

export class Scoreboard {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.container = document.createElement("div");
        this.xPlayerContainer = document.createElement("div");
        this.xMark = document.createElement("span");
        this.xWins = document.createElement("p");
        this.divider = document.createElement("div");
        this.oPlayerContainer = document.createElement("div");
        this.oWins = document.createElement("p");
        this.oMark = document.createElement("span");
    }

    setAttributes() {
        const xSVG = getRandomXSVG();
        const oSVG = getRandomOSVG();

        this.xMark.style.webkitMaskImage = `url("${xSVG}")`;
        this.xMark.style.maskImage = `url("${xSVG}")`;
        this.xMark.setAttribute("role", "img");
        this.xMark.setAttribute("aria-label", "X player");
        const scores = getLobbyScores();

        this.xWins.textContent = `${scores.X} wins`;
        this.oWins.textContent = `${scores.O} wins`;
        this.oMark.style.webkitMaskImage = `url("${oSVG}")`;
        this.oMark.style.maskImage = `url("${oSVG}")`;
        this.oMark.setAttribute("role", "img");
        this.oMark.setAttribute("aria-label", "O player");

        this.container.classList.add("scoreboard-container");
        this.xPlayerContainer.classList.add("scoreboard-player");
        this.xMark.classList.add("scoreboard-mark");
        this.xWins.classList.add("scoreboard-wins");
        this.divider.classList.add("scoreboard-divider");
        this.oPlayerContainer.classList.add("scoreboard-player");
        this.oWins.classList.add("scoreboard-wins");
        this.oMark.classList.add("scoreboard-mark");
    }

    appendElements() {
        this.xPlayerContainer.append(this.xMark, this.xWins);
        this.oPlayerContainer.append(this.oWins, this.oMark);
        this.container.append(
            this.xPlayerContainer,
            this.divider,
            this.oPlayerContainer,
        );
    }

    setEvents() {}

    updateScores() {
        const scores = getLobbyScores();

        this.xWins.textContent = `${scores.X} wins`;
        this.oWins.textContent = `${scores.O} wins`;
    }
}
