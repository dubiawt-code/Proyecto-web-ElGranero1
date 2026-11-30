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

