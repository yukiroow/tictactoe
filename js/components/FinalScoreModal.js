import { getRandomOSVG, getRandomXSVG } from "../util/assetUtil.js";

export class FinalScoreModal {
    constructor(scores) {
        this.scores = {
            X: scores?.X || 0,
            O: scores?.O || 0,
        };
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.modalContainer = document.createElement("div");
        this.modal = document.createElement("div");
        this.actions = document.createElement("div");

        this.xButton = document.createElement("button");
        this.title = document.createElement("h2");
        this.resultText = document.createElement("p");
        this.scoreboard = document.createElement("div");

        this.xPlayerContainer = document.createElement("div");
        this.xMark = document.createElement("span");
        this.xValue = document.createElement("p");
        this.xLabel = document.createElement("p");

        this.divider = document.createElement("div");

        this.oPlayerContainer = document.createElement("div");
        this.oMark = document.createElement("span");
        this.oValue = document.createElement("p");
        this.oLabel = document.createElement("p");

        this.closeButton = document.createElement("button");
        this.modalBackground = document.createElement("div");
    }

    setAttributes() {
        this.xButton.textContent = "X";
        this.title.textContent = "Final Score";
        this.resultText.textContent =
            this.scores.X > this.scores.O
                ? "X wins!"
                : this.scores.O > this.scores.X
                  ? "O wins!"
                  : "It's a draw!";

        const xSVG = getRandomXSVG();
        const oSVG = getRandomOSVG();

        this.xMark.style.webkitMaskImage = `url("${xSVG}")`;
        this.xMark.style.maskImage = `url("${xSVG}")`;
        this.xMark.setAttribute("role", "img");
        this.xMark.setAttribute("aria-label", "X player");

        this.oMark.style.webkitMaskImage = `url("${oSVG}")`;
        this.oMark.style.maskImage = `url("${oSVG}")`;
        this.oMark.setAttribute("role", "img");
        this.oMark.setAttribute("aria-label", "O player");

        this.xValue.textContent = `${this.scores.X}`;
        this.xLabel.textContent = "X";
        this.divider.textContent = ":";
        this.oValue.textContent = `${this.scores.O}`;
        this.oLabel.textContent = "O";
        this.closeButton.textContent = "OK";

        this.modalContainer.classList.add("modal-container");
        this.modal.classList.add("modal", "final-score-modal");
        this.xButton.classList.add("x-button");
        this.title.classList.add("final-score-title");
        this.resultText.classList.add("final-score-result");
        this.scoreboard.classList.add("final-score-board");
        this.xPlayerContainer.classList.add("final-score-player");
        this.oPlayerContainer.classList.add("final-score-player");
        this.xMark.classList.add("final-score-mark");
        this.oMark.classList.add("final-score-mark");
        this.xValue.classList.add("final-score-value");
        this.oValue.classList.add("final-score-value");
        this.xLabel.classList.add("final-score-label");
        this.oLabel.classList.add("final-score-label");
        this.divider.classList.add("final-score-divider");
        this.actions.classList.add("actions", "final-score-actions");
        this.closeButton.classList.add("confirm-button");
        this.modalBackground.classList.add("modal-background");

        if (this.scores.X > this.scores.O) {
            this.xPlayerContainer.classList.add("is-winner");
        } else if (this.scores.O > this.scores.X) {
            this.oPlayerContainer.classList.add("is-winner");
        }
    }

    appendElements() {
        this.xPlayerContainer.append(this.xMark, this.xValue, this.xLabel);
        this.oPlayerContainer.append(this.oMark, this.oValue, this.oLabel);
        this.scoreboard.append(
            this.xPlayerContainer,
            this.divider,
            this.oPlayerContainer,
        );
        this.actions.append(this.closeButton);
        this.modal.append(
            this.xButton,
            this.title,
            this.resultText,
            this.scoreboard,
            this.actions,
        );
        this.modalContainer.append(this.modal);
    }

    setEvents() {
        const close = (event) => {
            event.preventDefault();
            this.modal.classList.add("closing");
            this.modalBackground.classList.add("closing");
        };

        this.xButton.addEventListener("click", close);
        this.closeButton.addEventListener("click", close);

        this.modal.addEventListener("animationend", (event) => {
            if (event.animationName === "slideOutBottom") {
                this.modalContainer.remove();
                this.modalBackground.remove();
            }
        });
    }

    show() {
        const bodyRef = document.body;
        bodyRef.prepend(this.modalContainer);
        bodyRef.prepend(this.modalBackground);
    }
}
