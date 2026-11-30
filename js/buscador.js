'use strict';

// En todas las paginas el formulario GET conduce al catalogo. En el catalogo,
// el filtro se aplica en tiempo real y las categorias son enlaces a sus secciones.
const campoBusqueda = document.getElementById('buscar');
const navegacionCategorias = document.getElementById('categorias');
if (navegacionCategorias) {
    const secciones = [...document.querySelectorAll('main section[id]')];
    const tarjetas = [...document.querySelectorAll('.producto-card')];
    const enlaces = [...navegacionCategorias.querySelectorAll('[data-categoria]')];
    const estadoBusqueda = document.getElementById('estado-busqueda');
    const sinResultados = document.getElementById('sin-resultados');

    // Permite buscar cafe/café y lacteos/lácteos indistintamente.
    const normalizar = texto => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    function filtrarProductos() {
        const consulta = normalizar(campoBusqueda.value);
        const palabras = consulta.split(/\s+/).filter(Boolean);
        let visibles = 0;
        tarjetas.forEach(tarjeta => {
            const nombre = tarjeta.querySelector('h3').textContent;
            const categoria = tarjeta.closest('section').querySelector('h2').textContent;
            const texto = normalizar(nombre + ' ' + categoria);
            const coincide = palabras.every(palabra => texto.includes(palabra));
            tarjeta.hidden = !coincide;
            if (coincide) visibles++;
        });
        secciones.forEach(seccion => {
            seccion.hidden = !seccion.querySelector('.producto-card:not([hidden])');
        });
        estadoBusqueda.textContent = consulta ? `${visibles} de ${tarjetas.length} productos encontrados.` : `${tarjetas.length} productos en el catálogo.`;
        sinResultados.hidden = visibles !== 0;
    }

    function actualizarCategoria() {
        const id = location.hash.slice(1);
        enlaces.forEach(enlace => {
            const activo = enlace.dataset.categoria === id || (enlace.dataset.categoria === 'todos' && (!id || id === 'categorias'));
            enlace.classList.toggle('activo', activo);
            if (activo) enlace.setAttribute('aria-current', 'location');
            else enlace.removeAttribute('aria-current');
        });
    }

    function actualizarConsultaURL() {
        const url = new URL(location.href);
        if (campoBusqueda.value.trim()) url.searchParams.set('q', campoBusqueda.value.trim());
        else url.searchParams.delete('q');
        history.replaceState(null, '', url);
    }

    campoBusqueda.value = new URLSearchParams(location.search).get('q')?.slice(0, 100) || '';
    campoBusqueda.addEventListener('input', () => { filtrarProductos(); actualizarConsultaURL(); });
    campoBusqueda.form.addEventListener('submit', evento => { evento.preventDefault(); filtrarProductos(); actualizarConsultaURL(); });
    enlaces.forEach(enlace => enlace.addEventListener('click', () => {
        // Si hay una busqueda, se limpia para que la categoria elegida sea visible.
        campoBusqueda.value = '';
        filtrarProductos();
        actualizarConsultaURL();
    }));
    window.addEventListener('hashchange', actualizarCategoria);
    filtrarProductos();
    actualizarCategoria();
}
