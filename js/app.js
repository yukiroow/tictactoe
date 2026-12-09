import { ThemeSwitcher } from "./components/ThemeSwitcher.js";
import {
    catchRefreshShortcut,
    catchReloadEvent,
    handlePageHide,
} from "./util/reloadUtil.js";
import { setInitialTheme } from "./util/themeUtil.js";
import { renderPage } from "./util/viewUtil.js";

const init = () => {
    const mainContainerRef = document.getElementById("main-container");
    const themeSwitcher = new ThemeSwitcher();
    const commonContainer = document.createElement("div");

    commonContainer.id = "common-container";

    setInitialTheme();
    themeSwitcher.render();
    mainContainerRef.append(commonContainer);
    window.addEventListener('beforeunload', catchReloadEvent);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('keydown', catchRefreshShortcut);
};

init();

renderPage("title");
