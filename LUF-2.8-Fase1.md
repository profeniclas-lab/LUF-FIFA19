# LUF 2.8 · Fase 1 — versión 2.8.1

## Reiniciar con las preferencias intactas

1. Abrí la versión actualizada en el mismo navegador y origen en que jugabas.
2. En **Backup general**, descargá **Exportar favoritos y Mis clubes**. El archivo `LUF-favoritos-y-mis-clubes.json` usa IDs FIFA estables para ambas listas independientes.
3. Elegí **Reiniciar conservando favoritos y Mis clubes**. Descargá la copia completa, comprobala y confirmá el reinicio. No se reinicia automáticamente.
4. Elegí la inscripción de Favoritos y comenzá la temporada. La lista personal de favoritos y la de Mis clubes no dependen de la inscripción a la copa.
5. Si necesitás recuperar solo las preferencias, importá ese JSON en **Backup general**, no en el importador de partida completa. Un backup completo también permite recuperar solo las dos listas; un JSON antiguo de solo favoritos conserva los Mis clubes actuales.

La base histórica de 25.508 fichas conserva sus índices para poder leer guardados anteriores. La partida nueva usa exactamente las primeras 24.338 fichas, correspondientes a registros de club y libres. Se excluyen 1.112 futbolistas de la categoría femenina y 58 de la categoría especial (39 leyendas y 19 integrantes ficticios de AFC Richmond). No se eliminan clubes, ni se sustituyen futbolistas por coincidencia de nombre. En un guardado antiguo se deshabilitan nuevas contrataciones de esos registros; el reinicio explícito aplica la limpieza completa.

## Mercado

Cada club cuenta 4 incorporaciones por compra o libre y 4 por intercambio, separadamente, por ventana (inicial y J30, J60, J90). Intercambiar consume un cupo de intercambio de cada club, con o sin compensación. Solo las operaciones concretadas consumen cupo. Se conserva el máximo total de 15 propuestas, los límites reglamentarios del plantel, el contrato heredado y todos los criterios de aceptación. Las cuotas se verifican al enviar y concretar, también para la IA. Ambos contadores se reinician al abrir la ventana. Una partida anterior conserva la información del mercado en curso: se separan los intercambios concretados que estaban incluidos en el antiguo contador.

## Sincronización FIFA 19

Menú **Dirección deportiva → Sincronización FIFA 19**. El único TSV de vínculos se llama `teamplayerlinks.tsv`, columnas `playerid` y `teamid`. Contiene una fila por futbolista elegible, incluso libres y jugadores que no han cambiado de club. ID de libres: **111592**, confirmado en la tabla `teams.txt` del paquete FIFA19_Compatibilidad_capacidad_original_v1.1 que aportó el usuario. El archivo de LUF es una tabla de actualización, no una tabla completa del motor FIFA. Uní por playerid con el teamplayerlinks original del editor, cambiando únicamente teamid; conservá las demás columnas, filas ajenas a LUF, los dorsales y las reglas de capacidad del editor. No se exportan atributos u overall.

El paquete FIFA 19 de referencia anterior contiene los 651 IDs de club y 24.163 de los 24.338 IDs de jugadores elegibles de LUF, todos masculinos. Los 175 faltantes no se remapean de forma arbitraria: el usuario puede haber incorporado jugadores posteriormente. El comprobador opcional lee el teamplayerlinks actual (TSV UTF-8 o UTF-16), informa los IDs presentes y los ausentes y no sube ni modifica ese archivo. Antes de aplicar vínculos, resolvé cualquier ID faltante; una coincidencia de ID tampoco comprueba por sí sola que el jugador sea el correcto si la base fue modificada. El aviso de sincronización compara el plantel con el último TSV generado, no con cambios reales en FIFA.

## Gestión

- Mis clubes: posición oficial, división, puntos, partidos jugados y zonas de ascenso/descenso. El panel previo del partido actual o último resultado se mantiene intacto, incluidos resultados provisionales y oficiales.
- Inicio: avisos de los 10 últimos desde 10 PJ, ánimo inferior a 40 (crítico <25), rachas de 3 derrotas / 5 sin perder, 4 titulares por debajo de 70 % de energía, 3 titulares lesionados, cobertura natural incompleta, saldo negativo/cuotas vencidas, presión del DT, propuestas pendientes y contratos de último año. No se modifican los umbrales ni el motor de la deuda.
- Condición física: energía actual, estimada para la fecha y global efectivo del once de referencia, sin alterar recuperación, cansancio ni alineación.
- Rescisión: acceso desde la lista del plantel a la regla ya existente, con indemnización, aviso de saldo y confirmación; ejecución al cierre si la salida es reglamentaria.
- Fase 2 (jerarquía, insatisfacción, cohesión, precontratos y revisión del entrenador) y Fase 3 (auditoría general) siguen fuera de este cambio.

## Validación

Pruebas específicas: `node v2/fase281.cjs` y `python v2/fase281_browser.py`; regresión del motor `node pruebas.cjs`, navegador `python navegador.py` y publicación con el flujo de GitHub Actions. La prueba del navegador usa un perfil aislado y no accede a la partida personal.
