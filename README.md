# MiniMercado El Granero

## Propuesta del proyecto

Desarrollar un sitio web para el MiniMercado El Granero que permita a los clientes consultar los productos disponibles, conocer las ofertas y preparar sus pedidos a domicilio de una manera rápida, sencilla y accesible desde computadores y celulares.

### El cliente

Nedyz Zabala, dueña del MiniMercado El Granero, ubicado en el barrio Espíritu Santo, en Bello. El negocio ofrece productos de consumo y artículos para el hogar.

### El público

Clientes del minimercado que desean consultar sus productos y realizar pedidos a domicilio.

## Integrantes

- Daniel Felipe Montero Saenz (@momomonda)
- Samuel Tuberquia David (@zVitallycode)
- Duban Lobo Zabala (@dubiawt-code)

## Enlaces del proyecto

- Repositorio de GitHub: pendiente de registrar.
- Sitio publicado en GitHub Pages: pendiente de registrar.

## Mapa del sitio

| Página | Contenido |
|---|---|
| Inicio (`index.html`) | Presentación del negocio, categorías y productos destacados. |
| Catálogo (`pages/productos.html`) | 54 productos organizados en Despensa, Fruver, Lácteos y Aseo; buscador y navegación por categorías. |
| Ofertas (`pages/ofertas.html`) | Cuatro promociones del minimercado. |
| Contacto (`pages/contacto.html`) | Información del negocio, horarios, ubicación y formulario de contacto. |
| Carrito (`pages/carrito.html`) | Resumen de productos, cantidades, total y formulario para preparar el pedido a domicilio. |

El sitio cuenta con cinco páginas, una más que las cuatro solicitadas en las rúbricas de evaluación.

## Estructura del proyecto

```text
proyecto-web-ElGranero/
├── index.html
├── pages/
│   ├── productos.html
│   ├── ofertas.html
│   ├── contacto.html
│   └── carrito.html
├── css/
│   ├── kit.css                  # Variables de marca y componentes
│   └── estilos.css              # Estructura, responsive y carrito lateral
├── js/
│   ├── productos.js             # Datos de productos y ofertas
│   ├── contador_y_carrito.js    # Gestión del carrito y preparación del pedido
│   └── buscador.js              # Búsqueda y navegación por categorías
├── assets/
│   ├── icons/
│   └── img/
│       ├── logo.jpg
│       └── productos_granero/
├── vendor/
│   └── bootstrap/               # Bootstrap 5.3.6 y su licencia
├── GUIA-DE-PRUEBAS.md
└── README.md
```

Se utilizan rutas relativas y nombres de archivos en minúscula. Bootstrap se carga antes de `kit.css` y `estilos.css` en todas las páginas.

## Paleta y tipografía

La identidad visual definitiva está definida en `css/kit.css`. Todos los componentes del sitio deben utilizar las variables del kit para mantener la consistencia entre páginas.

| Variable | Color | Uso |
|---|---|---|
| `--blanco` | `#FFFFFF` | Tarjetas y encabezado |
| `--fondo` | `#FAF8F5` | Fondo de la página |
| `--crema` | `#F4EFE8` | Portada, pie de página y fondo de imágenes |
| `--rojo` | `#B71C1C` | Color principal, botones y precios |
| `--rojo-hover` | `#8E1414` | Estados de interacción |
| `--texto` | `#26221F` | Texto principal |
| `--texto-suave` | `#5E564F` | Texto secundario |
| `--borde` | `#E3DBD0` | Bordes de componentes |
| `--verde` | `#2E6B34` | Estados de éxito |

- **Tipografía de títulos:** Bevan.
- **Tipografía de texto:** Nunito Sans.
- **Componentes reutilizables:** botones, tarjetas, alertas, precios y estados de foco.
- **Diseño responsive:** Flexbox, CSS Grid y media queries.

## Boceto de la página de inicio

<img width="2040" height="3291" alt="boceto jpg" src="https://github.com/user-attachments/assets/136a9419-a054-4c4b-8414-e9f76b36e1a8" />

### Avance 1 — Estructura, navegación y primeras páginas

- [x] Crear la estructura de archivos y carpetas del proyecto.
- [x] Crear las cinco páginas HTML.
- [x] Definir el kit con variables de la marca, fuente, botones y tarjetas.
- [x] Separar el kit de los estilos de estructura y responsive.
- [x] Unificar la estructura del menú y el pie de página en las cinco páginas.
- [x] Incorporar contenido del emprendimiento, imágenes con atributos `alt` y estilos adaptables.
- [x] Corregir rutas locales de navegación, imágenes, CSS y JavaScript.
- [x] Definir estados de foco visible para la navegación por teclado.

### Avance 2 — Revisión del cliente y calidad

- [x] Incorporar restricciones y mensajes de validación en los formularios de contacto y domicilio.
- [x] Ajustar tarjetas, menú, tablas y carrito lateral a pantallas pequeñas.
- [x] Realizar pruebas aisladas en Chromium a 320, 360, 640 y 1280 px sin desplazamiento horizontal del documento.

### Mejoras adicionales de JavaScript

- [x] Implementar un carrito lateral desplegable.
- [x] Agregar productos y ofertas, modificar cantidades, eliminar artículos y vaciar el carrito.
- [x] Actualizar el contador, subtotales y total automáticamente.
- [x] Implementar persistencia del carrito mediante `localStorage`.
- [x] Incorporar búsqueda de productos y navegación directa por categorías.
- [x] Preparar un resumen de pedido que el usuario puede revisar y enviar manualmente por WhatsApp.

## Cambios por la revisión del cliente

Pendiente de recibir y documentar comentarios reales del emprendedor o del instructor. Se deben registrar al menos tres cambios aplicados, indicando quién realizó cada modificación.

| El cliente pidió | Qué hicimos | Quién |
|---|---|---|
| Pendiente de recibir | Pendiente de aplicar | Por definir |
| Pendiente de recibir | Pendiente de aplicar | Por definir |
| Pendiente de recibir | Pendiente de aplicar | Por definir |

Las solicitudes que no puedan implementarse con el alcance actual del proyecto se anotarán como mejoras futuras. El sitio prepara pedidos localmente; no cuenta con pagos en línea, inventario sincronizado ni confirmación automática de pedidos.

