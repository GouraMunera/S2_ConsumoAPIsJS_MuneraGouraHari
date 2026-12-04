# Directorio de usuarios

**Estudiante:** Goura Hari Munera Hernández  
**Curso:** JavaScript Avanzado y Frameworks Frontend, semana 2

## Funcionalidad
Consulta usuarios de prueba de una API externa real y permite buscar por nombre, correo o empresa, filtrar por ciudad y ordenar por nombre. Muestra usuarios visibles, total y ciudades. Los datos son ficticios proporcionados por el servicio; no se generan en la aplicación.

API: https://jsonplaceholder.typicode.com/users  
Documentación: https://jsonplaceholder.typicode.com/  
Aplicación publicada: https://goura-s2-directorio-usuarios.namastecocoil.chatgpt.site/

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
- evidencias/comparacion-dom.json: comparación reproducible del renderizado antes y después.
- capturas/: consulta real y búsqueda en navegador.

## Flujo de datos
Cargar usuarios → fetch GET a la API → comprobar response.ok → leer JSON → validar y seleccionar campos con destructuración → crear objetos nuevos con map → filtrar y ordenar una copia → construir filas con textContent → actualizar tabla y resumen. Los scripts usan defer en orden utils, api, ui y main, separando sus variables dentro de funciones y exponiendo solo sus funciones públicas.

Las funciones de procesamiento no mutan la respuesta. Se utilizan destructuración, rest y spread; filter busca y selecciona, map transforma y reduce resume. La búsqueda y los filtros trabajan sobre los datos ya obtenidos, sin repetir solicitudes.

## Errores y estados
Se muestran carga, éxito, ausencia de resultados y errores legibles. Se controlan fallos HTTP, red, timeout de 10 segundos, JSON inválido y datos con estructura inesperada. El botón se deshabilita durante la consulta y se restaura en finally. Si falla una recarga, se conservan los datos anteriores y se avisa que no están actualizados. Una respuesta vacía se muestra sin inventar usuarios.

## Pruebas y límites
Ocho pruebas automatizadas aprobadas en Node.js con jsdom 26.1.0: transformación sin mutación, filtros, ordenación, resumen, errores HTTP/JSON/estructura, lista vacía, red, timeout, interfaz, reutilización de filas y atributos de accesibilidad. Los fallos de red en pruebas son controlados para hacerlas reproducibles. Se verificó además la consulta real en Chrome: diez usuarios cargados y búsqueda/filtro funcionando. Los servicios externos pueden cambiar o estar temporalmente indisponibles.

## Diagnóstico y mejoras de la misma aplicación
La rama `antes` conserva la versión funcional inicial de este directorio y `main` contiene las mejoras. La tabla se reconstruía al buscar u ordenar; ahora conserva las filas por identificador y las renueva al consultar datos nuevos. El resumen pasó de crear copias sucesivas del arreglo de ciudades a usar un conjunto; las opciones de ciudades se calculan una vez. El resumen anuncia cambios y la tabla desplazable se puede enfocar con teclado. En el escenario controlado de 200 usuarios filtrados a 100, se creaban 100 filas nuevas antes y 0 después. Es una cuenta de nodos en jsdom, no una medida de velocidad de la página.

Comparación: https://github.com/GouraMunera/S2_ConsumoAPIsJS_MuneraGouraHari/compare/antes...main

## GitHub
Repositorio: https://github.com/GouraMunera/S2_ConsumoAPIsJS_MuneraGouraHari

El historial de publicación separa documentación, interfaz, lógica y pruebas/evidencias.
