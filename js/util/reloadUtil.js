import { quitLobby } from "../service/api.js";
import { showModal } from "./modalUtil.js";
import {
    clearLobbyCode,
    getLobbyCode,
    getPlayerRole,
} from "../service/storageService.js";

export const catchReloadEvent = (event) => {
    if (!getLobbyCode()) {
        return;
    }

    event.preventDefault();
    event.returnValue = "";
};

export const catchRefreshShortcut = (event) => {
    const isRefreshShortcut =
        event.key === "F5" ||
        ((event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "r");

    if (!isRefreshShortcut || !getLobbyCode()) {
        return;
    }

    event.preventDefault();

    if (document.querySelector(".modal-container")) {
        return;
    }

    const message =
        getPlayerRole() === "SPECTATOR"
            ? "Refreshing the page will leave the lobby."
            : "Refreshing the page will terminate the lobby.";

    showModal(
        "Refresh Page",
        message,
        async () => {
            if (getPlayerRole() !== "SPECTATOR") {
                await quitLobby(getLobbyCode()).catch(() => {});
            }

            clearLobbyCode();
            window.location.reload();
        },
        "",
    );
};

export const handlePageHide = (event) => {
    if (event?.persisted) {
        return;
    }

    const lobbyCode = getLobbyCode();

    if (!lobbyCode) {
        return;
    }

    if (getPlayerRole() !== "SPECTATOR") {
        quitLobby(lobbyCode);
    }

    clearLobbyCode();
};
