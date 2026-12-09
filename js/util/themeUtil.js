export const toggleTheme = () => {
    const currentTheme = localStorage.getItem("data-theme");

    if (!currentTheme) {
        localStorage.setItem("data-theme", "light");
        document.documentElement.setAttribute("data-theme", "light");
        return "light";
    }

    // Invert the existing theme
    const newTheme = currentTheme === "light" ? "dark" : "light";
    localStorage.setItem("data-theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);

    return newTheme;
};

export const getCurrentTheme = () => {
    return localStorage.getItem("data-theme");
};
