document.addEventListener("DOMContentLoaded", () => {
  const btnSubir = document.getElementById("btn-subir");
  if (!btnSubir) return;

  const obtenerScroll = () => {
    return window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
  };

  const controlarVisibilidad = () => {
    // Bajamos el umbral a 150px para que en pantallas pequeñas aparezca rápido
    if (obtenerScroll() > 150) {
      btnSubir.classList.add("visible");
    } else {
      btnSubir.classList.remove("visible");
    }
  };

  btnSubir.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
    // Respaldo para navegadores móviles antiguos
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  });

  window.addEventListener("scroll", controlarVisibilidad, { passive: true });
  document.addEventListener("scroll", controlarVisibilidad, { passive: true });
  controlarVisibilidad();
});
