/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./*.html", "./js/**/*.js"],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: "#eff8ff",
                    100: "#dbeeff",
                    500: "#1673c9",
                    600: "#125da4",
                    700: "#124b82",
                    900: "#102c49"
                },
                accent: "#00a7a7"
            },
            boxShadow: {
                soft: "0 24px 70px -35px rgba(16, 44, 73, 0.35)"
            }
        }
    },
    plugins: []
};
