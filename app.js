// Inicializar cliente Supabase
let supabase;

try {
    // Verificamos si las variables fueron configuradas y la librería cargada
    if (typeof window.supabase === 'undefined') {
        throw new Error("La librería de Supabase no se cargó correctamente.");
    }
    if (SUPABASE_URL === 'TU_SUPABASE_URL' || SUPABASE_ANON_KEY === 'TU_SUPABASE_ANON_KEY') {
        console.warn("ADVERTENCIA: Por favor configura SUPABASE_URL y SUPABASE_ANON_KEY en config.js");
    } else {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
} catch (error) {
    console.error("Error al inicializar Supabase:", error);
}

// Elementos del DOM
const DOM = {
    // Secciones
    registrationSection: document.getElementById('registration-section'),
    dashboardSection: document.getElementById('dashboard-section'),
    listSection: document.getElementById('list-section'),
    
    // Formulario
    form: document.getElementById('registration-form'),
    btnSubmit: document.getElementById('submit-btn'),
    btnText: document.querySelector('.btn-text'),
    loader: document.querySelector('.loader'),
    messageContainer: document.getElementById('form-message'),
    
    // Inputs
    inputNombres: document.getElementById('nombres_apellidos'),
    inputCarrera: document.getElementById('carrera'),
    inputSeccion: document.getElementById('seccion'),
    
    // Dashboard Detalles
    detailNombre: document.getElementById('detail-nombre'),
    detailCarrera: document.getElementById('detail-carrera'),
    detailSeccion: document.getElementById('detail-seccion'),
    detailFecha: document.getElementById('detail-fecha'),
    
    // Botones de navegación
    btnNewRegister: document.getElementById('btn-new-register'),
    btnViewAll: document.getElementById('btn-view-all'),
    btnBackToForm: document.getElementById('btn-back-to-form'),
    
    // Tabla
    recordsBody: document.getElementById('records-body'),
    tableLoader: document.getElementById('table-loader'),
    tableEmpty: document.getElementById('table-empty'),
    recordsTable: document.getElementById('records-table')
};

// Utilidades
const showMessage = (text, isError = false) => {
    DOM.messageContainer.textContent = text;
    DOM.messageContainer.className = `message ${isError ? 'error' : 'success'}`;
    DOM.messageContainer.classList.remove('hidden');
    
    // Ocultar el mensaje después de 5 segundos si es éxito
    if (!isError) {
        setTimeout(() => {
            DOM.messageContainer.classList.add('hidden');
        }, 5000);
    }
};

const hideMessage = () => {
    DOM.messageContainer.classList.add('hidden');
};

const setLoadingState = (isLoading) => {
    DOM.btnSubmit.disabled = isLoading;
    if (isLoading) {
        DOM.loader.classList.remove('hidden');
        DOM.btnText.textContent = 'Registrando...';
    } else {
        DOM.loader.classList.add('hidden');
        DOM.btnText.textContent = 'Registrar Estudiante';
    }
};

const switchView = (viewToShow) => {
    // Ocultar todas
    DOM.registrationSection.classList.add('hidden');
    DOM.dashboardSection.classList.add('hidden');
    DOM.listSection.classList.add('hidden');
    
    // Mostrar la solicitada
    viewToShow.classList.remove('hidden');
};

const formatDate = (dateString) => {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
};

// Evento Principal: Envío de formulario
DOM.form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideMessage();
    
    // Validar conexión a Supabase
    if (!supabase) {
        showMessage('Error de conexión. Asegúrate de haber configurado config.js con tus credenciales de Supabase.', true);
        return;
    }

    // Obtener valores
    const nombres_apellidos = DOM.inputNombres.value.trim();
    const carrera = DOM.inputCarrera.value;
    const seccion = DOM.inputSeccion.value;

    // Validación
    if (!nombres_apellidos || !carrera || !seccion) {
        showMessage('Por favor completa todos los campos requeridos.', true);
        return;
    }

    setLoadingState(true);

    try {
        // Insertar en Supabase
        const { data, error } = await supabase
            .from('registro_caces')
            .insert([
                { 
                    nombres_apellidos, 
                    carrera, 
                    seccion 
                }
            ])
            .select();

        if (error) throw error;

        // Éxito: Mostrar dashboard con los detalles
        if (data && data.length > 0) {
            const registeredUser = data[0];
            
            // Llenar detalles
            DOM.detailNombre.textContent = registeredUser.nombres_apellidos;
            DOM.detailCarrera.textContent = registeredUser.carrera;
            DOM.detailSeccion.textContent = registeredUser.seccion;
            DOM.detailFecha.textContent = formatDate(registeredUser.created_at);
            
            // Cambiar vista
            switchView(DOM.dashboardSection);
            
            // Limpiar formulario
            DOM.form.reset();
        }

    } catch (error) {
        console.error('Error al registrar:', error);
        showMessage(`Error al guardar el registro: ${error.message}`, true);
    } finally {
        setLoadingState(false);
    }
});

// Cargar y mostrar lista de registros
const loadRecords = async () => {
    switchView(DOM.listSection);
    
    DOM.recordsTable.classList.add('hidden');
    DOM.tableEmpty.classList.add('hidden');
    DOM.tableLoader.classList.remove('hidden');
    
    if (!supabase) {
        DOM.tableLoader.classList.add('hidden');
        DOM.tableEmpty.textContent = 'Error: Supabase no está configurado.';
        DOM.tableEmpty.classList.remove('hidden');
        return;
    }
    
    try {
        const { data, error } = await supabase
            .from('registro_caces')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(50); // Mostrar los últimos 50

        if (error) throw error;

        DOM.recordsBody.innerHTML = ''; // Limpiar tabla
        
        if (data.length === 0) {
            DOM.tableLoader.classList.add('hidden');
            DOM.tableEmpty.textContent = 'No hay registros disponibles.';
            DOM.tableEmpty.classList.remove('hidden');
        } else {
            // Llenar tabla
            data.forEach(record => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${record.nombres_apellidos}</strong></td>
                    <td>${record.carrera}</td>
                    <td>${record.seccion}</td>
                    <td>${formatDate(record.created_at)}</td>
                `;
                DOM.recordsBody.appendChild(tr);
            });
            
            DOM.tableLoader.classList.add('hidden');
            DOM.recordsTable.classList.remove('hidden');
        }
    } catch (error) {
        console.error('Error al cargar registros:', error);
        DOM.tableLoader.classList.add('hidden');
        DOM.tableEmpty.textContent = `Error al cargar datos: ${error.message}`;
        DOM.tableEmpty.classList.remove('hidden');
    }
};

// Eventos de Navegación
DOM.btnNewRegister.addEventListener('click', () => {
    switchView(DOM.registrationSection);
});

DOM.btnBackToForm.addEventListener('click', () => {
    switchView(DOM.registrationSection);
});

DOM.btnViewAll.addEventListener('click', () => {
    loadRecords();
});
