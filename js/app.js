import { ThemeSwitcher } from "./components/ThemeSwitcher.js";
import { showModal } from "./util/modalUtil.js";
import { setInitialTheme } from "./util/themeUtil.js";

// showModal("Leave Lobby", "Are you sure you want to leave the lobby?", () =>
//     alert("Yep"),
// );

const themeSwitcher = new ThemeSwitcher();
setInitialTheme();
themeSwitcher.render();
