# LUF 2.10.2 · Migración FIFA 19 Fase 2.1

## Alcance

- La fuente es el ZIP definitivo `FIFA19_FC26_Fase2.1.zip`, en modalidad de solo lectura. El delta de catálogo incluye su SHA-256. No se modifica la base de FIFA.
- 283 identidades verificadas por la auditoría de la Fase 2.1: 251 con cambio de ID y 32 con el mismo ID. Se modifica exclusivamente el ID FIFA y el nombre del catálogo; los índices LUF y los demás campos de cada ficha permanecen intactos.
- 996 jugadores elegibles adicionales: 901 altas de la Fase 2.1 más 95 ya incorporados en sustituciones previas de fichas incompatibles. Se agregan exclusivamente como agentes libres (FIFA 111592). 25.334 jugadores activos, 651 clubes.
- Se excluyen las 322 jugadoras y los dos jugadores especiales restantes en la base FIFA (Ashley Cole y Wayne Rooney). Los 1.170 registros históricos incompatibles de los formatos antiguos permanecen excluidos de búsquedas, mercado y exportaciones; una partida que aún los contenga conserva su índice original. Los guardados modernos no contienen estas fichas.
- Los tres homónimos hallados entre las nuevas altas y el catálogo anterior son identidades diferentes según fecha de nacimiento, posición o nacionalidad. No se fusionan por nombre.

## Preservación

El catálogo conserva la nacionalidad de origen de cada jugador existente. El anexo conserva también la nacionalidad deportiva ya asignada en los guardados. No se modifica ningún objeto anterior de jugador, club, contrato, propuesta, crédito, partido, estadística o historial. Se anexa la nacionalidad de las altas sin cambiar convocatorias anteriores. La migración automática es idempotente; el marcador de catálogo distingue las partidas modernas y las antiguas, para no alterar sus índices. La escritura sigue utilizando el control de revisiones de IndexedDB. Si se importa una copia anterior, se valida antes de guardar, de acuerdo con el mecanismo de recuperación anterior.

Las altas parten del overall, posición principal normalizada y potencial de la base FIFA, con nacionalidad verificada. Edad inicial: referencia del catálogo de LUF (30/06/2025), compensando cinco años de ajuste de fecha de nacimiento en las 901 altas nuevas. Valor inicial: fórmula de valoración LUF; sin contrato, estadísticas, lesiones ni registros de temporadas ficticios. Las posiciones complementarias siguen las reglas habituales de aprendizaje de LUF. No se actualiza el overall ni el potencial de los jugadores existentes.

## Pruebas

- `node v2/migration212.cjs`: catálogo, 283 reemplazos, 996 altas, versiones compacta y legacy, partida nueva, conservación integral, reimportación idempotente y exportación.
- `python v2/verify_migration212.py FIFA19_FC26_Fase2.1.zip --expected expected212.json`: reproduce y verifica el delta, sin modificar ninguna tabla.
- Con `LUF_MIGRATION_INPUTS` se prueba asimismo el respaldo real y los dos TSV originales; los archivos privados nunca se incorporan al repositorio.
- `python v2/migration212_browser.py`: persistencia y migración automática real en Chromium; opcionalmente importación del respaldo privado.
- LUF-FIFA19-SYNC 0.2.1: prueba real del motor con las tablas FIFA definitivas y ambos TSV migrados. Se conservan 26.000 filas de players, 27.000 de teamplayerlinks y 814 de teams; 25.334 jugadores y 651 clubes sincronizables; cero errores, cero excedentes, cero residuales de overall. La verificación es estructural y no equivale a probar un Squad binario dentro del FIFA.

## Uso

Abrir LUF en el mismo navegador y origen de siempre. No iniciar otra partida. La actualización añade jugadores por primera vez al cargar la partida; volver a abrir o recuperar un respaldo no los duplica. Exportar los nuevos TSV en **Backup general → Exportar para FIFA 19**. Para el conversor utilizar la base FIFA definitiva de la Fase 2.1, no una base anterior que carezca de los nuevos IDs. Al cambiar la base del conversor, guardar primero su respaldo y crear una referencia de atributos nueva a partir de la Fase 2.1: la referencia anterior no coincide por los IDs sustituidos e incorporados. Mantener el respaldo anterior como copia de seguridad.
