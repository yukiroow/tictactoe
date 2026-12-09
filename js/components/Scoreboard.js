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
        this.xMark.textContent = "X";
        this.xWins.textContent = "0 wins";
        this.oWins.textContent = "0 wins";
        this.oMark.textContent = "O";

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
}
