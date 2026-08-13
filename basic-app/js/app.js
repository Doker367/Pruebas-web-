/**
 * APP.JS - Lógica principal de la aplicación
 * 
 * Este archivo maneja:
 * - Menú móvil (hamburguesa)
 * - Productos destacados en la página de inicio
 * - Verificación de autenticación
 * 
 * CONCEPTOS ENSEÑADOS:
 * - DOM manipulation: getElementById, querySelector
 * - Event listeners: click, submit
 * - Template literals: crear HTML dinámico
 * - localStorage: persistir datos
 * - Funciones reutilizables
 */

// Esperamos a que el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {

    // =====================================================
    // 1. MENÚ MÓVIL (HAMBURGUESA)
    // =====================================================
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    // Si existen los elementos, agregamos el event listener
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            // classList.toggle() agrega la clase si no existe,
            // o la elimina si ya existe.
            mobileMenu.classList.toggle('hidden');
        });
    }

    // =====================================================
    // 2. VERIFICACIÓN DE AUTENTICACIÓN
    // =====================================================
    // Verificamos si el usuario ha iniciado sesión.
    // Si no, lo redirigimos al login.
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (!isLoggedIn) {
        // window.location.href redirige a otra página
        // window.location.href = 'login.html';
        // Comentado para que puedas navegar sin login durante el desarrollo
    }

    // =====================================================
    // 3. PRODUCTOS DESTACADOS (PÁGINA DE INICIO)
    // =====================================================
    const featuredContainer = document.getElementById('featuredProducts');

    if (featuredContainer) {
        // Datos de productos destacados (simulados)
        const featuredProducts = [
            {
                id: 1,
                name: 'Laptop Pro X',
                price: 999,
                image: '💻',
                category: 'electronica'
            },
            {
                id: 2,
                name: 'Camiseta Premium',
                price: 29,
                image: '👕',
                category: 'ropa'
            },
            {
                id: 3,
                name: 'Lámpara Moderna',
                price: 45,
                image: '💡',
                category: 'hogar'
            }
        ];

        // Renderizamos los productos
        featuredProducts.forEach(product => {
            const productCard = createProductCard(product);
            featuredContainer.appendChild(productCard);
        });
    }

    // =====================================================
    // FUNCIÓN: createProductCard
    // =====================================================
    // Crea un elemento HTML para mostrar un producto.
    // Esta función se reutiliza en home.html y products.html.
    function createProductCard(product) {
        // Creamos un elemento div
        const card = document.createElement('div');

        // Template literal: permite crear strings multilínea
        // con variables incrustadas usando ${variable}
        card.innerHTML = `
            <div class="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div class="h-48 bg-gray-100 flex items-center justify-center">
                    <span class="text-6xl">${product.image}</span>
                </div>
                <div class="p-4">
                    <span class="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                        ${product.category}
                    </span>
                    <h3 class="mt-2 font-semibold text-gray-900">${product.name}</h3>
                    <p class="mt-1 text-lg font-bold text-primary-600">$${product.price}</p>
                    <button class="mt-3 w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                        Agregar al carrito
                    </button>
                </div>
            </div>
        `;

        return card;
    }

    // =====================================================
    // 4. BOTÓN "CERRAR SESIÓN"
    // =====================================================
    // Buscamos todos los enlaces que digan "Cerrar Sesión"
    // y les agregamos un event listener para limpiar localStorage.
    const logoutLinks = document.querySelectorAll('a[href="login.html"]');
    
    logoutLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Solo si el texto dice "Cerrar Sesión"
            if (link.textContent.trim() === 'Cerrar Sesión') {
                e.preventDefault();
                // Limpiamos el estado de autenticación
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('userEmail');
                // Redirigimos al login
                window.location.href = 'login.html';
            }
        });
    });
});
