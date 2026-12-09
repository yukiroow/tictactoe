export const getLobbyCode = () => {
    return localStorage.getItem("lobby-code");
};

export const saveLobbyCodeToStorage = (code) => {
    localStorage.setItem("lobby-code", code);
};

export const clearLobbyCode = () => {
    localStorage.removeItem("lobby-code");
};

export const checkIfInLobby = () => {
    const lobbyCode = localStorage.getItem("lobby-code");
    if (lobbyCode) {
        return true;
    }

    return false;
};
