let language = "fr";

const translations = {
    fr: {
        title: "Tutoriel de modding POULER ENGINE",
        description: "Bienvenue dans le guide de modding de POULER ENGINE.",
        languageName: "Français",
        flag: "https://flagcdn.com/fr.svg"
    },

    en: {
        title: "POULER ENGINE Modding Tutorial",
        description: "Welcome to the POULER ENGINE modding guide.",
        languageName: "English",
        flag: "https://flagcdn.com/gb.svg"
    }
};

function setLanguage(lang) {
    language = lang;

    document.getElementById("title").textContent =
        translations[language].title;

    document.getElementById("description").textContent =
        translations[language].description;

    document.getElementById("currentLanguage").textContent =
        translations[language].languageName;

    document.getElementById("currentFlag").src =
        translations[language].flag;

    document.documentElement.lang = language;

    // Fermer le menu après sélection
    document.getElementById("languageDropdown").classList.remove("open");
}

const languageToggle = document.getElementById("languageToggle");
const languageDropdown = document.getElementById("languageDropdown");

languageToggle.addEventListener("click", () => {
    languageDropdown.classList.toggle("open");
});

// Fermer le menu en cliquant ailleurs
document.addEventListener("click", (event) => {
    if (!event.target.closest(".language-selector")) {
        languageDropdown.classList.remove("open");
    }
});
