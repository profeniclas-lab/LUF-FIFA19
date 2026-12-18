# Auditoría de la primera entrega
Fuente del usuario · FIFA TORNEIO 2 - Hoja 7(1).csv
SHA-256 de la entrada · d3e5170e856167723f53c83edf5160eb50771c9975bc5b34865ebee5a1ff342f

651 filas de datos tras dos filas iniciales. Cuatro campos presentes en cada registro. 651 nombres únicos sin distinguir mayúsculas, 651 IDs numéricos distintos extraídos de los enlaces PNG. Ninguna inversión en el orden por global. Los doce cortes entre divisiones tienen empates. Se usó la fila fuente como desempate. Los enlaces se preservan en Clubes.csv. La prueba de acceso al escudo 241 agotó el tiempo de espera. La disponibilidad remota queda sin certificar.

26 etiquetas originales. Se señalaron para revisión 26 entradas bajo Grecia, entre ellas FC Basel 1893 y Shanghai Port. Los siete registros de Mundo se conservaron como categoría agregada. No se verificó individualmente la nacionalidad de los demás clubes ni se alteró la etiqueta de origen.

| División | Clubes | Global | Partidos |
|---|---:|---|---:|
| 1 | 51 | 86–77 | 2550 |
| 2 | 50 | 77–74 | 2450 |
| 3 | 50 | 74–72 | 2450 |
| 4 | 50 | 72–71 | 2450 |
| 5 | 50 | 71–70 | 2450 |
| 6 | 50 | 70–69 | 2450 |
| 7 | 50 | 69–68 | 2450 |
| 8 | 50 | 68–67 | 2450 |
| 9 | 50 | 67–66 | 2450 |
| 10 | 50 | 66–65 | 2450 |
| 11 | 50 | 65–64 | 2450 |
| 12 | 50 | 64–63 | 2450 |
| 13 | 50 | 63–54 | 2450 |

## Verificación reproducible
Ejecutar node pruebas.cjs desde esta carpeta. La prueba utiliza el motor incluido en el HTML con controles simulados en Node. Comprueba un 4–0 manual preservado tras simular y recargar, puntaje 5–0, cruces de ida y vuelta sin repetición, ausencia de doble participación en cada fecha, preliminar, penales, límites de ánimo y global, cantidades por equipo, puntos, clasificación, campeón y reconstrucción de la partida completa desde JSON. Resultado esperado de los tres primeros contadores · 31950, 650, 32600. El cuarto indica el tamaño variable del JSON en caracteres.

Alcance de la validación · prueba lógica de una temporada. No se pudo probar visualmente en Chromium por ausencia del ejecutable. No se comprobó publicación en GitHub Pages ni persistencia en navegadores reales.

## Ampliación 0.2
Prueba lógica de cuatro temporadas consecutivas, con recarga de copias, verificación de ascensos y descensos, título en primera, ascenso del campeón de segunda, ánimo, rivalidades y palmarés. La prueba inicia la quinta temporada. No es una calibración estadística del motor. La compatibilidad con el formato anterior se mantiene para la primera temporada. Las partidas con archivos históricos o cambios de rivalidad requieren 0.2.

## Versión 0.3
Las pruebas del motor cubren las cuatro temporadas y la entrada en la quinta, un partido manual controlando al visitante, la reconstrucción de la serie del gráfico, noticias, fichas y la lectura del formato 0.2. La prueba de navegador usa Chrome con Playwright, comprueba la navegación y una pantalla de 390 píxeles en Qué jugar, carga un resultado manual, recarga la partida y consulta Mi carrera. Bloquea las imágenes externas para verificar el funcionamiento sin red. No certifica la disponibilidad de los 651 escudos.

En GitHub Actions, el trabajo pagina compara el contenido de la URL pública con index.html. En desarrollo es normal que el sitio tenga la versión anterior. Revisar el mensaje de comparación en main para confirmar la publicación.

Se probó también la migración con una partida generada por el motor 0.2, con primera temporada archivada y 37 fechas cerradas en la segunda. Coincidieron la partida, las estadísticas, las divisiones, los clasificados de copa y los cruces de la fecha abierta.
