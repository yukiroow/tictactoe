import { quitLobby } from "../service/api.js";
import { clearLobbyCode, getLobbyCode } from "../service/storageService.js";

export const catchReloadEvent = (event) => {
    event.returnValue = "";
};

export const handlePageHide = () => {
    const lobbyCode = getLobbyCode();

    if (!lobbyCode) {
        return;
    }

    quitLobby(lobbyCode);
    clearLobbyCode();
};
