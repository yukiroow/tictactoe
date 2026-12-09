import { ThemeSwitcher } from "./components/ThemeSwitcher.js";
import { setInitialTheme } from "./util/themeUtil.js";
import { TitlePage } from "./pages/TitlePage.js";

const init = () => {
    const themeSwitcher = new ThemeSwitcher();
    const commonContainer = document.createElement("div");
    commonContainer.id = "common-container";
    setInitialTheme();
    themeSwitcher.render();
    document.body.append(commonContainer);
};

init();

const titlePage = new TitlePage();

titlePage.render();
