
const themes = [
    { id: "minimalist", name: "Minimalist" },
    { id: "dark", name: "Dark Modern" },
    { id: "glass", name: "Glassmorphism" },
    { id: "cyberpunk", name: "Cyberpunk" },
    { id: "corporate", name: "Corporate Professional" },
    { id: "gradient", name: "Gradient Modern" },
    { id: "neumorphism", name: "Neumorphism" },
    { id: "elegant", name: "Elegant Portfolio" },
    { id: "material", name: "Material Design" },
    { id: "creative", name: "Creative Colorful" },
    { id: "terminal", name: "Terminal Developer" },
    { id: "luxury", name: "Luxury Black & Gold" },
    { id: "ocean", name: "Ocean Blue" },
    { id: "swiss", name: "Swiss Minimalist" }
];

const themeButton = document.getElementById("themeButton");
const themeName = document.getElementById("themeName");
const themeCount = document.getElementById("themeCount");

let currentTheme = -1;

themeButton.addEventListener("click", function () {

    // Move to the next theme
    currentTheme++;

    // Return to the beginning after 14 themes
    if (currentTheme >= themes.length) {
        currentTheme = 0;
    }

    // Get the selected theme
    const selectedTheme = themes[currentTheme];

    // Change the website design
    document.body.dataset.theme = selectedTheme.id;

    // Update theme information
    themeName.textContent = selectedTheme.name;

    themeCount.textContent =
        `Design ${currentTheme + 1} of ${themes.length}`;

    // Update button text
    themeButton.textContent = "Next Design →";

});
