document.addEventListener('DOMContentLoaded', () => {  
    
    // --- 1. Lógica del Menú de Perfil ---
    const userProfileBtn = document.querySelector('.user-profile');
    const profileDropdown = document.getElementById('profile-dropdown');

    if (userProfileBtn && profileDropdown) {
        userProfileBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Evita que el clic cierre el menú inmediatamente
            profileDropdown.classList.toggle('show');
        });

        // Si el usuario hace clic en cualquier otro lado de la pantalla, el menú se cierra
        document.addEventListener('click', (e) => {
            if (!profileDropdown.contains(e.target) && !userProfileBtn.contains(e.target)) {
                profileDropdown.classList.remove('show');
            }
        });
    }

    // --- 2. Lógica para colapsar/expandir el menú lateral (Responsive) ---
    const menuToggleBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');

    if(menuToggleBtn && sidebar) {
        menuToggleBtn.addEventListener('click', () => {
            // Si estamos en computadora, hace el efecto colapsado (iconos)
            sidebar.classList.toggle('collapsed');
            
            // Si estamos en celular, hace el efecto de entrar/salir de la pantalla
            sidebar.classList.toggle('active-mobile');
        });
    }

    // --- 3. Lógica para navegar entre vistas ---
    const navItems = document.querySelectorAll('.nav-item');
    const contentArea = document.getElementById('app-content');

    navItems.forEach(item => {
        item.addEventListener('click', async (e) => {
            e.preventDefault(); // Evita que recargue la página
            
            // Cambiar la clase "active" (resaltado del menú)
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            const targetView = item.getAttribute('data-target');

            // --- LÓGICA DE CARGA DINÁMICA ---
            if (targetView === 'areas') {
                try {
                    const response = await fetch('views/areas.html');
                    if (!response.ok) {
                        throw new Error("No se pudo cargar el archivo HTML");
                    }
                    const html = await response.text();
                    contentArea.innerHTML = html;
                    
                    if (typeof inicializarVistaAreas === 'function') {
                        inicializarVistaAreas();
                    }
                } catch (error) {
                    console.error("Error cargando la vista:", error);
                    contentArea.innerHTML = `
                        <div style="padding: 20px; color: red;">
                            <h3>Error al cargar la vista</h3>
                            <p>Asegúrate de estar usando un servidor local (como Live Server en VS Code) y no abriendo el archivo index.html directamente con doble clic.</p>
                        </div>`;
                }
            } 
            else if (targetView === 'actividades') {
                try {
                    const response = await fetch('views/actividades.html');
                    if (!response.ok) throw new Error("Error");
                    contentArea.innerHTML = await response.text();
                    
                    if (typeof inicializarVistaActividades === 'function') {
                        inicializarVistaActividades();
                    }
                } catch (error) {
                    console.error("Error cargando la vista de actividades:", error);
                }
            }  
            else if (targetView === 'participacion') {
                try {
                    const response = await fetch('views/participacion.html');
                    if (!response.ok) throw new Error("Error");
                    contentArea.innerHTML = await response.text();
                    
                    if (typeof inicializarVistaParticipacion === 'function') {
                        inicializarVistaParticipacion();
                    }
                } catch (error) {
                    console.error("Error cargando participacion:", error);
                }
            }
            else if (targetView === 'puntos') {
                try {
                    const response = await fetch('views/puntos.html');
                    if (!response.ok) throw new Error("Error");
                    contentArea.innerHTML = await response.text();
                    
                    if (typeof inicializarVistaPuntos === 'function') {
                        inicializarVistaPuntos();
                    }
                } catch (error) {
                    console.error("Error cargando gestión de puntos:", error);
                }
            } 
            else if (targetView === 'catalogo') {
                try {
                    const response = await fetch('views/catalogo.html');
                    contentArea.innerHTML = await response.text();
                    if (typeof inicializarVistaCatalogo === 'function') inicializarVistaCatalogo();
                } catch (error) { console.error(error); }
            }
            else if (targetView === 'redencion') {
                try {
                    const response = await fetch('views/redencion.html');
                    contentArea.innerHTML = await response.text();
                    if (typeof inicializarVistaRedencion === 'function') inicializarVistaRedencion();
                } catch (error) { console.error(error); }
            }
            else if (targetView === 'reportes') {
                try {
                    const response = await fetch('views/reportes.html');
                    contentArea.innerHTML = await response.text();
                    if (typeof inicializarVistaReportes === 'function') inicializarVistaReportes();
                } catch (error) { console.error(error); }
            }
            else if (targetView === 'configuracion') {
                try {
                    const response = await fetch('views/configuracion.html');
                    contentArea.innerHTML = await response.text();
                    if (typeof inicializarVistaConfiguracion === 'function') inicializarVistaConfiguracion();
                } catch (error) { console.error(error); }
            }
            else if (targetView === 'dashboard') {
                try {
                    const response = await fetch('views/dashboard.html');
                    contentArea.innerHTML = await response.text();
                    if (typeof inicializarVistaDashboard === 'function') inicializarVistaDashboard();
                } catch (error) { console.error(error); }
            }
            else {
                //vistas no creadas aún
                contentArea.innerHTML = `
                    <div class="view-header">
                        <h2>${item.innerText.trim()}</h2>
                        <p>Gestione la información correspondiente a esta sección.</p>
                    </div>
                    <div class="card">
                        <p>Contenido de la vista <strong>${targetView}</strong> en construcción.</p>
                    </div>
                `;
            }
            
            // Si estamos en un celular, cerramos el menú automáticamente después de hacer clic en una opción
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active-mobile');
            }
        });
    });
    const botonDashboard = document.querySelector('.nav-item[data-target="dashboard"]');
    if (botonDashboard) {
        botonDashboard.click(); // Simula el clic automáticamente
    }
});