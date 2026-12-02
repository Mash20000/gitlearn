
// ==================================
// 14 WEBSITE THEMES
// ==================================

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


// ==================================
// SELECT HTML ELEMENTS
// ==================================

const themeButton = document.getElementById("themeButton");

const themeName = document.getElementById("themeName");

const themeCount = document.getElementById("themeCount");


// ==================================
// CURRENT THEME
// ==================================

let currentTheme = -1;


// ==================================
// CHANGE THEME FUNCTION
// ==================================

function changeTheme() {

    // Move to the next theme
    currentTheme++;

    // Reset after the 14th theme
    if (currentTheme >= themes.length) {

        currentTheme = 0;

    }

    // Get selected theme
    const selectedTheme = themes[currentTheme];

    // Apply selected theme
    document.body.dataset.theme = selectedTheme.id;

    // Display theme name
    themeName.textContent = selectedTheme.name;

    // Display theme number
    themeCount.textContent =
        `Design ${currentTheme + 1} of ${themes.length}`;

    // Change button text
    themeButton.textContent = "Next Design →";

}


// ==================================
// BUTTON EVENT LISTENER
// ==================================

themeButton.addEventListener("click", changeTheme);
