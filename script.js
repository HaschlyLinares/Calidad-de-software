// Elementos del DOM
const typingArea = document.getElementById('typing-area');
const myCar = document.getElementById('myCar');
const opponentCar = document.getElementById('opponentCar');
const speedDisplay = document.getElementById('speed');
const accuracyDisplay = document.getElementById('accuracy');
const timerDisplay = document.getElementById('timer');
const progressDisplay = document.getElementById('progress');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const typedTextElement = document.getElementById('typed-text');
const remainingTextElement = document.getElementById('remaining-text');
const downloadBtn = document.getElementById('download-btn');
const timeInfo = document.getElementById('time-info');
const selectedTimeDisplay = document.getElementById('selected-time');

// Variables del juego
let gameStarted = false;
let startTime;
let timerInterval;
let timeLeft = 30;
let totalTime = 30;
let originalText = "";
let currentTextIndex = 0;
let opponentProgress = 0;
let selectedSpeed = "30";

// Textos para el juego (se elige uno aleatorio)
const gameTexts = [
    "La calidad del software es como construir un castillo de bloques: cada pieza debe encajar perfectamente.",
    "Las normas ISO son como las reglas de un juego: hacen que todo sea más divertido y justo.",
    "Probar software es como revisar tu mochila: asegurarse de que tienes todo lo necesario.",
    "La usabilidad es como un parque de juegos: fácil de navegar y divertido de usar.",
    "La seguridad es como un candado en tu diario: protege lo que es importante.",
    "La eficiencia es como un superhéroe: rápido y capaz de hacer muchas cosas.",
    "La portabilidad es como tu mochila favorita: la puedes llevar a todas partes.",
    "La mantenibilidad es como plastilina: fácil de moldear y cambiar.",
    "La confiabilidad es como tu mejor amigo: siempre está cuando lo necesitas.",
    "La calidad es como una estrella dorada en tu tarea: significa que hiciste un excelente trabajo."
];

