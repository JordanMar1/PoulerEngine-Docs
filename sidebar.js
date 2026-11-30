// Détecte la racine du site à partir du script sidebar.js
const scriptPath = document.currentScript.src;
const siteRoot = new URL(".", scriptPath);

const sidebarHTML = `
    <nav id="sidebar">
        <div class="sidebar-header">
            <h2 class="sidebar-title">POULER ENGINE</h2>
        </div>

        <ul class="sidebar-nav">
            <li>
                <a href="${siteRoot.href}index.html">Accueil</a>
            </li>

            <li class="nav-group">
                <a href="${siteRoot.href}installation/index.html">Installation</a>
                <ul class="subnav">
                    <li><a href="${siteRoot.href}installation/index.html#requirements">Prérequis</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#linux">Linux</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#windows">Windows</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#macos">macOS</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#verification">Vérification</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#Installation">Récupération du projet</a></li>
                </ul>
            </li>

            <li class="nav-group">
                <a href="${siteRoot.href}games/index.html">Création de Jeu</a>
                <ul class="subnav">
                    <li><a href="${siteRoot.href}mods.html#setup">Configuration</a></li>
                    <li><a href="${siteRoot.href}mods.html#game">Création du jeu</a></li>
                </ul>
            </li>

            <li class="nav-group">
                <a href="${siteRoot.href}api.html">API</a>
                <ul class="subnav">
                    <li><a href="${siteRoot.href}api.html#classes">Classes</a></li>
                    <li><a href="${siteRoot.href}api.html#functions">Fonctions</a></li>
                </ul>
            </li>
        </ul>
    </nav>

    <button id="toggleSidebar" title="Afficher / masquer la sidebar">
        ☰
    </button>
`;

const sidebarContainer = document.getElementById("sidebar-container");

if (sidebarContainer) {
    sidebarContainer.innerHTML = sidebarHTML;
}

const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleSidebar");

// Restaurer l'état
if (sidebar && toggleBtn) {
    if (localStorage.getItem("sidebarCollapsed") === "true") {
        sidebar.classList.add("collapsed");
    }

    toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");

        localStorage.setItem(
            "sidebarCollapsed",
            sidebar.classList.contains("collapsed")
        );
    });
}
