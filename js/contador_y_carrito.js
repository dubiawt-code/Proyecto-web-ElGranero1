'use strict';

// El carrito guarda solo ID y cantidad. Los nombres y precios vienen de productos.js.
const CLAVE_CARRITO = 'el-granero-carrito-v1';
const MAX_CANTIDAD = 99;
const catalogo = new Map(PRODUCTOS.map(producto => [producto.id, producto]));
const rutaRaiz = new URL('../', document.currentScript.src);
const pesos = new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', maximumFractionDigits: 0
});
const panel = document.getElementById('panel-carrito');
const iconoCarrito = document.getElementById('carrito');
const listaPanel = document.getElementById('panel-lista');
const listaPedido = document.getElementById('lista-carrito');
const aviso = document.getElementById('estado-carrito');
const estadoPanel = document.getElementById('estado-panel');
let almacenamientoDisponible = true;
let carrito = cargarCarrito();
let focoAnterior = null;
let temporizadorAviso;

// Si el almacenamiento falla (p. ej., en modo privado), el carrito sigue funcionando en esta pagina.
function cargarCarrito() {
    const resultado = new Map();
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO) || '{}');
        if (datos && typeof datos === 'object') {
            Object.entries(datos).forEach(([id, cantidad]) => {
                if (catalogo.has(id) && Number.isInteger(cantidad) && cantidad > 0) {
                    resultado.set(id, Math.min(cantidad, MAX_CANTIDAD));
                }
            });
        }
    } catch (error) {
        // Un dato corrupto se ignora; no impide que la pagina cargue.
        if (!(error instanceof SyntaxError)) almacenamientoDisponible = false;
    }
    return resultado;
}

function guardarCarrito() {
    try {
        localStorage.setItem(CLAVE_CARRITO, JSON.stringify(Object.fromEntries(carrito)));
        almacenamientoDisponible = true;
    } catch (error) {
        almacenamientoDisponible = false;
    }
}

function contarUnidades() {
    return [...carrito.values()].reduce((total, cantidad) => total + cantidad, 0);
}

function calcularTotal() {
    let total = 0;
    carrito.forEach((cantidad, id) => { total += catalogo.get(id).precio * cantidad; });
    return total;
}

function informar(mensaje) {
    if (!almacenamientoDisponible) mensaje += ' No se puede conservar el carrito al cambiar de página.';
    if (panel.open) {
        estadoPanel.textContent = mensaje;
    } else {
        aviso.textContent = mensaje;
        aviso.classList.add('visible');
        clearTimeout(temporizadorAviso);
        temporizadorAviso = setTimeout(() => {
            aviso.classList.remove('visible');
            aviso.textContent = '';
        }, 2800);
    }
}

function cambiarCantidad(id, diferencia) {
    if (!catalogo.has(id)) return;
    const anterior = carrito.get(id) || 0;
    const nueva = Math.max(0, Math.min(MAX_CANTIDAD, anterior + diferencia));
    if (nueva === anterior) {
        if (nueva === MAX_CANTIDAD) informar('Máximo de 99 unidades por producto.');
        return;
    }
    if (nueva === 0) carrito.delete(id);
    else carrito.set(id, nueva);
    guardarCarrito();
    actualizarCarrito();
    const nombre = catalogo.get(id).nombre;
    const mensaje = nueva === 0 ? `${nombre} eliminado del carrito.` : `${nombre}: ${nueva} en el carrito.`;
    informar(mensaje);
}

function agregarProducto(id, cantidad = 1) {
    cambiarCantidad(id, cantidad);
}

function eliminarProducto(id) {
    cambiarCantidad(id, -(carrito.get(id) || 0));
}

