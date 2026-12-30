async function chargerCode(element) {
    try {
        const response = await fetch(element.dataset.src);
        if (!response.ok) throw new Error(response.status);
        element.textContent = await response.text();
    } catch (erreur) {
        element.textContent = "Impossible de charger l'exemple.";
        console.error(erreur);
    }
}

document.querySelectorAll("code[data-src]").forEach(chargerCode);
