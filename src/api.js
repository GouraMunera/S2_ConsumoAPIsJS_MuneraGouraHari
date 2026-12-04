(function (app) {
  "use strict";
  const URL_API = "https://jsonplaceholder.typicode.com/users";
  // Se inyecta fetch solo para poder probar respuestas excepcionales sin depender de la red.
  async function cargarUsuarios({
    solicitar = globalThis.fetch,
    espera = 10000,
  } = {}) {
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), espera);
    try {
      const respuesta = await solicitar(URL_API, { signal: control.signal });
      if (!respuesta.ok)
        throw new Error(
          "La API respondió con un error HTTP " + respuesta.status + ".",
        );
      let datos;
      try {
        datos = await respuesta.json();
      } catch {
        throw new Error("La API no devolvió un JSON válido.");
      }
      return app.utils.transformar(datos);
    } catch (error) {
      if (error.name === "AbortError")
        throw new Error("La consulta tardó demasiado. Volvé a intentarlo.");
      if (error instanceof TypeError)
        throw new Error(
          "No se pudo conectar con la API. Revisá internet y volvé a intentar.",
        );
      throw error;
    } finally {
      clearTimeout(temporizador);
    }
  }
  app.api = { cargarUsuarios, URL_API };
})((globalThis.Directorio = globalThis.Directorio || {}));
