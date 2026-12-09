import { quitLobby } from "../service/api.js";
import { clearLobbyCode, getLobbyCode } from "../service/storageService.js";
import { showModal } from "./modalUtil.js";

export const catchReloadEvent = (event) => {
    event.returnValue = "";
};

export const handlePageHide = () => {
    const lobbyCode = getLobbyCode();
    quitLobby(lobbyCode);
    clearLobbyCode();
};