// Contenido educativo para el modal
const educationalContent = {
    norms: {
        title: "Normas y Estándares de Calidad de Software",
        content: `
            <div class="modal-section">
                <h3>📋 Estándares Internacionales</h3>
                <ul class="modal-list">
                    <li><strong>ISO/IEC 25010:</strong> Modelo de calidad de producto software</li>
                    <li><strong>ISO/IEC 12207:</strong> Procesos del ciclo de vida del software</li>
                    <li><strong>ISO 9001:</strong> Sistemas de gestión de la calidad</li>
                    <li><strong>IEEE Std 730:</strong> Estándar para aseguramiento de la calidad</li>
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>🎯 Objetivos de las Normas</h3>
                <ul class="modal-list">
                    <li>Establecer criterios uniformes de calidad</li>
                    <li>Facilitar la interoperabilidad entre sistemas</li>
                    <li>Garantizar la confiabilidad del software</li>
                    <li>Mejorar la mantenibilidad y escalabilidad</li>
                    <li>Reducir costos de desarrollo y mantenimiento</li>
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>💡 Beneficios de Implementación</h3>
                <ul class="modal-list">
                    <li>Mayor satisfacción del cliente</li>
                    <li>Reducción de defectos y errores</li>
                    <li>Mejora en los procesos de desarrollo</li>
                    <li>Competitividad en el mercado</li>
                    <li>Facilita la certificación internacional</li>
                </ul>
            </div>
        `
    },
    models: {
        title: "Modelos de Calidad de Software",
        content: `
            <div class="modal-section">
                <h3>🏗️ Modelos de Referencia</h3>
                <ul class="modal-list">
                    <li><strong>Modelo CMMI:</strong> Capacidad de Madurez e Integración</li>
                    <li><strong>Modelo ISO 25010:</strong> Características de calidad</li>
                    <li><strong>Modelo McCall:</strong> Factores de calidad clásicos</li>
                    <li><strong>Modelo Boehm:</strong> Características jerárquicas</li>
                    <li><strong>Modelo Dromey:</strong> Enfoque basado en productos</li>
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>📊 Características de Calidad (ISO 25010)</h3>
                <ul class="modal-list">
                    <li><strong>Funcionalidad:</strong> Completitud, corrección, adecuación</li>
                    <li><strong>Confiabilidad:</strong> Disponibilidad, tolerancia a fallos</li>
                    <li><strong>Usabilidad:</strong> Facilidad de aprendizaje, operación</li>
                    <li><strong>Eficiencia:</strong> Rendimiento, utilización de recursos</li>
                    <li><strong>Mantenibilidad:</strong> Modularidad, reusabilidad, analizabilidad</li>
                    <li><strong>Portabilidad:</strong> Adaptabilidad, instalabilidad</li>
                    <li><strong>Seguridad:</strong> Confidencialidad, integridad, autenticidad</li>
                </ul>
            </div>
        `
    },
    processes: {
        title: "Procesos de Desarrollo de Calidad",
        content: `
            <div class="modal-section">
                <h3>🔄 Metodologías de Desarrollo</h3>
                <ul class="modal-list">
                    <li><strong>Desarrollo Ágil:</strong> Scrum, Kanban, XP</li>
                    <li><strong>Procesos Tradicionales:</strong> Cascada, V-Model</li>
                    <li><strong>Desarrollo Iterativo:</strong> RUP, Espiral</li>
                    <li><strong>DevOps:</strong> Integración continua, entrega continua</li>
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>🎨 Prácticas de Calidad</h3>
                <ul class="modal-list">
                    <li><strong>Code Reviews:</strong> Revisión sistemática de código</li>
                    <li><strong>Pair Programming:</strong> Desarrollo colaborativo</li>
                    <li><strong>TDD (Test Driven Development):</strong> Desarrollo guiado por pruebas</li>
                    <li><strong>Continuous Integration:</strong> Integración continua</li>
                    <li><strong>Refactoring:</strong> Mejora continua del código</li>
                </ul>
            </div>
        `
    },
    testing: {
        title: "Pruebas y Verificación de Software",
        content: `
            <div class="modal-section">
                <h3>🧪 Niveles de Pruebas</h3>
                <ul class="modal-list">
                    <li><strong>Pruebas Unitarias:</strong> Componentes individuales</li>
                    <li><strong>Pruebas de Integración:</strong> Interfaz entre componentes</li>
                    <li><strong>Pruebas de Sistema:</strong> Sistema completo</li>
                    <li><strong>Pruebas de Aceptación:</strong> Requisitos del usuario</li>
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>🎯 Técnicas de Pruebas</h3>
                <ul class="modal-list">
                    <li><strong>Caja Blanca:</strong> Basada en estructura interna</li>
                    <li><strong>Caja Negra:</strong> Basada en especificaciones</li>
                    <li><strong>Pruebas Funcionales:</strong> Verificación de funciones</li>
                    <li><strong>Pruebas No Funcionales:</strong> Rendimiento, seguridad, usabilidad</li>
                    <li><strong>Pruebas de Regresión:</strong> Verificación después de cambios</li>
                </ul>
            </div>
        `
    },
    metrics: {
        title: "Métricas y Medición de Calidad",
        content: `
            <div class="modal-section">
                <h3>📈 Métricas de Producto</h3>
                <ul class="modal-list">
                    <li><strong>Complejidad Ciclomática:</strong> Complejidad del código</li>
                    <li><strong>Métricas de Mantenibilidad:</strong> Facilidad de mantenimiento</li>
                    <li><strong>Densidad de Defectos:</strong> Defectos por tamaño</li>
                    <li><strong>Cobertura de Código:</strong> Porcentaje probado</li>
                </ul>
            </div>
            
            <div class="modal-section">
                <h3>📊 Métricas de Proceso</h3>
                <ul class="modal-list">
                    <li><strong>Velocidad de Desarrollo:</strong> Productividad del equipo</li>
                    <li><strong>Tiempo de Entrega:</strong> Desde desarrollo hasta producción</li>
                    <li><strong>Tasa de Defectos:</strong> Defectos encontrados vs. resueltos</li>
                    <li><strong>Eficiencia de Pruebas:</strong> Defectos encontrados en pruebas</li>
                </ul>
            </div>
        `
    }
};

