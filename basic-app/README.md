# Mi Tienda - Aplicación Básica

Aplicación web simple construida con HTML, JavaScript y Tailwind CSS.

## ¿Qué es este proyecto?

Una tienda online básica para aprender los fundamentos del desarrollo web:
- HTML para la estructura
- Tailwind CSS para los estilos
- JavaScript para la interactividad

## Estructura de archivos

```
basic-app/
├── login.html          → Página de inicio de sesión
├── home.html           → Página principal
├── about.html          → Sobre nosotros
├── products.html       → Catálogo de productos
├── js/
│   ├── login.js        → Lógica del login
│   ├── app.js          → Lógica principal
│   └── products.js     → Lógica de productos
└── README.md
```

## Cómo ejecutar

1. Abre la carpeta `basic-app/`
2. Abre `login.html` con tu navegador (doble clic)
3. ¡Listo! No necesitas instalar nada.

## Credenciales de prueba

- **Email:** admin@mitienda.com
- **Contraseña:** 123456

## Páginas

### Login (`login.html`)
- Formulario de inicio de sesión
- Validación básica
- Guarda el estado en localStorage

### Inicio (`home.html`)
- Hero con bienvenida
- Características de la tienda
- Productos destacados

### Sobre Nosotros (`about.html`)
- Historia de la empresa
- Valores
- Equipo

### Productos (`products.html`)
- Catálogo de productos
- Filtro por categoría
- Tarjetas de productos

## Conceptos aprendidos

### HTML
- Estructura semántica (`nav`, `main`, `section`, `footer`)
- Formularios (`form`, `input`, `select`, `button`)
- Enlaces (`a`)
- Imágenes y emojis

### JavaScript
- `document.getElementById()` - Obtener elementos del DOM
- `addEventListener()` - Escuchar eventos
- `createElement()` - Crear elementos HTML
- `classList.toggle()` - Mostrar/ocultar elementos
- `localStorage` - Guardar datos en el navegador
- `Array.filter()` - Filtrar arrays
- `forEach()` - Iterar sobre arrays
- Template literals (`${variable}`)

### Tailwind CSS
- Clases de utilidad (`bg-white`, `p-4`, `text-center`)
- Diseño responsive (`md:`, `lg:`)
- Flexbox (`flex`, `items-center`, `justify-between`)
- Grid (`grid`, `grid-cols-3`)
- Colores (`text-primary-600`, `bg-gray-100`)
- Espaciado (`mt-4`, `mb-6`, `px-4`)
- Bordes y sombras (`rounded-lg`, `shadow-md`)

## Siguientes pasos

1. Agregar más productos
2. Implementar un carrito de compras
3. Conectar con una API real
4. Agregar autenticación real
5. Crear una página de perfil de usuario
