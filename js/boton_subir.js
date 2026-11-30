document.addEventListener("DOMContentLoaded", () => {
  const btnSubir = document.getElementById("btn-subir");
  if (!btnSubir) return;

  const controlarVisibilidad = () => {
    if (window.scrollY > 250) {
      btnSubir.classList.add("visible");
    } else {
      btnSubir.classList.remove("visible");
    }
  };

  btnSubir.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  window.addEventListener("scroll", controlarVisibilidad, { passive: true });
  controlarVisibilidad();
});