# Informado · Estado

**Una página: dónde estamos.** Se lee al empezar cada sesión y se actualiza al cerrarla. Actualizado el 21/12/2026.

## Dónde estamos

- **Hito:** la arquitectura está cumplida (LCA). Falta que funcione para usuarios reales, medido con ellos (IOC), y antes de eso, una vuelta de diseño y un tiempo de uso de Nico (D-063).
- **Núcleo en producción desde el 20/12** (`informado-procesamiento` #7). Las palabras proponen los grupos; la sección, el país, la ficha del hecho y el significado frenan, y el juez (Qwen en Groq, con Gemma en Cloudflare de respaldo) decide las dudas. Sobre 50 casos: 95,9 % de notas bien, ningún asunto partido y vigencia del 100 %. Este sprint se cierra con lo que hay (D-063).
- **Titulador:** titula las 12 primeras historias de Hoy y rehace un título solo con un hecho nuevo (`informado-titulos`).
- **App:** el Póster es el diseño por defecto desde el 21/12, con los estilos A «Diario» y B «Cabecera» a elección en Ajustes.
- **Recolección por franjas:** de 9 a 20 cada 20 minutos los días hábiles, y más espaciado de noche y los fines de semana (`reloj/franjas.py`).
- **Workflows:** prendidos desde el 20/12. Las tareas programadas que se repiten (revisión diaria, calibración y errores reportados) están dadas de baja (D-061).

## Vuelta abierta

- **Vuelta 001 · Diseño: el slide de cada tema** (D-063, `vueltas/001-diseno.md`). Nico aprobó la ficha el 21/12. Va hasta el 26/12 y no usa cupo de modelos. El 21/12 se contaron los casos de H y del antetítulo (`vueltas/001-diseno-casos.md`), y faltan las maquetas.
- **Vuelta 002 · Diseño: el logo y la animación de entrada** (`vueltas/002-logo-entrada.md`, rama `vuelta-002-logo`). Nico aprobó la ficha el 21/12. Va hasta el 28/12 y no usa cupo de modelos. Son tres direcciones que salen de la gótica y la imprenta, sin la línea de pulso.
- Las pruebas del núcleo se cierran con lo que hay, en otra sesión de Nico.

## Lo próximo

Lo primero de `PENDIENTES.md`:
1. Vuelta de diseño.
2. Cerrar las pruebas del núcleo con lo que hay.
3. Método de trabajo: skills `/vuelta` y `/cierre` (el repo privado `nicoceijas/metodo` ya está).
4. Vuelta del banco de imágenes en duotono de dos tintas.
5. Vuelta del logo y la animación de entrada (`prompt-logo-entrada.md`).
6. Cuenta de Cloudflare para pruebas (la crea Nico).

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
