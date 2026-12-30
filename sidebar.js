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
                    <li><a href="${siteRoot.href}installation/index.html#requirements">1. Prérequis</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#linux">2. Linux</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#windows">3. Windows</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#macos">4. macOS</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#verification">5. Vérification</a></li>
                    <li><a href="${siteRoot.href}installation/index.html#Installation">6. Récupération du projet</a></li>
                </ul>
            </li>

            <li class="nav-group">
                <a href="${siteRoot.href}essentials/index.html">Premier Programme</a>
                <ul class="subnav">
                    <li><a href="${siteRoot.href}essentials/index.html#program">1. Nom et icône</a></li>
                    <li><a href="${siteRoot.href}essentials/index.html#menu">2. Menu minimal</a></li>
                </ul>
            </li>

            <li class="nav-group">
              <a href="${siteRoot.href}menu/index.html">Création du menu</a>
              <ul class="subnav">
                <li><a href="${siteRoot.href}menu/index.html#music">1. Ajout de Musique</a></li>
                <li><a href="${siteRoot.href}menu/index.html#background">2. Images de fond</a></li>
                <li><a href="${siteRoot.href}menu/index.html#fonts">3. Polices d'écriture</a></li>
                <li><a href="${siteRoot.href}menu/index.html#visualfonts">4. Visuels de police</a></li>
                <li><a href="${siteRoot.href}menu/index.html#buttons">5. Création de Boutons</a></li>
              </ul>
            </li>

            <li class="nav-group">
              <a href="${siteRoot.href}game/index.html">Création du jeu</a>
              <ul class="subnav">
                <li><a href="${siteRoot.href}game/index.html#walls">1. Création de Murs</a></li>
                <li><a href="${siteRoot.href}game/index.html#enemy">2. Création d'ennemi</a></li>
                <li><a href="${siteRoot.href}game/index.html#weapon">3. Création d'arme</a></li>
                <li><a href="${siteRoot.href}game/index.html#level">4. Création de Niveau</a></li>
                <li><a href="${siteRoot.href}game/index.html#interface">5. Création d'objets d'interface</a></li>
              </ul>
            </li>
            <li class="nav-group">
                <a href="${siteRoot.href}api/index.html">API</a>
                <ul class="subnav">
                    <li><a href="${siteRoot.href}api/index.html#classes">Classes</a></li>
                    <li><a href="${siteRoot.href}api/index.html#functions">Fonctions</a></li>
                </ul>
            </li>
            <li>
                <a href="mailto:poulerengine@gmail.com?subject=Demande%20concernant%20poulerengine">Contact</a>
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
