/**
 * LOGIN.JS - Lógica del formulario de inicio de sesión
 * 
 * Este archivo maneja:
 * - Captura del formulario
 * - Validación básica
 * - Simulación de autenticación
 * - Redirección al home
 * 
 * CONCEPTOS ENSEÑADOS:
 * - addEventListener: escuchar eventos del DOM
 * - preventDefault: evitar que el formulario recargue la página
 * - classList.toggle: mostrar/ocultar elementos
 * - localStorage: guardar datos en el navegador
 * - setTimeout: ejecutar código después de un tiempo
 */

// Esperamos a que el DOM esté completamente cargado
// antes de ejecutar cualquier código.
document.addEventListener('DOMContentLoaded', () => {
    
    // Obtenemos referencias a los elementos del formulario
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    // Escuchamos el evento "submit" del formulario
    loginForm.addEventListener('submit', (event) => {
        // preventDefault() evita que el formulario recargue la página.
        // Por defecto, un formulario al enviarse recarga la página.
        event.preventDefault();

        // Obtenemos los valores de los campos
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Validación básica
        if (!email || !password) {
            showError('Por favor, completa todos los campos.');
            return;
        }

        // Simulación de autenticación
        // En una aplicación real, aquí harías una petición a un servidor.
        if (email === 'admin@mitienda.com' && password === '123456') {
            // Login exitoso
            
            // Guardamos el estado de autenticación en localStorage.
            // localStorage permite guardar datos en el navegador
            // que persisten incluso si cierras la pestaña.
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);

            // Mostramos un mensaje de éxito
            showError('¡Login exitoso! Redirigiendo...', 'success');

            // Redirigimos al home después de 1 segundo
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1000);

        } else {
            // Login fallido
            showError('Email o contraseña incorrectos. Intenta con: admin@mitienda.com / 123456');
        }
    });

    /**
     * showError - Muestra un mensaje de error o éxito
     * @param {string} message - El mensaje a mostrar
     * @param {string} type - 'error' o 'success'
     */
    function showError(message, type = 'error') {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');

        // Cambiamos el color según el tipo de mensaje
        if (type === 'success') {
            errorMessage.className = 'bg-green-50 text-green-600 p-3 rounded-lg text-sm';
        } else {
            errorMessage.className = 'bg-red-50 text-red-600 p-3 rounded-lg text-sm';
        }
    }
});
