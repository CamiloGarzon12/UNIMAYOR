let actividadesData = [];
let areasDisponibles = []; // Para llenar el select de áreas

async function inicializarVistaActividades() {
    await cargarAreasParaSelect(); // Llenamos los <select> primero
    await obtenerActividadesDesdeAPI(); 
    renderizarTablaActividades();
    
    // ==========================================
    // MODAL: CREAR
    // ==========================================
    const modalCrear = document.getElementById('modal-nueva-actividad');
    const formCrear = document.getElementById('form-actividad');

    document.getElementById('btn-nueva-actividad').addEventListener('click', () => modalCrear.classList.add('show-modal'));
    
    const cerrarModalCrear = () => {
        modalCrear.classList.remove('show-modal');
        formCrear.reset();
    };
    
    document.getElementById('btn-cerrar-x-act').addEventListener('click', cerrarModalCrear);
    document.getElementById('btn-cancelar-act').addEventListener('click', cerrarModalCrear);

    formCrear.addEventListener('submit', async (e) => {
        e.preventDefault(); 
        const datos = {
            nombre: document.getElementById('act-nombre').value,
            fecha: document.getElementById('act-fecha').value,
            id_area: document.getElementById('act-area').value,
            puntos: document.getElementById('act-puntos').value,
            localizacion: document.getElementById('act-ubicacion').value,
            descripcion: document.getElementById('act-desc').value
        };
        await crearActividadEnAPI(datos);
        cerrarModalCrear();
    });

    // ==========================================
    // MODAL: EDITAR
    // ==========================================
    const modalEditar = document.getElementById('modal-editar-actividad');
    const formEditar = document.getElementById('form-editar-actividad');

    const cerrarModalEditar = () => {
        modalEditar.classList.remove('show-modal');
        formEditar.reset();
    };

    document.getElementById('btn-cerrar-x-edit-act').addEventListener('click', cerrarModalEditar);
    document.getElementById('btn-cancelar-edit-act').addEventListener('click', cerrarModalEditar);

    formEditar.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('edit-act-id').value;
        const datos = {
            nombre: document.getElementById('edit-act-nombre').value,
            fecha: document.getElementById('edit-act-fecha').value,
            id_area: document.getElementById('edit-act-area').value,
            puntos: document.getElementById('edit-act-puntos').value,
            localizacion: document.getElementById('edit-act-ubicacion').value,
            descripcion: document.getElementById('edit-act-desc').value
        };
        await actualizarActividadEnAPI(id, datos);
        cerrarModalEditar();
    });
}

// ==========================================
// COMUNICACIÓN CON LA API
// ==========================================

// Función para llenar los Selects de los modales con las Áreas reales
async function cargarAreasParaSelect() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/areas');
        areasDisponibles = await respuesta.json();
        
        let opcionesHTML = '<option value="" disabled selected>Seleccione un área</option>';
        areasDisponibles.forEach(area => {
            opcionesHTML += `<option value="${area.id_area}">${area.nombre}</option>`;
        });

        // Llenamos ambos selects (el de crear y el de editar)
        document.getElementById('act-area').innerHTML = opcionesHTML;
        document.getElementById('edit-act-area').innerHTML = opcionesHTML;
    } catch (error) { console.error("Error cargando áreas:", error); }
}

async function obtenerActividadesDesdeAPI() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/actividades');
        actividadesData = await respuesta.json(); 
    } catch (error) { console.error("Error cargando actividades:", error); }
}

async function crearActividadEnAPI(datos) {
    try {
        const respuesta = await fetch('http://localhost:3000/api/actividades', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        if (respuesta.ok) {
            await obtenerActividadesDesdeAPI(); 
            renderizarTablaActividades();       
        }
    } catch (error) { console.error("Error creando actividad:", error); }
}

async function actualizarActividadEnAPI(id, datos) {
    try {
        const respuesta = await fetch(`http://localhost:3000/api/actividades/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        if (respuesta.ok) {
            await obtenerActividadesDesdeAPI(); 
            renderizarTablaActividades();       
        }
    } catch (error) { console.error("Error actualizando actividad:", error); }
}

window.eliminarActividad = async function(id) {
    if (confirm('¿Está seguro de que desea eliminar esta actividad?')) {
        try {
            const respuesta = await fetch(`http://localhost:3000/api/actividades/${id}`, { method: 'DELETE' });
            if (respuesta.ok) {
                actividadesData = actividadesData.filter(a => a.id_actividad != id);
                renderizarTablaActividades();
            } else { alert("Error al eliminar la actividad."); }
        } catch (error) { console.error("Error eliminando:", error); }
    }
}

window.editarActividad = function(id) {
    const act = actividadesData.find(a => a.id_actividad == id);
    if (act) {
        document.getElementById('edit-act-id').value = act.id_actividad;
        document.getElementById('edit-act-nombre').value = act.nombre;
        // La fecha de MySQL viene con hora (ej: 2026-03-25T00:00:00.000Z), la cortamos para el input type="date"
        document.getElementById('edit-act-fecha').value = act.fecha ? act.fecha.split('T')[0] : '';
        document.getElementById('edit-act-area').value = act.id_area;
        document.getElementById('edit-act-puntos').value = act.puntos;
        document.getElementById('edit-act-ubicacion').value = act.localizacion;
        document.getElementById('edit-act-desc').value = act.descripcion;
        
        document.getElementById('modal-editar-actividad').classList.add('show-modal');
    }
}

// ==========================================
// RENDERIZADO VISUAL
// ==========================================
function renderizarTablaActividades() {
    const tbody = document.getElementById('tabla-actividades-body');
    if (!tbody) return;
    tbody.innerHTML = ''; 

    actividadesData.forEach(act => {
        const tr = document.createElement('tr');
        // Formatear la fecha para que se vea bonita en la tabla
        const fechaCorta = act.fecha ? act.fecha.split('T')[0] : 'Sin fecha';
        
        tr.innerHTML = `
            <td>
                <div class="actividad-info">
                    <span class="actividad-titulo">${act.nombre}</span>
                    <span class="actividad-desc">${act.descripcion || 'Sin descripción'}</span>
                </div>
            </td>
            <td class="text-muted-cell">${fechaCorta}</td>
            <td class="text-muted-cell">${act.nombre_area || 'Sin área'}</td>
            <td class="text-muted-cell">${act.localizacion || 'Sin ubicación'}</td>
            <td class="puntos-valor">${act.puntos || 0}</td>
            <td class="cell-acciones">
                <button class="btn-icon icon-edit" onclick="editarActividad(${act.id_actividad})" title="Editar">
                    <i class="fa-regular fa-pen-to-square"></i>
                </button>
                <button class="btn-icon icon-delete" onclick="eliminarActividad(${act.id_actividad})" title="Eliminar">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}