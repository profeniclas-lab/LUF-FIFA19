# LUF 2.10.1 — Selecciones y noticias

## Datos y presentación

- Ficha del jugador: se añade Naciones a la tabla de rendimiento de la temporada y una fila de selección por temporada a la tabla de trayectoria. Los minutos, goles, asistencias, tarjetas, notas y vallas invictas proceden de `lun24.players` y de sus archivos. No se imputa un OVR histórico de selección inexistente. Entre temporadas no se muestra como actual el año internacional ya cerrado. La selección deportiva y la nacionalidad de origen se distinguen como antes.
- Mis clubes: tabla única de convocados vigentes, por club y global, visible tanto en tarjetas como en tabla. También se puede consultar la convocatoria del club en su ficha, plantel y Dirección. No se añade un filtro de convocados en la búsqueda o el plantel. Estadísticas de jugadores permite restringir el conjunto a los clubes administrados.
- Las banderas reutilizan exactamente el recurso FIFA que ya utilizaba `paisLink24`. Los escudos conservan el estilo sin fondo ni marco individual.
- Noticias incluye una pestaña Selecciones, con las dos tablas solicitadas y acceso a las fechas. La convocatoria se captura al producirse; el rendimiento se captura al cerrar la fecha internacional. Incluye los jugadores de Mis clubes convocados y los que realmente entraron como reemplazos; los convocados sin minutos o en descanso se distinguen. El club no cambia retroactivamente cuando el jugador es transferido o se modifica Mis clubes.
- El nuevo registro opcional `lun24.news211` conserva hasta 100 publicaciones de selección en conjunto (convocatorias y fechas). Las estadísticas nacionales históricas originales se conservan íntegramente. Las convocatorias anteriores pueden consultarse como lista vigente, no como noticias históricas con club de aquel momento. No se inventan actuaciones de fechas antiguas ni actas no conservadas. Las actas de selecciones de temporadas anteriores no existían en el archivo de la versión anterior.
- Noticias de jugadores: unión y deduplicación de categorías, mezcla determinista por bloques semanales (recientes primero); sin filtros ni recuadros en los nombres. No se usa el azar del simulador para ordenar las noticias. 
- En los resultados seguidos, Inicio y resúmenes de fecha, el marcador abre un diálogo con las actas exactas guardadas. Se respetan la temporada, torneo, identificadores, rival, lado, marcador y penales. Cuando solo hay un acta o ya no se conserva ninguna, se indica sin fabricar información.

## Compatibilidad

Sin migración destructiva, modificación de las fórmulas de calificación, reglas deportivas, financieras o de mercado ni cambios en la clave de guardado. Una partida anterior sin el registro de noticias se carga sin crearlo. Las noticias nuevas se producen solamente en los puntos de convocatoria y de cierre ya existentes. El formato de backup original admite la propiedad opcional y la valida al restaurar.

## Homologación

- `node v2/fase2101.cjs`: prueba de carga de la copia anterior sin cambios, convocatorias, actas, incluidos reemplazos, noticias sin duplicados, estabilidad de snapshots, estadísticas de trayectoria y persistencia.
- `python v2/fase2101_browser.py`: navegación, banderas del recurso FIFA, enlaces sin bordes, tablas, acceso a actas, ausencia de filtro en plantel, pantalla móvil y persistencia.
- Ambas pruebas se incluyen en la suite existente y se mantienen las pruebas históricas, actualizando las expectativas de interfaz que cambiaron expresamente.
