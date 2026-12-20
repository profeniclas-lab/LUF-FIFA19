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

## Verificación 0.4
La migración desde el motor 0.3, con una temporada archivada, 37 fechas cerradas y marcadores provisionales de la fecha 38, reprodujo la partida, estadísticas, divisiones, ganadores de copa y cruces abiertos. Las pruebas de Node verifican cuatro temporadas y 325 partidos adicionales, totales históricos, títulos y rechazo de un archivo truncado. En Chrome se prueba la persistencia en IndexedDB, carga de una imagen local y las vistas estadísticas. Drive se prueba con respuestas simuladas, sin cuenta real. Se comprobaron 651 identificadores y 651 URL únicas con ruta PNG concordante. La disponibilidad en línea de cada imagen depende del proveedor.

### Equilibrio
Ejecutar node equilibrio.cjs para reproducir Equilibrio.csv. Una trayectoria de 100 temporadas, semilla 190651, con las reglas vigentes, sin intervenciones manuales ni clásicos personalizados. Se compararon las mismas temporadas con el motor previo al archivo de marcadores. Los resultados deportivos de los cinco cortes coincidieron. Se comprobaron 32.600 encuentros y 240 ascensos y 240 descensos en cada renovación, participantes sin doble asignación por fecha, puntos y límites de global y ánimo.

El global medio pasó de 69,27 al final de T1 a 75,83 en T100. El máximo en el último corte fue 87,40. La media aumentó 6,56 puntos. Los premios y castigos asimétricos pueden contribuir al incremento. Ningún club terminó en 99 en los cinco cortes. Una trayectoria no determina la distribución de otras partidas ni descarta saturación futura. Se mantuvieron las reglas aprobadas. Recomendación para otra ronda de calibración: contrastar semillas independientes y comparar la dispersión por división.

La última columna mide longitud JSON en caracteres antes de renovar, no bytes en disco. A T100 superó 16 millones de caracteres. Por eso los respaldos de Drive usan una sesión de carga para archivos grandes y el guardado local puede pasar a IndexedDB.

## Versión 0.5 · Escudos y favoritos
Chrome prueba la selección de 100 clubes adicionales sin recrear la tabla, la posición del desplazamiento en Clubes y Escudos, la vista de favoritos, una imagen PNG de prueba de 512 × 512 superior a 120 KB, la comparación byte a byte, la persistencia al recargar y la eliminación individual. El archivo de prueba se genera en memoria. No se emplearon imágenes personales del usuario.

En IndexedDB la partida y cada escudo se escriben en la misma transacción. Se reutilizan los registros de imagen sin cambios. Las copias JSON continúan siendo autónomas y se aceptan archivos anteriores. Se comparó el estado migrado desde la versión 0.4 en la fecha 38 de la segunda temporada, con los mismos resultados, estadísticas, cruces y divisiones.

## Versión 0.6 · Hoja 8 y suplemento de Atlético Madrid

Se verificaron 651 filas y 651 IDs FIFA únicos. Había 650 enlaces distintos en la hoja. La URL de Montréal estaba duplicada y faltaba 1687.png. Se resolvieron las cuatro filas finales por nombre de archivo. Se respetó 2000152066 para Montréal, presente en la lista de variantes. El enlace adicional 1687.png corresponde a Atlético Madrid. Los otros tres números de archivo son 1907 para LA Galaxy, 2000152066 para CF Montréal y 429 para Deportes Tolima.

Las pruebas locales comparan el CSV con el catálogo incluido en el HTML, comprueban coincidencia de ID FIFA, nombre e ID FM, unicidad de las URL y activación de la ruta de respaldo. Se migró una partida de la 0.5 con una temporada completa y 37 fechas cerradas en la siguiente sin cambios en los resultados ni en la clasificación. La prueba de navegador usa imágenes simuladas para aislar la interfaz. La comprobación externa de archivos utiliza comprobar_escudos.py y no determina si el dibujo es el históricamente correcto.

