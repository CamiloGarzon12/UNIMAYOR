let areasData = [];

async function inicializarVistaAreas() {
    await obtenerAreasDesdeAPI(); 
    renderizarTablaAreas();       
    
    // ==========================================
    // 1. MODAL: NUEVA ÁREA
    // ==========================================
    const modalCrear = document.getElementById('modal-nueva-area');
    const formCrear = document.getElementById('form-area');

    document.getElementById('btn-nueva-area')
        .addEventListener('click', () => modalCrear.classList.add('show-modal'));
    
    const cerrarModalCrear = () => {
        modalCrear.classList.remove('show-modal');
        formCrear.reset();
    };
    
    document.getElementById('btn-cerrar-x')
        .addEventListener('click', cerrarModalCrear);

    document.getElementById('btn-cancelar-area')
        .addEventListener('click', cerrarModalCrear);

    formCrear.addEventListener('submit', async (e) => {
        e.preventDefault(); 
        const nombre = document.getElementById('input-nombre-area').value;
        const desc = document.getElementById('input-desc-area').value;

        await crearAreaEnAPI(nombre, desc);
        cerrarModalCrear();
    });

    // ==========================================
    // 2. MODAL: EDITAR ÁREA
    // ==========================================
    const modalEditar = document.getElementById('modal-editar-area');
    const formEditar = document.getElementById('form-editar-area');

    const cerrarModalEditar = () => {
        modalEditar.classList.remove('show-modal');
        formEditar.reset();
    };

    document.getElementById('btn-cerrar-x-editar')
        .addEventListener('click', cerrarModalEditar);

    document.getElementById('btn-cancelar-editar-area')
        .addEventListener('click', cerrarModalEditar);

    formEditar.addEventListener('submit', async (e) => {
        e.preventDefault();

        const id = document.getElementById('input-edit-id-area').value;
        const nombre = document.getElementById('input-edit-nombre-area').value;
        const desc = document.getElementById('input-edit-desc-area').value;
        
        await actualizarAreaEnAPI(id, nombre, desc);
        cerrarModalEditar();
    });
}

// ==========================================
// API
// ==========================================

async function obtenerAreasDesdeAPI() {
    try {
        const respuesta = await fetch('http://localhost:3000/api/areas');
        areasData = await respuesta.json(); 
    } catch (error) { 
        console.error("Error cargando áreas:", error); 
    }
}

async function crearAreaEnAPI(nombre, descripcion) {
    try {
        const respuesta = await fetch('http://localhost:3000/api/areas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                nombre_area: nombre, 
                descripcion_area: descripcion,
                linea_estrategica: null,
                id_usuario_responsable: 1
            })
        });

        if (respuesta.ok) {
            await obtenerAreasDesdeAPI(); 
            renderizarTablaAreas();       
        }
    } catch (error) { 
        console.error("Error creando área:", error); 
    }
}

async function actualizarAreaEnAPI(id, nombre, descripcion) {
    try {
        const respuesta = await fetch(`http://localhost:3000/api/areas/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                nombre_area: nombre, 
                descripcion_area: descripcion 
            })
        });

        if (!respuesta.ok) {
            const error = await respuesta.text();
            console.error("Error backend:", error);
            alert("Error al actualizar área");
            return;
        }

        await obtenerAreasDesdeAPI();
        renderizarTablaAreas();
        alert("Área actualizada correctamente");

    } catch (error) { 
        console.error("Error actualizando área:", error); 
    }
}

// ==========================================
// BOTONES
// ==========================================

window.editarArea = function(id) {
    const area = areasData.find(a => a.id_area == id);

    if (!area) {
        alert("Área no encontrada");
        return;
    }

    document.getElementById('input-edit-id-area').value = area.id_area;
    document.getElementById('input-edit-nombre-area').value = area.nombre_area;
    document.getElementById('input-edit-desc-area').value = area.descripcion_area;

    document.getElementById('modal-editar-area').classList.add('show-modal');
}

window.eliminarArea = async function(id) {
    if (confirm('¿Está seguro de eliminar esta área?')) {
        try {
            const respuesta = await fetch(`http://localhost:3000/api/areas/${id}`, { 
                method: 'DELETE' 
            });

            if (respuesta.ok) {
                areasData = areasData.filter(a => a.id_area !== id);
                renderizarTablaAreas();
            } else {
                alert("Error al eliminar.");
            }
        } catch (error) { 
            console.error("Error eliminando área:", error); 
        }
    }
}

// ==========================================
// TABLA
// ==========================================

function renderizarTablaAreas() {
    const tbody = document.getElementById('tabla-areas-body');
    if (!tbody) return;

    tbody.innerHTML = ''; 

    areasData.forEach(area => {
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td class="cell-nombre">${area.nombre_area}</td>
            <td class="cell-objetivo">${area.descripcion_area}</td>
            <td><span class="pill-blue"></span></td>
            <td class="cell-acciones">
                <button class="btn-icon icon-edit" onclick="editarArea(${area.id_area})">
                    ✏️
                </button>
                <button class="btn-icon icon-delete" onclick="eliminarArea(${area.id_area})">
                    🗑️
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}