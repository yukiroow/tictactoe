import { getCurrentTheme, toggleTheme } from "../util/themeUtil.js";

export class ThemeSwitcher {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.switchButton = document.createElement("button");
        this.icon = document.createElement("div");
    }

    setAttributes() {
        const currentTheme = getCurrentTheme();
        this.switchButton.classList.add("theme-selector");
        if (currentTheme === "light") {
            this.icon.classList.add("sun-icon");
        } else {
            this.icon.classList.add("moon-icon");
        }
    }

    appendElements() {
        this.switchButton.append(this.icon);
    }

    updateState() {
        const currentTheme = getCurrentTheme();
        if (currentTheme === "light") {
            this.icon.classList.remove("moon-icon");
            this.icon.classList.add("sun-icon");
        } else {
            this.icon.classList.remove("sun-icon");
            this.icon.classList.add("moon-icon");
        }
    }

    setEvents() {
        this.switchButton.addEventListener("click", () => {
            toggleTheme();
            this.updateState();
        });
    }

    render() {
        const bodyRef = document.body;
        bodyRef.append(this.switchButton);
    }
}
