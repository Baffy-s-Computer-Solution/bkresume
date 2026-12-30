const config = window.PORTFOLIO_CONFIG;

document.querySelectorAll("[data-cv-link]").forEach((link) => {
    if (config && config.cv) {
        link.href = config.cv.path;
        link.download = config.cv.filename;
    }
});

const currentYear = document.getElementById("current-year");
if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

const navigation = document.querySelector(".nav-menu");
if (navigation) {
    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navigation.open = false;
        });
    });
}
