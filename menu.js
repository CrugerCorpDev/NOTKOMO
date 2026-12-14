document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;
    const isActive = (pageName) => {
        if (pageName === 'index.html' && (path.endsWith('/') || path.endsWith('index.html'))) {
            return 'style="color: #3E8BFF; font-weight: bold;"';
        }
        return path.includes(pageName) ? 'style="color: #3E8BFF; font-weight: bold;"' : '';
    };

    const menuHTML = `
        <header>
            <nav class="nav-links">
                <a href="index.html" ${isActive('index.html')}>Inicio</a>
                <a href="noticias.html" ${isActive('noticias.html')}>Noticias</a>
                <a href="lanzamientos.html" ${isActive('lanzamientos.html')}>Lanzamientos</a>
                <a href="angel-cruger.html" ${isActive('angel-cruger.html')}>Angel Cruger</a>
            </nav>
            <button class="menu-btn" onclick="toggleMenu()">☰</button>
        </header>

        <div class="sidebar-overlay" onclick="toggleMenu()"></div>
        <div class="sidebar">
            <button class="close-btn" onclick="toggleMenu()">×</button>
            <div class="sidebar-title">NOTKOMO NETWORKS</div>
            
            <a href="index.html" ${isActive('index.html')}>► NOTKOMO (Home)</a>
            <a href="contacto.html" ${isActive('contacto.html')}>► CONTACTO</a>
            <a href="angel-curiosidades.html" ${isActive('angel-curiosidades.html')}>► Angel Curiosidades</a>
            <a href="onestudios.html" ${isActive('onestudios.html')}>► ONESTUDIOS</a>
            <a href="angel-cruger.html" ${isActive('angel-cruger.html')}>► Angel Cruger</a>
            <a href="gdm.html" ${isActive('gdm.html')}>► God, Devil and Me</a>
            <a href="GDM_Musica.html" ${isActive('GDM_Musica.html')}>► GDM Música</a>
            <a href="ryker.html" ${isActive('ryker.html')}>► Ryker: Entre dos mundos</a>
            <a href="mi-mundo-en-caricatura.html" ${isActive('mi-mundo-en-caricatura.html')}>► Mi Mundo en Caricatura</a>
            <a href="red-rainbow.html" ${isActive('red-rainbow.html')}>► Red Rainbow</a>
            <a href="fundacion-dws.html" ${isActive('fundacion-dws.html')}>► Fundación DWS</a>
            <a href="movail.html" ${isActive('movail.html')}>► MOVAIL</a>
            
            <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 15px 0;">
            <a href="noticias.html" ${isActive('noticias.html')}>Noticias y Comunicados</a>
            <a href="lanzamientos.html" ${isActive('lanzamientos.html')}>Cronograma de Lanzamientos</a>
            <a href="bitacora.html" ${isActive('bitacora.html')}>Bitácora General</a>
            <a href="privacidad.html" style="font-size: 0.7rem; opacity: 0.6;" ${isActive('privacidad.html')}>Aviso de Privacidad</a>
        </div>
    `;
    document.body.insertAdjacentHTML("afterbegin", menuHTML);
});

window.toggleMenu = function() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    if(sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
};
