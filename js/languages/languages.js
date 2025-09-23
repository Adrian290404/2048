const spanish = document.getElementById("spanish")
const english = document.getElementById("english")

function setLanguage(lang) {
    localStorage.setItem("language", lang);

    if (lang === "spanish") {
        spanish.classList.add("enabled");
        english.classList.remove("enabled");
    } 
    else {
        english.classList.add("enabled");
        spanish.classList.remove("enabled");
    }
}

const savedLanguage = localStorage.getItem("language") || "english";
setLanguage(savedLanguage);

spanish.addEventListener("click", () => setLanguage("spanish"));
english.addEventListener("click", () => setLanguage("english"));