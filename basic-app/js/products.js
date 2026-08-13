/**
 * PRODUCTS.JS - Lógica de la página de productos
 * 
 * Este archivo maneja:
 * - Carga de productos
 * - Filtro por categoría
 * - Renderizado dinámico
 * 
 * CONCEPTOS ENSEÑADOS:
 * - Arrays y objetos: estructura de datos
 * - forEach: iterar sobre arrays
 * - filter: filtrar elementos de un array
 * - DOM manipulation: crear y agregar elementos
 * - Eventos de cambio: change event en selects
 */

document.addEventListener('DOMContentLoaded', () => {

    // =====================================================
    // 1. DATOS DE PRODUCTOS (simulados)
    // =====================================================
    // En una aplicación real, estos datos vendrían de una API.
    // Aquí los tenemos directamente en el JavaScript.
    const products = [
        {
            id: 1,
            name: 'Laptop Pro X',
            description: 'Laptop de alta rendimiento para profesionales.',
            price: 999,
            image: '💻',
            category: 'electronica'
        },
        {
            id: 2,
            name: 'Smartphone Galaxy',
            description: 'Último modelo con cámara de 108MP.',
            price: 699,
            image: '📱',
            category: 'electronica'
        },
        {
            id: 3,
            name: 'Auriculares Bluetooth',
            description: 'Sonido de alta calidad sin cables.',
            price: 89,
            image: '🎧',
            category: 'electronica'
        },
        {
            id: 4,
            name: 'Camiseta Premium',
            description: 'Algodón 100%, disponible en varios colores.',
            price: 29,
            image: '👕',
            category: 'ropa'
        },
        {
            id: 5,
            name: 'Jeans Clásicos',
            description: 'Corte moderno y tela resistente.',
            price: 59,
            image: '👖',
            category: 'ropa'
        },
        {
            id: 6,
            name: 'Zapatillas deportivas',
            description: 'Perfectas para correr y hacer ejercicio.',
            price: 79,
            image: '👟',
            category: 'ropa'
        },
        {
            id: 7,
            name: 'Lámpara Moderna',
            description: 'Iluminación LED con diseño minimalista.',
            price: 45,
            image: '💡',
            category: 'hogar'
        },
        {
            id: 8,
            name: 'Set de Cocina',
            description: '5 piezas de acero inoxidable.',
            price: 120,
            image: '🍳',
            category: 'hogar'
        },
        {
            id: 9,
            name: 'Cojines Decorativos',
            description: 'Pack de 4 cojines de diferentes colores.',
            price: 35,
            image: '🛋️',
            category: 'hogar'
        }
    ];

    // =====================================================
    // 2. ELEMENTOS DEL DOM
    // =====================================================
    const productsGrid = document.getElementById('productsGrid');
    const categoryFilter = document.getElementById('categoryFilter');
    const noProducts = document.getElementById('noProducts');

    // =====================================================
    // 3. RENDERIZAR PRODUCTOS
    // =====================================================
    // Esta función muestra los productos en la página.
    function renderProducts(productsToRender) {
        // Limpiamos el contenedor
        productsGrid.innerHTML = '';

        // Si no hay productos, mostramos el mensaje
        if (productsToRender.length === 0) {
            noProducts.classList.remove('hidden');
            return;
        }

        // Ocultamos el mensaje de "no hay productos"
        noProducts.classList.add('hidden');

        // forEach: recorre cada elemento del array y ejecuta
        // una función por cada uno.
        productsToRender.forEach(product => {
            const card = createProductCard(product);
            productsGrid.appendChild(card);
        });
    }

    // =====================================================
    // 4. CREAR TARJETA DE PRODUCTO
    // =====================================================
    // Función reutilizable para crear una tarjeta de producto.
    function createProductCard(product) {
        const card = document.createElement('div');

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
                    <p class="mt-1 text-sm text-gray-500">${product.description}</p>
                    <p class="mt-2 text-lg font-bold text-primary-600">$${product.price}</p>
                    <button class="mt-3 w-full bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                        Agregar al carrito
                    </button>
                </div>
            </div>
        `;

        return card;
    }

    // =====================================================
    // 5. FILTRO POR CATEGORÍA
    // =====================================================
    // Escuchamos el evento "change" del select de categorías.
    // Cada vez que el usuario selecciona una categoría,
    // filtramos los productos y los volvemos a renderizar.
    categoryFilter.addEventListener('change', (event) => {
        const selectedCategory = event.target.value;

        // filter(): crea un nuevo array con los elementos
        // que cumplen la condición.
        let filteredProducts;

        if (selectedCategory === 'all') {
            // Si selecciona "todas", mostramos todos
            filteredProducts = products;
        } else {
            // Filtramos por la categoría seleccionada
            filteredProducts = products.filter(product => 
                product.category === selectedCategory
            );
        }

        // Renderizamos los productos filtrados
        renderProducts(filteredProducts);
    });

    // =====================================================
    // 6. MENÚ MÓVIL
    // =====================================================
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // =====================================================
    // 7. CARGA INICIAL
    // =====================================================
    // Renderizamos todos los productos al cargar la página.
    renderProducts(products);
});