## Versión 0.7
Las pruebas con Node incluyen 120 favoritos, restauración de reservas, simulación parcial, bloqueo del cierre, reemplazo manual, igualdad entre puntos y puestos proyectados y definitivos, reserva de copa, gráficos y sugerencias con antecedentes controlados. Una partida creada por la 0.6 en la fecha 38 de la segunda temporada se recuperó sin cambios de estado, estadísticas, divisiones, ganadores de copa ni cruces abiertos. Los archivos de clubes y escudos siguen sin cambios. El navegador prueba Inicio, recarga de reservas, vista provisional y oficial, calendario con 101 favoritos y selección de un encuentro futuro, además de las pruebas de las versiones anteriores.

## Versión 0.8

Se probó la central con 651 favoritos. Se comprobaron 240 puestos de ascenso y 240 de descenso, la primera y la última división, el libre de primera, el descanso de la jornada 20 y la copa. Los ensayos cubren los marcadores provisionales, la secuencia G-E-G-G-P, el corte de pronósticos de las jornadas 5 y 10, la restauración del color de ficha y el final de temporada. La prueba de navegador incluye 101 favoritos, búsqueda, ancho de 390 píxeles y apertura de un encuentro en el calendario. La partida de prueba de la versión 0.7 mantiene estado, estadísticas, divisiones, clasificados y cruces en la fecha 38 de la temporada 2.

## Versión 0.9

El cliente web coincide con general-drive.js de ESTUDO-INTEGRADO. No se cambió el repositorio de estudios. Se comprobó la migración desde 0.8 en la fecha 38 de la segunda temporada y el recordatorio de jornadas 5 y 10 con una ronda de copa intermedia. Las pruebas de navegador simulan OAuth y Drive, comprueban la creación y reutilización de carpeta, guardado, filtrado, restauración, rechazo de datos inválidos y desconexión. La autorización de Google y la escritura real en la cuenta requieren interacción del titular.

## Versión 1.0

Se verificó el mínimo con 99 clubes y se completaron ediciones con 100, 101, 103, 108 y 121. Se comprobaron partidos únicos, clasificación de 16 equipos, cuatro eliminatorias con penales, participantes fijos, ajustes de ambos signos en los umbrales y empate de 0,375. Se intercaló la liga y se compararon las estadísticas tras restaurar. Se comprobó también la compatibilidad con una partida de la versión 0.9 en la segunda temporada. Las pruebas usan favoritos sintéticos y no requieren datos de la cuenta.

## Versión 1.1

Se comprobaron los dos sentidos del ajuste, la victoria del favorito, los empates y los límites de 7, 10, 20, 30 y 40 con precisión de milésimas. Las fechas ya cerradas sin marca conservan la escala anterior. Las nuevas se guardan con la escala 2. Se restauró un torneo iniciado en 1.0 e intercalado con la liga, se completó con las reglas de 1.1 y se verificó la igualdad de los resultados, estadísticas, ajustes y campeón tras la recarga.

## Versión 1.2

Se resolvieron 102 pares únicos de los 105 propuestos por coincidencia exacta con el catálogo. No se alteró el orden de los 651 identificadores. Las etiquetas de país se ajustan al mostrar la ficha. Se comprobaron seis victorias seguidas, derrotas por distintos márgenes, corte por empate, boletines sin filtro de favoritos y récords estrictos. Las pruebas de temporada verifican 78 partidos diferentes, 12 por campeón, restauración de la tabla y renovación. Se probó la migración desde 1.1 y la restauración tras intercalar las cuatro competiciones. Equilibrio.csv conserva la simulación histórica anterior a la Liga de Campeones.

## Versión 1.3

Se ensayó el paso de la versión 1.2 con liga, copa, Favoritos y Campeones ya iniciados, respetando estadísticas y ajustes anteriores. Las pruebas cubren el orden efectivo de cierre, aplazamiento de liga por tres fechas, grupos y Campeones, reconstrucción de los marcadores y bloqueo de octavos hasta completar los grupos. Se verificaron la mitad de variación de ánimo en Favoritos y su exclusión de la racha. La copia de usuario utilizada en la prueba local queda fuera del repositorio.

## Versión 1.4

Menú organizado por tareas con 25 destinos únicos. Las pruebas de interfaz comprueban el desplazamiento independiente, la posición de Backup general, los accesos móviles, la selección de una sección del menú desplegable, el cierre con Escape y el contador de reservas. Se conserva el formato de las partidas de la versión 1.3.
