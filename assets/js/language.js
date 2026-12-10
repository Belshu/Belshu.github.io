
// Language configuration
const LANGUAGE_KEY = "belshu-language";
const SESSION_KEY = "belshu-language-session";

// true: automatic redirection
// false: language suggestion
const AUTO_REDIRECT = false;

// Retrieve the user's saved preference
function getSavedLanguage() {
    try {
        return localStorage.getItem(LANGUAGE_KEY);
    } catch {
        return null;
    }
}

// Save the user's manual preference
function saveLanguage(language) {
    try {
        localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
        // Navigation remains available without storage
    }
}

// Detect the browser's preferred supported language
function detectBrowserLanguage() {
    const languages = navigator.languages?.length
        ? navigator.languages
        : [navigator.language];

    for (const language of languages) {
        const code = language.toLowerCase().split("-")[0];

        if (code === "es" || code === "en") {
            return code;
        }
    }

    return "en";
}

// Check whether this is the first page of the session
function isFirstVisit() {
    try {
        if (sessionStorage.getItem(SESSION_KEY)) {
            return false;
        }

        sessionStorage.setItem(SESSION_KEY, "true");
        return true;
    } catch {
        return false;
    }
}

// Save manual language selections
document.addEventListener("click", (event) => {
    const selector = event.target.closest("[data-language]");

    if (selector) {
        saveLanguage(selector.dataset.language);
    }
});

// Initialise language detection
function initLanguage() {
    const firstVisit = isFirstVisit();

    // Only detect language on the main homepage
    if (!firstVisit || window.location.pathname !== "/") {
        return;
    }

    const savedLanguage = getSavedLanguage();

    const preferredLanguage =
        savedLanguage === "es" || savedLanguage === "en"
            ? savedLanguage
            : detectBrowserLanguage();

    if (preferredLanguage === "es") {
        return;
    }

    // Respect an explicitly saved English preference
    if (AUTO_REDIRECT || savedLanguage === "en") {
        window.location.replace("/en/");
        return;
    }

    // Otherwise, display the language suggestion
    const suggestion = document.getElementById("language-suggestion");

    if (suggestion) {
        suggestion.hidden = false;
    }
}

initLanguage();
