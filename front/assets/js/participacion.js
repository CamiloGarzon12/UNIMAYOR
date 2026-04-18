let participacionesData = [];
let listaEstudiantes = [];
let listaActividades = [];

async function inicializarVistaParticipacion() {
    // 1. Cargamos todas las listas de la base de datos
    await cargarSelects();
    await obtenerParticipacionesDesdeAPI();
    renderizarTablaParticipacion();

    // ==========================================
    // LÓGICA: CREAR PARTICIPACIÓN (Formulario Izquierdo)
    // ==========================================
    const formCrear = document.getElementById('form-participacion');
    if (formCrear) {
        formCrear.addEventListener('submit', async function(e) {
            e.preventDefault(); 
            const datos = {
                id_estudiante: document.getElementById('part-estudiante').value,
                id_actividad: document.getElementById('part-actividad').value,
                estado: document.getElementById('part-tipo').value,
                fecha: document.getElementById('part-fecha').value
            };
            await crearParticipacionEnAPI(datos);
            formCrear.reset(); // Limpiamos el formulario tras crear
        });
    }

    // ==========================================
    // LÓGICA: MODAL EDITAR
    // ==========================================
    const modalEditar = document.getElementById('modal-editar-participacion');
    const formEditar = document.getElementById('form-editar-participacion');
    
    const cerrarModal = () => modalEditar.classList.remove('show-modal');
    
    document.getElementById('btn-cerrar-x-part').addEventListener('click', cerrarModal);
    document.getElementById('btn-cancelar-edit-part').addEventListener('click', cerrarModal);

    formEditar.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('edit-part-id').value;
        const datos = {
            id_estudiante: document.getElementById('edit-part-estudiante').value,
            id_actividad: document.getElementById('edit-part-actividad').value,
            estado: document.getElementById('edit-part-tipo').value,
            fecha: document.getElementById('edit-part-fecha').value
        };
        await actualizarParticipacionEnAPI(id, datos);
        cerrarModal();
    });
}

// ==========================================
// COMUNICACIÓN CON LA API
// ==========================================

async function cargarSelects() {
    try {
        // Cargar Estudiantes
        const resEst = await fetch('http://localhost:3000/api/estudiantes');
        listaEstudiantes = await resEst.json();
        let estHTML = '<option value="" disabled selected>Seleccione estudiante</option>';
        listaEstudiantes.forEach(e => estHTML += `<option value="${e.id_estudiante}">${e.nombre}</option>`);
        document.getElementById('part-estudiante').innerHTML = estHTML;
        document.getElementById('edit-part-estudiante').innerHTML = estHTML;

        // Cargar Actividades
        const resAct = await fetch('http://localhost:3000/api/actividades');
        listaActividades = await resAct.json();
        let actHTML = '<option value="" disabled selected>Seleccione actividad</option>';
        listaActividades.forEach(a => actHTML += `<option value="${a.id_actividad}">${a.nombre}</option>`);
        document.getElementById('part-actividad').innerHTML = actHTML;
        document.getElementById('edit-part-actividad').innerHTML = actHTML;
    } catch (error) { console.error("Error cargando selects:", error); }
}

async function obtenerParticipacionesDesdeAPI() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/participacion');
        participacionesData = await respuesta.json(); 
    } catch (error) { console.error("Error:", error); }
}

async function crearParticipacionEnAPI(datos) {
    try {
        const respuesta = await fetch('http://localhost:3000/api/participacion', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        if (respuesta.ok) {
            await obtenerParticipacionesDesdeAPI(); 
            renderizarTablaParticipacion();       
        }
    } catch (error) { console.error("Error creando:", error); }
}

async function actualizarParticipacionEnAPI(id, datos) {
    try {
        const respuesta = await fetch(`http://localhost:3000/api/participacion/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });
        if (respuesta.ok) {
            await obtenerParticipacionesDesdeAPI(); 
            renderizarTablaParticipacion();       
        }
    } catch (error) { console.error("Error actualizando:", error); }
}

window.eliminarParticipacion = async function(id) {
    if (confirm('¿Desea eliminar este registro?')) {
        try {
            const respuesta = await fetch(`http://localhost:3000/api/participacion/${id}`, { method: 'DELETE' });
            if (respuesta.ok) {
                participacionesData = participacionesData.filter(p => p.id_participacion != id);
                renderizarTablaParticipacion();
            }
        } catch (error) { console.error("Error eliminando:", error); }
    }
}

window.editarParticipacion = function(id) {
    const part = participacionesData.find(p => p.id_participacion == id);
    if (part) {
        document.getElementById('edit-part-id').value = part.id_participacion;
        document.getElementById('edit-part-estudiante').value = part.id_estudiante;
        document.getElementById('edit-part-actividad').value = part.id_actividad;
        document.getElementById('edit-part-tipo').value = part.tipo;
        document.getElementById('edit-part-fecha').value = part.fecha ? part.fecha.split('T')[0] : '';
        
        document.getElementById('modal-editar-participacion').classList.add('show-modal');
    }
}

// ==========================================
// RENDERIZADO VISUAL
// ==========================================
function renderizarTablaParticipacion() {
    const tbody = document.getElementById('tabla-participacion-body');
    if (!tbody) return;
    tbody.innerHTML = ''; 

    participacionesData.forEach(part => {
        let claseBadge = 'badge-participante';
        if (part.tipo === 'Organizador') claseBadge = 'badge-organizador';
        if (part.tipo === 'Ponente') claseBadge = 'badge-ponente';

        const fechaCorta = part.fecha ? part.fecha.split('T')[0] : 'Sin fecha';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="estudiante-info">
                    <span class="estudiante-nombre">${part.nombre_estudiante}</span>
                </div>
            </td>
            <td class="text-muted-cell">${part.nombre_actividad}</td>
            <td><span class="badge-tipo ${claseBadge}">${part.tipo}</span></td>
            <td class="text-muted-cell">${fechaCorta}</td>
            <td class="cell-acciones">
                <button class="btn-icon icon-edit" onclick="editarParticipacion(${part.id_participacion})"><i class="fa-regular fa-pen-to-square"></i></button>
                <button class="btn-icon icon-delete" onclick="eliminarParticipacion(${part.id_participacion})"><i class="fa-regular fa-trash-can"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}