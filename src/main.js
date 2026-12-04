(function (app) {
  "use strict";
  const { el, mensaje, cargando, opciones, renderizar } = app.ui;
  let usuarios = [];
  let consultado = false;
  function actualizar() {
    renderizar(
      app.utils.filtrar(usuarios, {
        texto: el.buscar.value,
        ciudad: el.ciudad.value,
        orden: el.orden.value,
      }),
      usuarios,
      consultado,
    );
  }
  el.cargar.addEventListener("click", async () => {
    cargando(true);
    mensaje("Consultando la API…");
    try {
      usuarios = await app.api.cargarUsuarios();
      consultado = true;
      opciones(usuarios);
      actualizar();
      mensaje(
        usuarios.length
          ? "Datos cargados correctamente: " + usuarios.length + " usuarios."
          : "La consulta terminó; la API no contiene usuarios.",
        "exito",
      );
    } catch (error) {
      mensaje(
        error.message +
          (consultado && usuarios.length
            ? " Se conservan los datos de la última consulta correcta."
            : ""),
        "error",
      );
    } finally {
      cargando(false);
    }
  });
  el.buscar.addEventListener("input", actualizar);
  el.ciudad.addEventListener("change", actualizar);
  el.orden.addEventListener("change", actualizar);
  actualizar();
})(globalThis.Directorio);
