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
}
