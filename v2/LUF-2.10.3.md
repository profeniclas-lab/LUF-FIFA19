# LUF 2.10.3 · Catálogo permanente de rivalidades

## Inventario y alcance
| Categoría | Pares | Ánimo adicional |
|---|---:|---:|
| Históricas de LUF | 101 | ±4 |
| Reales adicionales | 20 | ±4 |
| Artificiales nacionales | 237 | ±3 |
| Artificiales internacionales | 4 | ±2 |
| Total | 362 | |

Son pares únicos y recíprocos; 651/651 clubes cubiertos por defecto. El usuario puede desactivar un par, incluso si deja un club sin rival. Los 102 del catálogo precedente no son una extracción certificada de la tabla de FIFA 19. No se añaden clubes ni se cambia su ID.

- Se retira Santa Clara–Sport Recife como supuesto clásico pernambucano (Santa Cruz no está en LUF).
- Se corrige Godoy Cruz–San Martín de Tucumán por Godoy Cruz–Club Atlético San Martín (San Juan, FIFA 111713).
- Se corrige la etiqueta Atletiba de Athletico Paranaense–Paraná a Paratico/Derby da Rebouças.
- Se conservan los 20 pares reales del catálogo de propuestas documentadas de 2.6.0. La lista fija nacional se seleccionó por país y diferencia de global inicial ≤3, ≤6 y ≤10, priorizando menor brecha con los clubes sin rival. Para quienes quedaban sin rival se eligió un país cercano, nunca una pareja de continentes remotos: Dinamo Zagreb–Frosinone, Wellington Phoenix–Adelaide United, HJK Helsinki–Sandefjord, Derry City–Sligo Rovers. Estas parejas son ficticias, no clásicos reales.
- No se incorporan los tres clásicos con clubes ausentes documentados en 1.2. Las etiquetas del catálogo histórico se preservan, salvo las correcciones indicadas.

## Migración
La definición del catálogo es inmutable en esta versión. La partida guarda el marcador `rivalRegistry211` con versión, fecha de liga, número de cierre del diario y cambios manuales. El historial previo se reconstruye usando exactamente la regla anterior; el nuevo catálogo comienza después de terminar esa reconstrucción, incluso para dos torneos con igual fecha de liga. Los partidos aplazados se rigen por el cierre efectivo. Las decisiones manuales anteriores, incluidas las bajas y niveles ±6, tienen prioridad. Los cambios posteriores se guardan por cierre; los pares conservan su tipo cuando se modifica la intensidad. Los pares añadidos por el usuario se clasifican Manual. La temporada siguiente conserva las decisiones. No se modifica ninguna tabla de jugadores, resultado, saldo, favorito, club seguido ni recaudación previa; sólo se actualiza el rival principal automático derivado.

La pantalla ofrece búsqueda, filtros por tipo/país/división/estado, edición de niveles 50/75/100% y especial ±6, baja y activación. Se mantiene la ocupación completa para los clásicos futuros.

## Fuentes
- [AFA — Clásico de Cuyo](https://www.afa.com.ar/es/posts/se-jugo-el-clasico-de-cuyo)
- [FIFA Index — Godoy Cruz y rival San Martín de San Juan](https://fifaindex.com/teams/111706-godoy-cruz/fifa19)
- [Paratico](https://pt.wikipedia.org/wiki/Paratico_%28cl%C3%A1ssico%29)
- [Clásicos brasileños (Pernambuco)](https://en.wikipedia.org/wiki/List_of_Brazilian_football_derbies)
- [Bundesliga — Derbis del Rin](https://www.bundesliga.com/en/bundesliga/news/rhine-derbies-explained-borussia-monchengladbach-cologne-bayer-leverkusen-17674)
- [MLS — Rivalries Schedule](https://www.mlssoccer.com/news/mls-rivalries-schedule)

## Pruebas
`node v2/rivalidades211.cjs`: cobertura, unicidad de pares, correcciones, migración desde una partida anterior, preservación exacta de estadísticas, ánimo, aforo histórico, actas reconstruidas, resto de datos de partida, niveles, bajas, cambios, diario, restauración y continuidad de temporada. `python v2/rivalidades211_browser.py`: pantalla, filtros y persistencia real de IndexedDB. Ambas se incluyen en CI. El guardado anterior y el actual deben respaldarse antes de cualquier restauración manual.
