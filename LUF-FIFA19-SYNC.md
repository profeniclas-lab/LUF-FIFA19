# Contrato de exportación LUF → LUF-FIFA19-SYNC

Disponible desde LUF 2.9.0, desde **Backup general → Exportar para FIFA 19** (también desde Sincronización FIFA 19). La exportación es de solo lectura: no escribe el guardado, no cambia la plantilla ni confirma una transferencia o partido.

## Formato común

- UTF-8 sin BOM, tabulador (U+0009), CRLF y encabezados exactos.
- Valores numéricos con punto decimal, sin separadores de miles ni redondeo en la exportación. Se conserva el valor numérico guardado, no el texto formateado de la interfaz.
- IDs positivos originales del catálogo FIFA de LUF; nunca índices internos.
- Los archivos son tablas de intercambio del conversor, **no** sustitutos directos de las tablas completas de Revolution DB Master 19.
- El ZIP `LUF_FIFA19_export.zip` contiene los dos TSV obligatorios y el de titulares solo cuando hay asignaciones válidas. Sus entradas son ZIP estándar (STORE, CRC-32, nombres UTF-8), sin carpetas ni dependencias externas.
- Cada descarga captura el estado actual de LUF; el ZIP genera todos los archivos desde una misma lectura. Durante un avance en curso o con una partida obsoleta/no recuperada la nueva descarga queda bloqueada.

## LUF_players_export.tsv

| Campo | Tipo | Fuente/regla |
|---|---|---|
| playerid | entero | Identificador FIFA de la ficha (`fichas[k][0]`), único. |
| teamid | entero | ID FIFA del club actual; 111592 si el jugador está libre. |
| overallrating | decimal | Global permanente `p.o`, con toda su precisión. No global efectivo ni potencial. |
| position1 | texto | Posición principal actual. |
| position2 | texto o vacío | Primera posición secundaria distinta de la principal, según el orden guardado en `p.extra`; vacío si no existe. |

Se exportan todos los jugadores compatibles activos —incluidos libres, lesionados y suspendidos—, 25.334 a partir de LUF 2.10.2 (24.338 anteriormente). En guardados antiguos podrían subsistir 1.170 registros incompatibles (1.112 jugadoras y 58 especiales); la política de compatibilidad aprobada en LUF 2.8 sigue vigente. Se informan como exclusiones históricas, no se borran de una partida ni se incorporan al archivo. Si una ficha incompatible aún pertenece a un club, se bloquea la exportación para no omitirla silenciosamente.

Posiciones permitidas: POR, DFC, LI, LD, MC, MI, MD, MCO, DC. En un guardado clásico, las etiquetas MCD, EI y ED se traducen respectivamente a MC, MI y MD, como ya hace la normalización de LUF. Si hay varias posiciones aprendidas, se informa la cantidad de jugadores afectados y solo se exporta la primera distinta; el conversor conservará las posiciones complementarias originales de FIFA. Una posición secundaria vacía mantiene la quinta columna (tabulador final).

## LUF_teams_export.tsv

| Campo | Tipo | Fuente/regla |
|---|---|---|
| teamid | entero | ID FIFA único del club (`teams[i][3]`). |
| teamname | texto | Nombre actual del club en LUF. |
| overallrating | decimal | Global colectivo permanente `stats[i].o`, utilizado como referencia. |

Exactamente 651 filas de clubes. No se incluyen selecciones, equipos externos ni un registro ficticio para el ID 111592. Este último es únicamente la referencia de agentes libres en la tabla de jugadores.

## LUF_lineups_export.tsv (opcional)

| Campo | Tipo | Fuente/regla |
|---|---|---|
| teamid | entero | ID FIFA del club. |
| playerid | entero | ID FIFA del titular fijado en el editor del once principal. |
| position | texto | Puesto táctico guardado, que puede ser diferente de position1. |
| lineup_order | entero 1–11 | Orden real del puesto en la formación LUF: 1 POR, 2 LD, 3 LI, 4 DFC, 5 DFC, 6 MC, 7 MC, 8 MCO, 9 MD, 10 MI, 11 DC. |

LUF conserva las selecciones explícitas de titulares (`C(i).pins22`). Los puestos en automático se calculan dinámicamente en `bestEleven22` y la alineación de cada partido puede variar por forma, cansancio, lesión o suspensión. No se inventan ni se exportan como datos persistentes. Se exportan únicamente los puestos válidos fijados (puede haber entre 1 y 11 por club, con huecos en lineup_order). Sin posiciones fijadas, el archivo no se genera. El conversor deberá completar los puestos automáticos o toda la alineación para los clubes sin filas. Si un puesto guardado es inválido (por ejemplo, un jugador que ya no pertenece a ese club), se omite y se informa; el guardado no se corrige automáticamente. No se reconstruyen onces históricos ni se cambian tácticas.

## Validación y alcance

Antes de generar los archivos obligatorios se comprueban cantidad de registros, unicidad y validez de IDs, nombres TSV, rango y finitud de globales, posiciones y correspondencia bidireccional de pertenencia jugador/plantel. Se bloquean todas las nuevas descargas si hay inconsistencias de integridad de jugadores o clubes. Se muestran recuentos de clubes, jugadores con club, libres, total de jugadores, errores y avisos. No se exportan finanzas, contratos, edades, potencial, nacionalidad u otras variables administrativas.

Los IDs se verifican contra el catálogo que utiliza LUF. El catálogo de LUF 2.10.2 está homologado estructuralmente contra FIFA 19 Fase 2.1. Al actualizar desde una base FIFA anterior, cargá los TXT definitivos y configurá una referencia de atributos nueva en LUF-FIFA19-SYNC, porque los IDs han cambiado. La correspondencia con cualquier otra base física de FIFA debe validarse en el conversor. La herramienta no lee ni modifica el archivo .db de FIFA. El antiguo `teamplayerlinks.tsv` de dos columnas y el backup JSON siguen disponibles sin cambios en sus formatos.
