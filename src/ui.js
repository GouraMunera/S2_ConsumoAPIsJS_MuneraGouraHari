(function (app) {
  "use strict";
  const id = (nombre) => document.getElementById(nombre);
  const el = {
    cargar: id("cargar"),
    buscar: id("buscar"),
    ciudad: id("ciudad"),
    orden: id("orden"),
    filas: id("filas"),
    tabla: id("tabla"),
  };
  const filasPorId = new Map();
  function mensaje(texto, tipo = "info") {
    id("mensaje").textContent = texto;
    id("mensaje").dataset.tipo = tipo;
  }
  function cargando(valor) {
    el.cargar.disabled = valor;
    el.cargar.textContent = valor ? "Cargando…" : "Cargar usuarios";
    el.tabla.setAttribute("aria-busy", String(valor));
  }
  function opciones(datos) {
    const seleccion = el.ciudad.value;
    filasPorId.clear();
    el.ciudad.replaceChildren(new Option("Todas", ""));
    const ciudades = app.utils.ciudades(datos);
    ciudades.forEach((nombre) => el.ciudad.append(new Option(nombre, nombre)));
    if (ciudades.includes(seleccion))
      el.ciudad.value = seleccion;
    [el.buscar, el.ciudad, el.orden].forEach(
      (control) => (control.disabled = false),
    );
  }
  function fila(usuario) {
    const tr = document.createElement("tr");
    [usuario.nombre, usuario.correo, usuario.ciudad, usuario.empresa].forEach(
      (valor) => {
        const td = document.createElement("td");
        td.textContent = valor;
        tr.append(td);
      },
    );
    return tr;
  }
  function renderizar(visibles, todos, cargado) {
    const fragmento = document.createDocumentFragment();
    visibles.forEach((usuario) => {
      if (!filasPorId.has(usuario.id)) filasPorId.set(usuario.id, fila(usuario));
      fragmento.append(filasPorId.get(usuario.id));
    });
    el.filas.replaceChildren(fragmento);
    const resumen = app.utils.resumir(todos);
    id("resumen").textContent =
      visibles.length +
      (visibles.length === 1 ? " usuario mostrado de " : " usuarios mostrados de ") +
      resumen.total +
      "; " +
      resumen.ciudades.length +
      " ciudades.";
    id("vacio").hidden = visibles.length > 0;
    id("vacio").textContent = !cargado
      ? "Todavía no se han cargado datos."
      : todos.length
        ? "No hay coincidencias con los filtros."
        : "La API devolvió una lista vacía.";
  }
  app.ui = { el, mensaje, cargando, opciones, renderizar };
})((globalThis.Directorio = globalThis.Directorio || {}));
