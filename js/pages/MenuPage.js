export class MenuPage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.commonContainer = document.getElementById("common-container");
    }

    setAttributes() {
        this.commonContainer.classList = "";
        this.commonContainer.classList.add("game-container");
    }

    appendElements() {}

    setEvents() {}
}
