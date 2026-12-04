# Directorio de usuarios

**Estudiante:** Goura Hari Munera Hernández  
**Curso:** JavaScript Avanzado y Frameworks Frontend, semana 2

## Funcionalidad
Consulta usuarios de prueba de una API externa real y permite buscar por nombre, correo o empresa, filtrar por ciudad y ordenar por nombre. Muestra usuarios visibles, total y ciudades. Los datos son ficticios proporcionados por el servicio; no se generan en la aplicación.

API: https://jsonplaceholder.typicode.com/users  
Documentación: https://jsonplaceholder.typicode.com/  
Aplicación publicada: https://goura-s2-consulta-y-compras.namastecocoil.chatgpt.site/

## Ejecutar
Extraer todo el ZIP y abrir index.html. Requiere internet para consultar la API. También se puede usar Live Server. No necesita instalar paquetes para usarla. Para las pruebas, con Node.js instalado: `npm ci` y `npm test`.

## Estructura
- index.html: controles y tabla.
- assets/css/style.css: estilos adaptables.
- src/main.js: inicialización y eventos.
- src/api.js: fetch, async/await, timeout y errores.
- src/utils.js: transformación, filtros, ordenación y resumen.
- src/ui.js: construcción y actualización del DOM.
- tests/directorio.test.cjs: pruebas automatizadas.
- evidencias/pruebas.log: salida real de las pruebas.
- capturas/: consulta real y búsqueda en navegador.

## Flujo de datos
Cargar usuarios → fetch GET a la API → comprobar response.ok → leer JSON → validar y seleccionar campos con destructuración → crear objetos nuevos con map → filtrar y ordenar una copia → construir filas con textContent → actualizar tabla y resumen. Los scripts usan defer en orden utils, api, ui y main, separando sus variables dentro de funciones y exponiendo solo sus funciones públicas.

Las funciones de procesamiento no mutan la respuesta. Se utilizan destructuración, rest y spread; filter busca y selecciona, map transforma y reduce resume. La búsqueda y los filtros trabajan sobre los datos ya obtenidos, sin repetir solicitudes.

## Errores y estados
Se muestran carga, éxito, ausencia de resultados y errores legibles. Se controlan fallos HTTP, red, timeout de 10 segundos, JSON inválido y datos con estructura inesperada. El botón se deshabilita durante la consulta y se restaura en finally. Si falla una recarga, se conservan los datos anteriores y se avisa que no están actualizados. Una respuesta vacía se muestra sin inventar usuarios.

## Pruebas y límites
Cinco pruebas automatizadas aprobadas en Node.js con jsdom 26.1.0: transformación sin mutación, filtros, ordenación, resumen, errores HTTP/JSON/estructura, lista vacía, red, timeout y comportamiento de la interfaz. Los fallos de red en pruebas son controlados para hacerlas reproducibles. Se verificó además la consulta real en Chrome: diez usuarios cargados y búsqueda/filtro funcionando. Los servicios externos pueden cambiar o estar temporalmente indisponibles.

## GitHub
Repositorio: https://github.com/GouraMunera/S2_ConsumoAPIsJS_MuneraGouraHari

El historial de publicación separa documentación, interfaz, lógica y pruebas/evidencias.
