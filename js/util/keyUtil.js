export const generateLobbyCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const array = new Uint32Array(6);
    window.crypto.getRandomValues(array);

    return Array.from(array, (num) => chars[num % chars.length]).join("");
};
