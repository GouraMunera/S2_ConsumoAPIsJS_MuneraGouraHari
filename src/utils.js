(function (app) {
  "use strict";
  const normalizar = (valor) =>
    String(valor)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("es");
  // Función pura: crea una estructura nueva y no cambia la respuesta recibida.
  function transformar(datos) {
    if (!Array.isArray(datos))
      throw new Error("La API devolvió una estructura inesperada.");
    return datos.map((dato) => {
      if (
        !dato ||
        typeof dato !== "object" ||
        !Number.isInteger(dato.id) ||
        typeof dato.name !== "string" ||
        !dato.name.trim() ||
        typeof dato.email !== "string"
      )
        throw new Error("La API contiene un usuario con datos incompletos.");
      const { address = {}, company = {}, ...usuario } = dato;
      return {
        id: usuario.id,
        nombre: usuario.name.trim(),
        correo: usuario.email,
        ciudad: typeof address?.city === "string" ? address.city : "Sin ciudad",
        empresa:
          typeof company?.name === "string" ? company.name : "Sin empresa",
      };
    });
  }
  function filtrar(datos, { texto = "", ciudad = "", orden = "asc" } = {}) {
    const termino = normalizar(texto.trim());
    const visibles = datos.filter(
      ({ nombre, correo, empresa, ciudad: localidad }) =>
        (!ciudad || localidad === ciudad) &&
        normalizar([nombre, correo, empresa].join(" ")).includes(termino),
    );
    return [...visibles].sort(
      (a, b) =>
        (orden === "desc" ? -1 : 1) * a.nombre.localeCompare(b.nombre, "es"),
    );
  }
  const ciudades = (datos) =>
    [...new Set(datos.map(({ ciudad }) => ciudad))].sort((a, b) =>
      a.localeCompare(b, "es"),
    );
  const resumir = (datos) =>
    datos.reduce(
      (res, usuario) => ({
        ...res,
        total: res.total + 1,
        ciudades: res.ciudades.includes(usuario.ciudad)
          ? res.ciudades
          : [...res.ciudades, usuario.ciudad],
      }),
      { total: 0, ciudades: [] },
    );
  app.utils = { transformar, filtrar, ciudades, resumir };
})((globalThis.Directorio = globalThis.Directorio || {}));
