# LUF 2.10.0 — Desarrollo de infraestructura y financiación deportiva

## Infraestructura

| División | Tope del programa | Premio | Jornadas |
|---|---:|---:|---:|
| 1 | — | — | — |
| 2 | 20.000 | 5.000 | 30 |
| 3 | 17.500 | 5.000 | 30 |
| 4–5 | 15.000 | 2.500 | 15 |
| 6–7 | 12.500 | 2.500 | 15 |
| 8–9 | 10.000 | 2.500 | 15 |
| 10–11 | 7.500 | 2.500 | 15 |
| 12–13 | 5.000 | 2.500 | 15 |

Al alcanzar 100 puntos al cierre: hasta un premio por temporada. Si falta menos aforo que el premio, se amplía sólo la diferencia. Se considera el aforo comprometido en obras ordinarias. No se toca la caja; no se reduce temporalmente el aforo por una obra patrocinada. La duración utiliza el reloj de liga, no los días. Los premios no se acumulan con otra obra patrocinada pendiente.

Méritos: máximo de campeón (100), ascenso (70), top 5 (80), 10/5 puestos sobre previsión (50/25), evitar descenso previsto (40). Mayor fase de Copa alcanzada: octavos (50), cuartos (75), semifinal o superior (100). Cada victoria reglamentaria ante +10 a menos de +20 (10) o +20 (20); diez encuentros oficiales sin perder (25 una vez por temporada); ausencia de deuda, incluyendo refinanciación y crédito activo, tras impuesto anual (20); ocupación media superior a 90 % en localías de liga (30). Empates por penales cuentan como empate para la racha/resultado. Los datos de resultados y ocupación anteriores a la migración no se reconstruyen.

## Crédito

Edad: <=21 (75 %), 22–25 (80 %), 26–29 (70 %), 30–32 (55 %), 33–35 (40 %), >=36 no elegible. Sobre ese valor se aplica factor de riesgo: excelente 100 % (saldo/plantel al menos 15 %), buena 90 % (al menos 2,5 %), regular 75 % (saldo bajo o deuda menor a 15 %), delicada 60 % (deuda desde 15 %), crítica 40 % (desde 30 %). La deuda tradicional incluye refinanciación vencida para el riesgo. Valor fijado en la solicitud, máximo dos créditos, capital pendiente agregado <=25 % del plantel al solicitar. El valor de mercado futuro no recalcula el principal. Antigüedad mínima de 10 jornadas; cuando no consta ningún movimiento previo, se mide desde la primera temporada. Vencimiento contractual posterior al plazo y mínimo 18 jugadores con cobertura natural incluso sin las garantías y salidas comprometidas.

| Jornadas | Interés simple fijo |
|---|---:|
| 10 | 3 % |
| 20 | 5 % |
| 30 | 8 % |
| 50 | 12 % |
| 75 | 18 % |
| 100 | 25 % |

Las cuotas distribuyen el total entero proporcionalmente al plazo y regularizan las pendientes con el saldo disponible. La amortización anticipada no tiene penalidad adicional ni modifica el interés fijo acordado. Al tercer impago consecutivo se bloquean operaciones onerosas nuevas y precontratos, al cuarto hay último aviso, al quinto se ejecuta la garantía. Las obligaciones pendientes se mantienen independientes del sistema de multas/refinanciación. No hay crédito nuevo con cuotas atrasadas ni durante 102 jornadas después de una ejecución; no hay operación de refinanciación entre créditos deportivos. Los fondos ordinarios del club son fungibles. Los clubes automáticos sólo consideran créditos conservadores si tienen déficit transitorio, no presentan atrasos y estiman una cuota inferior al 15 % del gasto de plantilla por partido.

## Subasta

Custodia bancaria tras ejecución, sin club destinatario ficticio; el jugador no puede recibir una oferta normal. En ventana de mercado, precio mínimo de 70 % del valor actual y 50 % en la segunda, más prima y contrato. Ofertas ordenadas por precio y prima; requieren cupo, cobertura, saldo y aceptación deportiva. Se liquidan al cierre de una jornada de liga; la ventana en la que se ejecuta no se contabiliza hasta que haya posibilidad de ofertar. Si el jugador ya fue incorporado en la misma temporada, se reserva hasta el siguiente mercado reglamentario tras la renovación, sin consumir ventanas de subasta ni habilitar un segundo pase. El banco retiene el 5 % de comisión; aplica 95 % a la deuda, devuelve el excedente y absorbe la pérdida residual. Tras dos ventanas sin venta, se libera al jugador y se cancela el crédito. En FIFA el jugador en custodia figura con teamid 111592. Las subastas no se exportan como entidad administrativa.

## Validación

- `node v2/fase210.cjs`: migración y restauración, límites, cupos y garantías, puntuación, duración de obra, cuotas, bloqueo, ejecución, subastas, exportación FIFA y cinco ciclos de temporada controlados.
- `python v2/fase210_browser.py`: interfaz, solicitud, guardado y móvil.
- `node pruebas.cjs` y `python navegador.py`: suites acumulativas de regresión.
- Los créditos y obras continúan entre temporadas. La partida real del usuario no se accede ni modifica en pruebas.
