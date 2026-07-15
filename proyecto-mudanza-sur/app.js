// Datos iniciales del proyecto
const initialData = {
    phases: [
        {
            id: 1,
            title: "Propiedad Vendida",
            icon: "💰",
            tasks: [
                { id: 1, text: "Contactar corredor de propiedades", completed: false, date: "", reminder: null },
                { id: 2, text: "Preparar documentación legal", completed: false, date: "", reminder: null },
                { id: 3, text: "Fijar precio de venta", completed: false, date: "", reminder: null },
                { id: 4, text: "Publicar propiedad", completed: false, date: "", reminder: null },
                { id: 5, text: "Realizar visitas con interesados", completed: false, date: "", reminder: null },
                { id: 6, text: "Negociar y aceptar oferta", completed: false, date: "", reminder: null },
                { id: 7, text: "Firmar escritura de compraventa", completed: false, date: "", reminder: null }
            ]
        },
        {
            id: 2,
            title: "Mudanza a Valdivia",
            icon: "🚚",
            tasks: [
                { id: 1, text: "Cotizar empresas de mudanza", completed: false, date: "", reminder: null },
                { id: 2, text: "Seleccionar qué llevar y qué vender/donar", completed: false, date: "", reminder: null },
                { id: 3, text: "Comprar materiales de embalaje", completed: false, date: "", reminder: null },
                { id: 4, text: "Empacar objetos personales", completed: false, date: "", reminder: null },
                { id: 5, text: "Contratar servicio de mudanza", completed: false, date: "", reminder: null },
                { id: 6, text: "Coordinar fecha de traslado", completed: false, date: "", reminder: null },
                { id: 7, text: "Notificar cambio de domicilio", completed: false, date: "", reminder: null }
            ]
        },
        {
            id: 3,
            title: "Arriendo Temporal",
            icon: "🏠",
            tasks: [
                { id: 1, text: "Investigar zonas para arrendar en Valdivia", completed: false, date: "", reminder: null },
                { id: 2, text: "Buscar propiedades en portales inmobiliarios", completed: false, date: "", reminder: null },
                { id: 3, text: "Contactar arrendadores", completed: false, date: "", reminder: null },
                { id: 4, text: "Visitar propiedades disponibles", completed: false, date: "", reminder: null },
                { id: 5, text: "Revisar contrato de arriendo", completed: false, date: "", reminder: null },
                { id: 6, text: "Firmar contrato y pagar garantía", completed: false, date: "", reminder: null }
            ]
        },
        {
            id: 4,
            title: "Compra de Parcela (1/2 Hectárea)",
            icon: "🌲",
            tasks: [
                { id: 1, text: "Definir presupuesto máximo", completed: false, date: "", reminder: null },
                { id: 2, text: "Investigar zonas rurales cerca de Valdivia", completed: false, date: "", reminder: null },
                { id: 3, text: "Contactar corredores de propiedades rurales", completed: false, date: "", reminder: null },
                { id: 4, text: "Visitar parcelas disponibles", completed: false, date: "", reminder: null },
                { id: 5, text: "Verificar factibilidad de construcción", completed: false, date: "", reminder: null },
                { id: 6, text: "Revisar títulos y gravámenes", completed: false, date: "", reminder: null },
                { id: 7, text: "Negociar precio y condiciones", completed: false, date: "", reminder: null },
                { id: 8, text: "Firmar compraventa de parcela", completed: false, date: "", reminder: null }
            ]
        },
        {
            id: 5,
            title: "Construcción Cabaña SIP",
            icon: "🏡",
            tasks: [
                { id: 1, text: "Investigar sobre paneles SIP", completed: false, date: "", reminder: null },
                { id: 2, text: "Contactar proveedores de paneles SIP", completed: false, date: "", reminder: null },
                { id: 3, text: "Cotizar diseño y construcción", completed: false, date: "", reminder: null },
                { id: 4, text: "Seleccionar arquitecto o constructor", completed: false, date: "", reminder: null },
                { id: 5, text: "Diseñar plano de cabaña", completed: false, date: "", reminder: null },
                { id: 6, text: "Tramitar permisos municipales", completed: false, date: "", reminder: null },
                { id: 7, text: "Preparar terreno y fundaciones", completed: false, date: "", reminder: null },
                { id: 8, text: "Instalar estructura SIP", completed: false, date: "", reminder: null },
                { id: 9, text: "Instalaciones eléctricas y sanitarias", completed: false, date: "", reminder: null },
                { id: 10, text: "Terminaciones interiores", completed: false, date: "", reminder: null },
                { id: 11, text: "Recepción final de obra", completed: false, date: "", reminder: null }
            ]
        }
    ]
};

// Estado de la aplicación
let appData = loadData();

// Cargar datos desde localStorage
function loadData() {
    const saved = localStorage.getItem('mudanzaValdiviaData');
    if (saved) {
        return JSON.parse(saved);
    }
    return initialData;
}

