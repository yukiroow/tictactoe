export const getLobbyCode = () => {
    return localStorage.getItem("lobby-code");
};

export const saveLobbyCodeToStorage = (code) => {
    localStorage.setItem("lobby-code", code);
};

export const clearLobbyCode = () => {
    localStorage.removeItem("lobby-code");
    localStorage.removeItem("player-role");
};

export const savePlayerRole = (role) => {
    localStorage.setItem("player-role", role);
};

export const getPlayerRole = () => {
    return localStorage.getItem("player-role");
};

export const checkIfInLobby = () => {
    const lobbyCode = localStorage.getItem("lobby-code");
    if (lobbyCode) {
        return true;
    }

    return false;
};
