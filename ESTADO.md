# Informado · Estado

**Una página: dónde estamos.** Se lee al empezar cada sesión y se actualiza al cerrarla. Actualizado el 22/12/2026 (vuelta 005).

## Dónde estamos

- **Hito:** la arquitectura está cumplida (LCA). Falta que funcione para usuarios reales, medido con ellos (IOC), y antes de eso, una vuelta de diseño y un tiempo de uso de Nico (D-063).
- **Núcleo en producción desde el 20/12** (`informado-procesamiento` #7). Las palabras proponen los grupos; la sección, el país, la ficha del hecho y el significado frenan, y el juez (Qwen en Groq, con Gemma en Cloudflare de respaldo) decide las dudas. Sobre 50 casos: 95,9 % de notas bien, ningún asunto partido y vigencia del 100 %. Este sprint se cierra con lo que hay (D-063).
- **Titulador:** titula las 12 primeras historias de Hoy y rehace un título solo con un hecho nuevo (`informado-titulos`).
- **App:** el Póster es el diseño por defecto desde el 21/12, con los estilos A «Diario» y B «Cabecera» a elección en Ajustes. Desde el 22/12, el estilo B tiene lo decidido en las vueltas 001 y 002, para todos (D-073): el slide del tema nuevo, con el sello y la cifra a sangre, «Leer más» con la barra de abajo, la marca «informado» con la «i» en dos tintas, los íconos nuevos y la entrada en la que la «i» viaja a la palabra.
- **Recolección por franjas:** de 9 a 20 cada 20 minutos los días hábiles, y más espaciado de noche y los fines de semana (`reloj/franjas.py`).
- **Workflows:** prendidos desde el 20/12. Las tareas programadas que se repiten (revisión diaria, calibración y errores reportados) están dadas de baja (D-061).

## Vuelta abierta

- **Vuelta 004 · Informado habla de ahora** (`vueltas/004-informado-habla-de-ahora.md`, D-080, en prueba): los temas se arman con 3 días y Hoy se ordena por vigencia, con lo que ya aconteció pesando menos. Va antes que el cierre de la vuelta de diseño. Nico mergeó los dos pull requests el 22/12 a las 12:35 (`informado#98` e `informado-procesamiento#8`). Desde la publicación de las 12:37 la app muestra el orden nuevo. Ahora Nico la usa para ver si cumple.
- **Vuelta 005 · Qué se habla ahora** (`vueltas/005-que-se-habla-ahora.md`, solo medición): compara el orden de D-080 con la propuesta de Nico (se habla ahora, en tapa ahora, inminente) y sus partes, sin IA, en 47 momentos. Ninguna variante cumple el éxito, así que por la regla de la vuelta se queda D-080. Falta que Nico decida (`PENDIENTES.md`, punto 1).
- **Vuelta 001 · Diseño: el slide de cada tema** (`vueltas/001-diseno.md`): las decisiones D-064 a D-068 están en la app desde el 22/12 (D-073). «Lo último» saltea las notas de servicio del tiempo (D-077). Falta la prueba del vistazo, que Nico hace en los próximos días usando la app. El antetítulo se descartó (D-079). Las fotos en duotono (D-069) esperan el banco de imágenes.
- **Vuelta 002 · Logo y animación de entrada** (`vueltas/002-logo-entrada.md`): se cerró el 22/12 y pasó a producción (D-070 a D-073).
- **Vuelta 003 · Afuera «Lo que casi nadie contó»** (`vueltas/003-sin-lo-que-casi-nadie-conto.md`, D-075): se cerró el 22/12 y pasó a producción. Para Nico es la última vuelta de diseño antes de volver a arquitectura.
- Las pruebas del núcleo se cierran con lo que hay, en otra sesión de Nico.

## Lo próximo

Lo primero de `PENDIENTES.md`:
1. La vuelta 004: temas de 3 días y orden por vigencia (D-080), con los números de la vuelta 005 para decidir.
2. Cerrar la vuelta de diseño: la prueba del vistazo.
3. Cerrar las pruebas del núcleo con lo que hay.
4. Método de trabajo: skills `/vuelta` y `/cierre` (el repo privado `nicoceijas/metodo` ya está).
5. Vuelta del banco de imágenes en duotono de dos tintas.
6. Cuenta de Cloudflare para pruebas (la crea Nico).
7. Para decidir: los dos criterios de D-073 (el sello y la cifra).

## Alarmas y reportes

- Las alarmas «cadena de temas» y «servicios» no tienen issues abiertos (la última se cerró sola el 20/12).
- Hay 41 issues abiertos, casi todos reportes del 18/12, que Nico trabaja en otra sesión.

## Dónde está cada cosa

| Para… | Leé |
|---|---|
| Reglas de trabajo | `CLAUDE.md` |
| Qué sigue | `PENDIENTES.md` |
| Por qué se decidió algo | `DECISIONES.md` |
| Qué se hizo y cómo se deshace | `BITACORA.md` |
| La vuelta en curso | `vueltas/` |
| Producto, arquitectura y operación | `PRODUCTO.md`, `ARQUITECTURA.md` y `MAPA.md` |
| El estado viejo (hasta el 21/12) | `ESTADO-LEGACY.md`, con `grep` |