// Guardar datos en localStorage
function saveData() {
    localStorage.setItem('mudanzaValdiviaData', JSON.stringify(appData));
}

// Renderizar todas las fases
function renderPhases() {
    const container = document.getElementById('phases-container');
    container.innerHTML = '';

    appData.phases.forEach((phase, phaseIndex) => {
        const completedTasks = phase.tasks.filter(t => t.completed).length;
        const totalTasks = phase.tasks.length;
        const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

        const phaseCard = document.createElement('div');
        phaseCard.className = 'phase-card';
        phaseCard.innerHTML = `
            <div class="phase-header">
                <div class="phase-title">${phase.icon} ${phase.title}</div>
                <div class="phase-number">${phase.id}</div>
            </div>
            
            <ul class="task-list" id="phase-${phaseIndex}-tasks">
                ${phase.tasks.map((task, taskIndex) => `
                    <li class="task-item">
                        <input type="checkbox" 
                               class="task-checkbox" 
                               ${task.completed ? 'checked' : ''}
                               onchange="toggleTask(${phaseIndex}, ${taskIndex})">
                        <div class="task-content">
                            <div class="task-text ${task.completed ? 'completed' : ''}">${task.text}</div>
                            <div class="task-date ${task.date ? '' : 'completed'}">
                                ${task.date ? '📅 ' + formatDate(task.date) : 'Sin fecha límite'}
                                ${task.reminder ? ' 🔔' : ''}
                            </div>
                        </div>
                    </li>
                `).join('')}
            </ul>
            
            <div class="add-task-form">
                <input type="text" 
                       class="add-task-input" 
                       placeholder="Nueva tarea..."
                       id="phase-${phaseIndex}-new-task"
                       onkeypress="if(event.key === 'Enter') addTask(${phaseIndex})">
                <button class="add-task-btn" onclick="addTask(${phaseIndex})">+</button>
            </div>
            
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            <div class="stats">
                <span>${completedTasks}/${totalTasks} completadas</span>
                <span>${Math.round(progress)}%</span>
            </div>
        `;

        container.appendChild(phaseCard);
    });
}

// Formatear fecha
function formatDate(dateString) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Alternar estado de tarea
function toggleTask(phaseIndex, taskIndex) {
    appData.phases[phaseIndex].tasks[taskIndex].completed = !appData.phases[phaseIndex].tasks[taskIndex].completed;
    
    // Si se completa, mostrar notificación
    if (appData.phases[phaseIndex].tasks[taskIndex].completed) {
        showNotification('¡Tarea completada!', appData.phases[phaseIndex].tasks[taskIndex].text);
    }
    
    saveData();
    renderPhases();
}

// Agregar nueva tarea
function addTask(phaseIndex) {
    const input = document.getElementById(`phase-${phaseIndex}-new-task`);
    const text = input.value.trim();
    
    if (text) {
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false,
            date: '',
            reminder: null
        };
        
        appData.phases[phaseIndex].tasks.push(newTask);
        saveData();
        renderPhases();
        input.value = '';
    }
}

// Solicitar permiso para notificaciones
function requestNotificationPermission() {
    if (!('Notification' in window)) {
        alert('Tu navegador no soporta notificaciones');
        return;
    }

    Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
            showNotification('¡Recordatorios activados!', 'Te notificaremos sobre tus tareas pendientes');
            
            // Programar recordatorios para tareas pendientes
            scheduleReminders();
        }
    });
}

// Mostrar notificación
function showNotification(title, body) {
    if (Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🏡</text></svg>'
        });
    }
}

// Programar recordatorios
function scheduleReminders() {
    // Verificar tareas pendientes cada minuto
    setInterval(() => {
        const now = new Date();
        
        appData.phases.forEach(phase => {
            phase.tasks.forEach(task => {
                if (!task.completed && task.reminder) {
                    const reminderTime = new Date(task.reminder);
                    if (reminderTime <= now) {
                        showNotification(`Recordatorio: ${phase.title}`, task.text);
                        task.reminder = null; // Eliminar recordatorio después de notificar
                        saveData();
                    }
                }
            });
        });
    }, 60000); // Cada minuto
}

// Configurar recordatorio para una tarea
function setReminder(phaseIndex, taskIndex) {
    const dateInput = prompt('Ingresa la fecha y hora del recordatorio (YYYY-MM-DDTHH:MM):');
    if (dateInput) {
        appData.phases[phaseIndex].tasks[taskIndex].reminder = dateInput;
        saveData();
        renderPhases();
        showNotification('Recordatorio configurado', 'Te avisaremos en la fecha indicada');
    }
}

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    renderPhases();
    
    // Registrar Service Worker para PWA
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(() => console.log('Service Worker registrado'))
            .catch(err => console.error('Error registrando SW:', err));
    }
});