// Crear nodos y usar textContent evita insertar HTML procedente del almacenamiento.
function crearElemento(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

function crearBoton(accion, producto, texto, etiqueta) {
    const boton = crearElemento('button', 'accion-carrito', texto);
    boton.type = 'button';
    boton.dataset.accion = accion;
    boton.dataset.producto = producto.id;
    boton.setAttribute('aria-label', `${etiqueta} ${producto.nombre}`);
    return boton;
}

function crearControlCantidad(producto, cantidad) {
    const control = crearElemento('div', 'cantidad-control cantidad-carrito');
    const numero = crearElemento('span', 'cantidad', String(cantidad));
    control.append(
        crearBoton('restar', producto, '−', 'Disminuir cantidad de'),
        numero,
        crearBoton('sumar', producto, '+', 'Aumentar cantidad de')
    );
    return control;
}

function crearMiniatura(producto) {
    if (!producto.imagen) return crearElemento('span', 'miniatura-carrito miniatura-oferta', 'Oferta');
    const imagen = crearElemento('img', 'miniatura-carrito');
    imagen.src = new URL(producto.imagen, rutaRaiz).href;
    imagen.alt = ''; // El nombre del producto se muestra junto a la foto.
    imagen.width = 64;
    imagen.height = 64;
    return imagen;
}

function crearFilaPanel(producto, cantidad) {
    const fila = crearElemento('li', 'item-panel');
    const datos = crearElemento('div', 'item-panel-datos');
    const controles = crearElemento('div', 'item-panel-controles');
    datos.append(crearElemento('p', 'item-nombre', producto.nombre),
        crearElemento('p', 'item-unitario', `${pesos.format(producto.precio)} / unidad`));
    controles.append(crearControlCantidad(producto, cantidad),
        crearBoton('eliminar', producto, 'Quitar', 'Quitar del carrito:'));
    fila.append(crearMiniatura(producto), datos, controles,
        crearElemento('strong', 'item-subtotal', pesos.format(producto.precio * cantidad)));
    return fila;
}

function crearCelda(etiqueta, contenido) {
    const celda = document.createElement('td');
    celda.dataset.label = etiqueta;
    celda.setAttribute('role', 'cell');
    if (typeof contenido === 'string') celda.textContent = contenido;
    else celda.append(contenido);
    return celda;
}

function crearFilaPedido(producto, cantidad) {
    const fila = document.createElement('tr');
    fila.setAttribute('role', 'row');
    const nombre = crearElemento('div', 'producto-en-pedido');
    nombre.append(crearMiniatura(producto), crearElemento('span', '', producto.nombre));
    fila.append(
        crearCelda('Producto', nombre),
        crearCelda('Precio', pesos.format(producto.precio)),
        crearCelda('Cantidad', crearControlCantidad(producto, cantidad)),
        crearCelda('Subtotal', pesos.format(producto.precio * cantidad)),
        crearCelda('Eliminar', crearBoton('eliminar', producto, 'Quitar', 'Quitar del carrito:'))
    );
    return fila;
}

function actualizarCarrito() {
    // Al volver a dibujar la lista, se devuelve el foco al mismo control si existe.
    const activo = document.activeElement;
    const listaActiva = listaPanel.contains(activo) ? listaPanel : listaPedido?.contains(activo) ? listaPedido : null;
    const accionActiva = activo?.dataset.accion;
    const idActivo = activo?.dataset.producto;
    const scrollPanel = listaPanel.parentElement.scrollTop;
    const unidades = contarUnidades();
    const total = calcularTotal();
    document.getElementById('contador-carrito').textContent = unidades;
    iconoCarrito.setAttribute('aria-label', `Ver carrito de compras, ${unidades} ${unidades === 1 ? 'producto' : 'productos'}`);
    document.getElementById('panel-unidades').textContent = `(${unidades})`;
    document.getElementById('panel-total').textContent = pesos.format(total);
    document.getElementById('panel-vacio').hidden = unidades !== 0;
    document.getElementById('vaciar-carrito').hidden = unidades === 0;
    listaPanel.replaceChildren();
    if (listaPedido) listaPedido.replaceChildren();
    carrito.forEach((cantidad, id) => {
        const producto = catalogo.get(id);
        listaPanel.append(crearFilaPanel(producto, cantidad));
        if (listaPedido) listaPedido.append(crearFilaPedido(producto, cantidad));
    });
    listaPanel.parentElement.scrollTop = scrollPanel;
    if (listaPedido) {
        document.getElementById('total-carrito').textContent = pesos.format(total);
        document.getElementById('carrito-vacio').hidden = unidades !== 0;
        listaPedido.closest('.table-responsive').hidden = unidades === 0;
        document.getElementById('domicilio-info').textContent = unidades === 0 ? '' :
            total > 30000 ? 'Domicilio gratis según la promoción publicada. Sujeto a confirmación.' : 'Costo de domicilio por confirmar con el negocio.';
        const botonPedido = document.querySelector('#form-pedido [type="submit"]');
        botonPedido.disabled = unidades === 0;
        document.getElementById('resumen-pedido').hidden = true; // Invalida cualquier borrador anterior.
    }
    if (listaActiva && accionActiva && idActivo) {
        const mismo = [...listaActiva.querySelectorAll('button')].find(b =>
            b.dataset.producto === idActivo && b.dataset.accion === accionActiva);
        const siguiente = mismo || listaActiva.querySelector('button') ||
            (panel.open ? panel.querySelector('.btn-cerrar') : document.querySelector('#carrito-vacio a'));
        siguiente?.focus({ preventScroll: true });
    }
}

function abrirCarrito() {
    if (panel.open) return;
    focoAnterior = document.activeElement;
    aviso.classList.remove('visible');
    aviso.textContent = '';
    panel.showModal();
    iconoCarrito.setAttribute('aria-expanded', 'true');
    document.body.classList.add('carrito-abierto');
}

function cerrarCarrito() {
    if (panel.open) panel.close();
}

// El enlace conserva su href como alternativa, y funciona con Enter/espacio como boton.
if (typeof panel.showModal === 'function') {
    iconoCarrito.setAttribute('role', 'button');
    iconoCarrito.setAttribute('aria-haspopup', 'dialog');
    iconoCarrito.setAttribute('aria-controls', panel.id);
    iconoCarrito.setAttribute('aria-expanded', 'false');
    iconoCarrito.addEventListener('click', evento => { evento.preventDefault(); abrirCarrito(); });
    iconoCarrito.addEventListener('keydown', evento => {
        if (evento.key === ' ') { evento.preventDefault(); abrirCarrito(); }
    });
}
panel.querySelector('.btn-cerrar').addEventListener('click', cerrarCarrito);
document.getElementById('seguir-comprando').addEventListener('click', cerrarCarrito);
// Clic en el fondo, no dentro del panel.
panel.addEventListener('click', evento => {
    if (evento.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (evento.clientX < rect.left || evento.clientX > rect.right || evento.clientY < rect.top || evento.clientY > rect.bottom) cerrarCarrito();
});
panel.addEventListener('close', () => {
    document.body.classList.remove('carrito-abierto');
    iconoCarrito.setAttribute('aria-expanded', 'false');
    estadoPanel.textContent = '';
    focoAnterior?.focus({ preventScroll: true });
});
document.getElementById('vaciar-carrito').addEventListener('click', () => {
    carrito.clear();
    guardarCarrito();
    actualizarCarrito();
    panel.querySelector('.btn-cerrar').focus();
    informar('Carrito vaciado.');
});

// Delegacion de eventos: un listener sirve para las 54 tarjetas, ofertas y filas dinamicas.
document.addEventListener('click', evento => {
    const boton = evento.target.closest('button');
    if (!boton) return;
    const tarjeta = boton.closest('.producto-card');
    if (tarjeta && (boton.matches('.btn-sumar') || boton.matches('.btn-restar'))) {
        const cantidad = tarjeta.querySelector('.cantidad');
        const diferencia = boton.matches('.btn-sumar') ? 1 : -1;
        cantidad.textContent = Math.max(1, Math.min(MAX_CANTIDAD, Number(cantidad.textContent) + diferencia));
        return;
    }
    if (boton.matches('.btn-agregar')) {
        const id = boton.closest('[data-id]')?.dataset.id;
        const cantidad = Number(tarjeta?.querySelector('.cantidad')?.textContent || 1);
        agregarProducto(id, cantidad);
        if (tarjeta) tarjeta.querySelector('.cantidad').textContent = '1';
        return;
    }
    const { accion, producto } = boton.dataset;
    if (accion === 'sumar') cambiarCantidad(producto, 1);
    if (accion === 'restar') cambiarCantidad(producto, -1);
    if (accion === 'eliminar') eliminarProducto(producto);
});

// Mantiene el carrito sincronizado si se abre el sitio en dos pestanas o se vuelve atras.
window.addEventListener('storage', evento => {
    if (evento.key === CLAVE_CARRITO || evento.key === null) {
        carrito = cargarCarrito();
        actualizarCarrito();
    }
});
window.addEventListener('pageshow', evento => {
    if (evento.persisted && almacenamientoDisponible) { carrito = cargarCarrito(); actualizarCarrito(); }
});

// Formularios: se aprovechan las restricciones HTML y se hacen visibles los errores.
function prepararValidacion(formulario) {
    if (!formulario) return;
    formulario.addEventListener('invalid', evento => evento.target.setAttribute('aria-invalid', 'true'), true);
    formulario.addEventListener('input', evento => {
        const campo = evento.target;
        if (campo.matches('textarea[required]')) {
            campo.setCustomValidity(campo.value.trim().length < campo.minLength ? 'Escribe un mensaje más largo.' : '');
        }
        if (campo.hasAttribute('aria-invalid')) {
            if (campo.validity.valid) campo.removeAttribute('aria-invalid');
            else campo.setAttribute('aria-invalid', 'true');
        }
    });
}
const formularioPedido = document.getElementById('form-pedido');
prepararValidacion(formularioPedido);
prepararValidacion(document.getElementById('form-contacto'));

if (formularioPedido) {
    formularioPedido.addEventListener('input', () => { document.getElementById('resumen-pedido').hidden = true; });
    formularioPedido.addEventListener('submit', evento => {
        evento.preventDefault();
        if (!formularioPedido.reportValidity() || !contarUnidades()) return;
        const datos = new FormData(formularioPedido);
        const productos = [...carrito].map(([id, cantidad]) => {
            const p = catalogo.get(id);
            return `- ${cantidad} x ${p.nombre}: ${pesos.format(p.precio * cantidad)}`;
        });
        const mensaje = [
            'Hola, El Granero. Quisiera realizar este pedido:', '', ...productos, '',
            `Total de productos: ${pesos.format(calcularTotal())}`,
            'Domicilio: por confirmar', '',
            `Nombre: ${datos.get('nombre').trim()}`,
            `Dirección: ${datos.get('direccion').trim()}`,
            `Teléfono: ${datos.get('telefono').trim()}`,
            `Pago: ${datos.get('metodo-pago') === 'nequi' ? 'Nequi' : 'Efectivo contra entrega'}`,
            `Observaciones: ${datos.get('notas').trim() || 'Ninguna'}`,
            '', '¿Me confirman disponibilidad y valor final?'
        ].join('\n');
        document.getElementById('texto-pedido').textContent = mensaje;
        // Numero tomado del contacto original. Verificarlo con el cliente antes de publicar.
        document.getElementById('enlace-pedido').href = 'https://wa.me/573115042515?text=' + encodeURIComponent(mensaje);
        document.getElementById('resumen-pedido').hidden = false;
        document.getElementById('titulo-resumen').focus();
    });
}
actualizarCarrito();