// Funciones del Modal
function openModal(contentKey) {
    const modal = document.getElementById('content-modal');
    const modalBody = document.getElementById('modal-body');
    
    if (educationalContent[contentKey]) {
        modalBody.innerHTML = `
            <h2 style="color: #118ab2; margin-bottom: 20px; border-bottom: 3px solid #ffd166; padding-bottom: 10px;">
                ${educationalContent[contentKey].title}
            </h2>
            ${educationalContent[contentKey].content}
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('content-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Cerrar modal al hacer click fuera
window.addEventListener('click', function(event) {
    const modal = document.getElementById('content-modal');
    if (event.target === modal) {
        closeModal();
    }
});

// Inicializar el juego
function initGame() {
    // Seleccionar un texto aleatorio
    originalText = gameTexts[Math.floor(Math.random() * gameTexts.length)];
    updateTextDisplay();
    resetGame();
    
    // Configurar selectores de velocidad
    setupSpeedSelectors();
    
    // Configurar navegación suave
    setupSmoothNavigation();
    
    // Configurar efectos de hover
    setupHoverEffects();
    
    // Configurar botón de descarga
    setupDownloadButton();
}

// Configurar selectores de velocidad
function setupSpeedSelectors() {
    const speedButtons = document.querySelectorAll('.speed-btn');
    
    speedButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            speedButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Actualizar tiempo seleccionado
            selectedSpeed = this.getAttribute('data-time');
            totalTime = parseInt(selectedSpeed);
            timeLeft = totalTime;
            
            // Actualizar display
            timerDisplay.textContent = timeLeft;
            selectedTimeDisplay.textContent = totalTime;
            
            // Actualizar mensaje informativo
            updateTimeInfo();
        });
    });
}

// Actualizar información del tiempo
function updateTimeInfo() {
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;
    
    if (totalTime >= 60) {
        timeInfo.innerHTML = `Tienes <span id="selected-time">${minutes} minuto${minutes > 1 ? 's' : ''}${seconds > 0 ? ` y ${seconds} segundos` : ''}</span> para completar el texto`;
    } else {
        timeInfo.innerHTML = `Tienes <span id="selected-time">${totalTime}</span> segundos para completar el texto`;
    }
}

// Actualizar la visualización del texto
function updateTextDisplay() {
    typedTextElement.innerHTML = "";
    remainingTextElement.textContent = originalText;
    
    // Reiniciar el índice del texto actual
    currentTextIndex = 0;
}

// Actualizar colores del texto tecleado
function updateTypedTextColors(typedText) {
    let coloredText = "";
    let allCorrect = true;
    
    for (let i = 0; i < typedText.length; i++) {
        if (i < originalText.length) {
            if (typedText[i] === originalText[i]) {
                // Carácter correcto - verde
                coloredText += `<span style="color: #06d6a0; background-color: #e8f5e8; padding: 2px; border-radius: 3px;">${originalText[i]}</span>`;
            } else {
                // Carácter incorrecto - rojo
                coloredText += `<span style="color: #ef476f; background-color: #ffeaea; padding: 2px; border-radius: 3px; text-decoration: line-through;">${originalText[i]}</span>`;
                allCorrect = false;
            }
        }
    }
    
    typedTextElement.innerHTML = coloredText;
    remainingTextElement.textContent = originalText.substring(typedText.length);
    
    // Si se completó todo el texto correctamente
    if (typedText === originalText && allCorrect) {
        // Mover carro a la meta antes de terminar
        // myCar.style.right = '20px';
        setTimeout(() => {
            endGame(true, "¡Felicidades! Completaste el texto perfectamente.");
        }, 300);
    }
}

// Iniciar carrera
startBtn.addEventListener('click', function() {
    if (!gameStarted) {
        startGame();
    }
});

// Reiniciar juego
resetBtn.addEventListener('click', function() {
    resetGame();
});

function startGame() {
    gameStarted = true;
    typingArea.disabled = false;
    typingArea.focus();
    typingArea.value = '';
    
    // Reiniciar el tiempo con la selección actual
    timeLeft = totalTime;
    timerDisplay.textContent = timeLeft;
    
    // Seleccionar un nuevo texto aleatorio
    originalText = gameTexts[Math.floor(Math.random() * gameTexts.length)];
    updateTextDisplay();
    
    // Reiniciar progreso del oponente
    opponentProgress = 0;
    updateOpponentProgress();
    
    // Iniciar temporizador
    startTime = new Date();
    timerInterval = setInterval(updateTimer, 1000);
    
    // Iniciar movimiento del oponente basado en tiempo
    moveOpponentByTime();
    
    startBtn.disabled = true;
    
    // Efecto de sonido (simulado)
    makeSound('start');
}

// En la función resetGame(), cambia la posición del carro del jugador:
function resetGame() {
    gameStarted = false;
    typingArea.disabled = true;
    typingArea.value = '';
    
    // Resetear posiciones - jugador empieza en IZQUIERDA
    myCar.style.left = '20px';
    myCar.style.right = 'auto'; // Limpiar propiedad right
    
    // Oponente empieza en IZQUIERDA también
    opponentCar.style.left = '20px';
    opponentCar.style.right = 'auto';
    
    // Resetear estadísticas
    speedDisplay.textContent = '0';
    accuracyDisplay.textContent = '100%';
    timerDisplay.textContent = totalTime;
    progressDisplay.textContent = '0%';
    
    // Remover clases de efectos
    myCar.classList.remove('nitro-active', 'winner');
    opponentCar.classList.remove('winner');
    timerDisplay.classList.remove('critical-time');
    
    // Limpiar intervalos
    clearInterval(timerInterval);
    
    startBtn.disabled = false;
    
    // Actualizar display del texto
    updateTextDisplay();
    
    // Resetear progreso del oponente
    opponentProgress = 0;
    updateOpponentProgress();
}

function updateTimer() {
    if (gameStarted) {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        
        // Calcular porcentaje de tiempo restante
        const timePercent = (timeLeft / totalTime) * 100;
        
        // Mover oponente basado en el tiempo
        updateOpponentByTime(timePercent);
        
        // Cambiar color del temporizador cuando queda poco tiempo
        if (timePercent <= 25) {
            timerDisplay.classList.add('critical-time');
        } else {
            timerDisplay.classList.remove('critical-time');
        }
        
        if (timeLeft <= 0) {
            endGame(false, "¡Se acabó el tiempo! Tu rival ganó.");
        }
    }
}

// Mover oponente basado en el tiempo restante (DERECHA A IZQUIERDA)
function updateOpponentByTime(timePercent) {
    // El oponente avanza más cuando queda menos tiempo
    const baseSpeed = 0.5; // Velocidad base ajustada
    const urgencyMultiplier = timePercent <= 25 ? 2 : (timePercent <= 50 ? 1.5 : 1);
    
    opponentProgress += baseSpeed * urgencyMultiplier;
    
    // Mover oponente hacia la IZQUIERDA
    const trackWidth = 85; // Ancho disponible para moverse
    const newPosition = Math.max(20, trackWidth - opponentProgress);
    opponentCar.style.right = newPosition + '%';
    
    // Limitar el progreso máximo
    if (opponentProgress > 80) {
        opponentProgress = 80;
        opponentCar.style.right = '20px';
        endGame(false, "¡Tu rival llegó primero a la meta!");
    }
}

// Movimiento suave del oponente (alternativa)
function moveOpponentByTime() {
    if (gameStarted) {
        const timePercent = (timeLeft / totalTime) * 100;
        const targetProgress = 80 - (timePercent * 0.8);
        
        // Movimiento suave hacia la posición objetivo (izquierda)
        if (opponentProgress < targetProgress) {
            opponentProgress += 0.5;
            const trackWidth = 85;
            const newPosition = Math.max(20, trackWidth - opponentProgress);
            opponentCar.style.right = newPosition + '%';
        }
        
        if (gameStarted) {
            setTimeout(moveOpponentByTime, 100);
        }
    }
}

function updateOpponentProgress() {
    const trackWidth = 85;
    const newPosition = Math.max(20, trackWidth - opponentProgress);
    opponentCar.style.right = newPosition + '%';
}

typingArea.addEventListener('input', function() {
    if (!gameStarted) return;
    
    const typedText = this.value;
    
    // Actualizar el display del texto con colores
    updateTypedTextColors(typedText);
    
    // Calcular progreso del jugador
    const progress = (typedText.length / originalText.length) * 100;
    
    // Mover carro del jugador basado en progreso (hacia la DERECHA)
    const trackWidth = 85; // Ancho disponible para moverse
    const newPosition = Math.min(trackWidth, 20 + (progress * 0.75));
    myCar.style.left = newPosition + '%';
    
    // Actualizar display de progreso
    progressDisplay.textContent = Math.min(Math.round(progress), 100) + '%';
    
    // ... el resto del código se mantiene igual
    // Calcular velocidad (PPM)
    const words = typedText.split(' ').length;
    const currentTime = new Date();
    const elapsedMinutes = (currentTime - startTime) / 60000;
    const speed = Math.round(words / elapsedMinutes);
    speedDisplay.textContent = isNaN(speed) ? '0' : speed;
    
    // Calcular precisión
    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === originalText[i]) {
            correctChars++;
        }
    }
    const accuracy = Math.round((correctChars / typedText.length) * 100);
    accuracyDisplay.textContent = (isNaN(accuracy) ? '100' : accuracy) + '%';
    
    // Cambiar color de la precisión según el porcentaje
    if (accuracy >= 90) {
        accuracyDisplay.style.color = '#06d6a0';
    } else if (accuracy >= 70) {
        accuracyDisplay.style.color = '#ffd166';
    } else {
        accuracyDisplay.style.color = '#ef476f';
    }
    
    // Efecto nitro cuando va rápido
    if (speed > 60) {
        myCar.classList.add('nitro-active');
    } else {
        myCar.classList.remove('nitro-active');
    }
    
    // Verificar si cometió muchos errores (ralentizar - retroceder a la IZQUIERDA)
    if (accuracy < 70 && typedText.length > 10) {
        const currentPos = parseInt(myCar.style.left);
        myCar.style.left = (currentPos - 5) + '%';
        makeSound('error');
    }
});

function endGame(isWinner, message) {
    gameStarted = false;
    typingArea.disabled = true;
    clearInterval(timerInterval);
    
    if (isWinner) {
        myCar.classList.add('winner');
        myCar.style.left = '85%'; // Meta en la DERECHA
        makeSound('win');
        
        // Mostrar confeti o efectos de victoria
        showVictoryEffects();
        
        setTimeout(() => {
            alert('🎉 ' + message + ' 🏆\n\n¡Eres un campeón de la mecanografía!\nTiempo restante: ' + timeLeft + ' segundos');
        }, 500);
    } else {
        opponentCar.classList.add('winner');
        opponentCar.style.left = '85%'; // Meta en la DERECHA
        makeSound('lose');
        
        setTimeout(() => {
            alert('😅 ' + message + '\n\n¡No te rindas! Sigue practicando. 💪');
        }, 500);
    }
    
    startBtn.disabled = false;
}
// Simular efectos de sonido
function makeSound(type) {
    // En una aplicación real, aquí se reproducirían sonidos
    const sounds = {
        'start': '🔊 Iniciando carrera...',
        'win': '🎵 ¡Victoria!',
        'lose': '💥 Derrota...',
        'error': '❌ Error'
    };
    console.log(sounds[type]);
}

// Mostrar efectos de victoria
function showVictoryEffects() {
    const effects = ['🎉', '⭐', '🏆', '🎊', '✨'];
    const gameContainer = document.getElementById('game-container');
    
    effects.forEach((effect, index) => {
        setTimeout(() => {
            const effectElement = document.createElement('div');
            effectElement.textContent = effect;
            effectElement.style.position = 'absolute';
            effectElement.style.fontSize = '2rem';
            effectElement.style.left = Math.random() * 80 + 10 + '%';
            effectElement.style.top = Math.random() * 50 + 25 + '%';
            effectElement.style.animation = 'floating 2s ease-in-out';
            effectElement.style.zIndex = '100';
            
            gameContainer.appendChild(effectElement);
            
            // Remover el efecto después de la animación
            setTimeout(() => {
                gameContainer.removeChild(effectElement);
            }, 2000);
        }, index * 300);
    });
}

// Configurar navegación suave
function setupSmoothNavigation() {
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Configurar efectos de hover
function setupHoverEffects() {
    document.querySelectorAll('.component-card, .video-placeholder').forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        el.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

//// FUNCIONES PARA PDF - ACTUALIZADAS
function setupDownloadButton() {
    downloadBtn.addEventListener('click', function() {
        createBeautifulPDFDiploma();
    });
}

// Función mejorada para crear PDF con diseño más atractivo
function createBeautifulPDFDiploma() {
    try {
        // Verificar si la librería está disponible
        if (typeof jspdf === 'undefined') {
            fallbackToTextDiploma();
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Configuración inicial
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        
        // Fondo degradado (simulado)
        doc.setFillColor(255, 250, 240);
        doc.rect(0, 0, pageWidth, pageHeight, 'F');
        
        // Borde decorativo
        doc.setDrawColor(255, 107, 107);
        doc.setLineWidth(8);
        doc.rect(5, 5, pageWidth - 10, pageHeight - 10);
        
        // Título principal
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(28);
        doc.setTextColor(255, 107, 107);
        doc.text('DIPLOMA DE MECANOGRAFiA', pageWidth / 2, 40, { align: 'center' });
        
        // Subtítulo
        doc.setFontSize(16);
        doc.setTextColor(100, 100, 100);
        doc.text('TypeRacer Kids - Aventura de Aprendizaje', pageWidth / 2, 55, { align: 'center' });
        
        // Línea decorativa
        doc.setDrawColor(255, 209, 102);
        doc.setLineWidth(2);
        doc.line(30, 65, pageWidth - 30, 65);
        
        // Sección del estudiante
        doc.setFontSize(18);
        doc.setTextColor(59, 89, 152);
        doc.text('Se otorga a:', pageWidth / 2, 85, { align: 'center' });
        
        // Nombre del estudiante
        doc.setFontSize(24);
        doc.setTextColor(239, 71, 111);
        doc.text('¡TÚ ERES INCREÍBLE!', pageWidth / 2, 105, { align: 'center' });
        
        // Logros
        doc.setFontSize(14);
        doc.setTextColor(80, 80, 80);
        const achievements = [
            'Por demostrar dedicación en el aprendizaje',
            'Por mejorar tu velocidad de mecanografía', 
            'Por tu precisión y atención al detalle',
            'Por completar desafíos con éxito',
            `Nivel de velocidad: ${selectedSpeed} segundos`
        ];
        
        let yPos = 125;
        achievements.forEach(achievement => {
            doc.text(achievement, pageWidth / 2, yPos, { align: 'center' });
            yPos += 12;
        });
        
        // Fecha y firma
        doc.setFontSize(12);
        doc.setTextColor(150, 150, 150);
        doc.text(`Fecha de emisión: ${new Date().toLocaleDateString('es-ES', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        })}`, pageWidth / 2, 195, { align: 'center' });
        
        // Línea de firma
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(1);
        doc.line(pageWidth / 2 - 40, 210, pageWidth / 2 + 40, 210);
        doc.text('TypeRacer Kids Team', pageWidth / 2, 220, { align: 'center' });
        
       
        
        // Mensaje final
        doc.setFontSize(16);
        doc.setTextColor(6, 214, 160);
        doc.text('¡Sigue practicando y alcanzarás la grandeza!', pageWidth / 2, 255, { align: 'center' });
        
        // Guardar PDF
        doc.save(`diploma-mecanografia-${new Date().getTime()}.pdf`);
        
        showDownloadSuccess();
        
    } catch (error) {
        console.error('Error creando PDF bonito:', error);
        createSimplePDFDiploma();
    }
}

// Función intermedia simple
function createSimplePDFDiploma() {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        doc.setFont('helvetica');
        doc.setFontSize(20);
        doc.text('DIPLOMA DE MECANOGRAFÍA', 20, 30);
        
        doc.setFontSize(12);
        const content = [
            'Felicitaciones por completar el curso de mecanografia!',
            '',
            'Nombre: Tú',
            `Velocidad: ${selectedSpeed} segundos`,
            `Fecha: ${new Date().toLocaleDateString()}`,
            '',
            'TypeRacer Kids',
            '¡Sigue mejorando tus habilidades!'
        ];
        
        content.forEach((line, index) => {
            doc.text(line, 20, 50 + (index * 10));
        });
        
        doc.save('diploma-mecanografia.pdf');
        showDownloadSuccess();
        
    } catch (error) {
        console.error('Error con PDF simple:', error);
        fallbackToTextDiploma();
    }
}

// Función de respaldo en texto
function fallbackToTextDiploma() {
    const diplomaContent = `
DIPLOMA DE MECANOGRAFiA
========================

Se otorga este diploma a:
¡Tu!

Por demostrar habilidades excepcionales
en mecanografia y dedicacion al aprendizaje.

Nivel de velocidad seleccionado: ${selectedSpeed} segundos

TypeRacer Kids
${new Date().toLocaleDateString()}

¡Sigue practicando y seras un maestro!
    `;
    
    const blob = new Blob([diplomaContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'diploma-mecanografia.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('📄 ¡Diploma descargado en formato texto!');
}

// Mostrar mensaje de éxito
function showDownloadSuccess() {
    // Crear mensaje personalizado
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #06d6a0, #118ab2);
        color: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        text-align: center;
        font-family: 'Comic Sans MS', cursive;
        border: 5px solid #ffd166;
    `;
    
    successDiv.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 15px;">🎉</div>
        <h3 style="margin: 0 0 10px 0; color: white;">¡Diploma Descargado!</h3>
        <p style="margin: 0; font-size: 16px;">Revisa tu carpeta de descargas</p>
        <p style="margin: 10px 0 0 0; font-size: 14px; opacity: 0.9;">diploma-mecanografia.pdf</p>
    `;
    
    document.body.appendChild(successDiv);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        if (document.body.contains(successDiv)) {
            document.body.removeChild(successDiv);
        }
    }, 3000);
}

// Tecla ESC para reiniciar
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && gameStarted) {
        resetGame();
    }
});

// Tecla Enter para iniciar el juego
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !gameStarted) {
        startGame();
    }
});

// Inicializar el juego cuando carga la página
window.addEventListener('load', initGame);

// Añadir estilos CSS dinámicos para la animación de pulso
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .pulse {
        animation: pulse 0.5s infinite;
    }
    
    @keyframes confetti-fall {
        0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;