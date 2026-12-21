# LUF 2.0.2 · Liga Universal de Fútbol

[Abrir la aplicación](https://profeniclas-lab.github.io/LUF-FIFA19/v2/) · [Acceder a LUF 1.4](https://profeniclas-lab.github.io/LUF-FIFA19/v1/)

Para jugar desde el ZIP extraé todas las carpetas y abrí `v2/index.html`. La versión 2.0 usa la misma clave de guardado que la beta en el mismo navegador y origen.

## Primera partida

Al detectar una partida 1.4 en el mismo navegador y origen, la aplicación ofrece copiar favoritos, clubes seguidos, escudos, colores y rivalidades. La temporada comienza de cero. Si probás la versión descargada y tu partida está en GitHub Pages, exportá primero un JSON desde la versión 1.4 y elegilo en **Backup general → Preferencias de LUF 1.4**. El botón general de restauración espera una partida 2.0 completa.

Las dos versiones usan claves separadas en el navegador y nombres distintos para las copias de Drive. Para usar Drive hace falta un origen web autorizado. Guardá una copia JSON antes de cambiar de navegador o ubicación.

## Partidos y planteles

En **Partidos** e **Historial** podés buscar por local o visitante, incluso sin tildes. Mientras escribís se consultan todas las divisiones de esa fecha. Se respeta el filtro de favoritos y al limpiar la búsqueda vuelve la división que habías elegido.

**Planteles** y **Jugadores** fijan la posición y el nombre al desplazar la tabla. Tocá cualquier encabezado para ordenar la lista completa y repetí el toque para invertir el orden. La flecha de **Ficha del club** abre el equipo seleccionado.

- En **Planteles** aparecen el once probable y las estadísticas. Tocá un jugador para consultar su evolución y seguirlo.
- En el formulario de resultado abrí **Alineaciones y acontecimientos de FIFA**. Seleccioná los titulares y registrá goles, asistencias, tarjetas, cambios y lesiones. Si indicás que completaste los cambios, las tarjetas y las lesiones, esos hechos dejan de simularse para ese equipo. Los goles faltantes se asignan hasta completar el marcador. La nota siempre se calcula. Los minutos admitidos son 1 a 90.
- POR no se lesiona. El máximo de ausencia por lesión es de veinte partidos del club, sumando torneos. Las sanciones por tarjetas se cumplen en el torneo correspondiente. Las posiciones nuevas requieren 900 minutos y promedio mínimo de 6,5.
- Las fichas se identifican por ID FIFA. Se incluyen los 7.200 libres y ambos Malcom. Los valores monetarios son de simulación.

## Estadísticas de jugadores

Entrá por **Dirección deportiva → Estadísticas de jugadores**, o desde **Análisis → Estadísticas**. Elegí toda la temporada, Liga Universal (todas las divisiones o una), Copa Universal, Favoritos o Campeones. Podés filtrar por plantel actual o ver a todos, incluso a quienes ahora están libres. La ficha del jugador también incluye el desglose. Los partidos aplazados cuentan al resolverse.

Se registran goles, asistencias, partidos, minutos, nota media, amarillas, rojas y vallas invictas. Para una valla invicta el arquero debe jugar al menos 60 minutos y su equipo terminar sin recibir goles, excluida la tanda de penales. Las estadísticas de la temporada acompañan al jugador cuando cambia de club. La división depende del equipo al que representó en el partido. Los empates en goles o asistencias se ordenan por menos minutos.

Las partidas anteriores mantienen los acumulados generales. Si hasta la actualización solo se jugó Liga y no hubo cambios de plantel, se recupera el desglose de Liga. En los demás casos se separan por competición los partidos que cierres en adelante. Las vallas invictas comienzan a contarse desde la actualización. La pantalla muestra un aviso si la cobertura es parcial.

**Actas recientes** muestra hasta diez actas de equipo por club entre las últimas 300 guardadas en conjunto. Se guardan para los favoritos y las fichas manuales de FIFA en las cuatro competiciones. Al cambiar de temporada se vacía esta lista. Las estadísticas se contabilizan para todos los clubes con independencia de las actas disponibles.

**Informes técnicos** recomienda un arquero si falta un suplente. En los demás casos busca el puesto de campo más débil del once ideal por global ajustado a la posición. También identifica vencimientos, solicitudes de salida y lesiones. El desarrollo juvenil es la suma de los cambios de global de los actuales jugadores de hasta 23 años en la última apertura de mercado.

## Mercado

En **Jugadores** podés combinar la situación contractual, incluido el último año, con el filtro de posibilidad de fichaje. «Hasta 70 %» muestra porcentajes positivos de hasta el 70 % inclusive. «70 % o más» incluye desde el 70 %. El cálculo simula una compra por el valor del jugador o el pago de la prima si está libre. Las ofertas con otros importes o intercambios pueden obtener otra respuesta.

La estimación usa las mismas reglas del mercado para la voluntad del jugador y la exigencia del vendedor automático. Tiene en cuenta el global, la división, la clasificación, el ascenso, la Copa, resultados contra rivales fuertes, solicitudes de salida, necesidad del puesto, rivalidades y presupuesto. Con vendedor manual queda sujeta a su aprobación. Durante el mercado comprueba los cupos reales. Fuera de la ventana supone una vacante y los límites de operaciones renovados.

En la **Central de mercado** elegí el club antes de buscar refuerzos. Podés delegar por separado las ofertas y las respuestas para cada favorito. Los clubes empiezan en modo automático. Para presentar una oferta, abrí **Jugadores**, seleccioná una ficha y elegí el importe y el jugador de intercambio si corresponde. Tanto los jugadores como el club de destino pueden rechazar la operación. Las ofertas sin respuesta manual vencen al cierre.

Las ventanas comienzan al cerrar J30, J60 y J90 y terminan al cerrar J34, J64 y J94. En la primera ventana, al cierre de J32 se liberan arqueros excedentes y los planteles que aún superan 24 bajan a 21. Los puestos indispensables tienen prioridad sobre el orden de minutos y global. El TSV de cambios permite revisar diferencias respecto del FIFA original. No escribe en la base del juego.

## Finanzas por partido

Abrí **Dirección deportiva → Finanzas** para consultar saldo, contrato, aforo, objetivo y movimientos por temporada o concepto. El nuevo sistema rige desde el siguiente partido. Las partidas de la beta anterior conservan sus saldos, planteles, partidas aplazadas y asientos contables históricos.

- Se descuenta el 0,5 % del valor de la plantilla de cada participante. El patrocinador principal parte del 40 % de ese gasto, con un punto porcentual por cada punto de variación del global permanente desde el comienzo de temporada. El porcentaje se limita al intervalo 0–100 y se reinicia en 40 al comenzar otra temporada. Se suma el 7 % del mayor gasto actual de la división.
- La base se toma antes de aplicar el resultado. El efecto de ese partido se verá en el próximo. Las operaciones del mercado y las actualizaciones de los jugadores modifican automáticamente la referencia de la división.
- Liga, Copa, Campeones y Favoritos generan movimientos al cerrar el partido. En un descanso se omite la liquidación. Un aplazado se liquida al resolverse. En los aplazados de liga de la beta anterior se respeta el gasto ya descontado. Los cargos y los premios se redondean a euros enteros.
- Los premios anteriores por clasificación se sustituyen por el patrocinador deportivo. Los ingresos comerciales y los derechos de televisión quedan excluidos.

### Estadios y asistencia

El aforo y el nombre del estadio se vinculan por ID FIFA. Se usan 468 registros de FC 26 y 183 de FIFA 19. Los 539 nombres genéricos se muestran como tales. Hay 245 entrenadores con nombre en FC 26 y otros 169 en FIFA 19. Los 237 campos faltantes quedan identificados. Las partidas anteriores actualizan solo el aforo que coincide con el valor simulado original, sin obras en curso ni pagadas. Se mantiene cuando el club cambia de categoría. Las entradas cuestan €55 en primera y €45, €35, €28, €24, €20, €17, €15, €13, €11, €7, €5 en las demás divisiones, en orden descendente.

En **Finanzas → Estadios** podés descargar un TSV con todos los aforos y actualizar uno o varios mediante las columnas `id_club_fifa` y `capacidad`. Usá números enteros sin separadores de miles. La importación valida todos los registros antes de aplicar el cambio. Cada recaudación conserva la asistencia, el aforo y la tarifa utilizados en esa fecha. Esta opción sirve para corregir la base de datos. Durante una obra, esperá a la inauguración antes de corregir el aforo de ese estadio.

### Ampliar el estadio

En **Finanzas → Ampliar estadio** podés elegir una inversión o delegar la decisión. Los favoritos empiezan en modo manual y el resto en automático. La elección explícita de cada club se conserva al cambiar de temporada.

| Localidades adicionales | Inversión | Jornadas de Liga Universal |
|---:|---:|---:|
| 1.000 | €3.000.000 | 5 |
| 2.500 | €8.000.000 | 10 |
| 5.000 | €18.000.000 | 15 |
| 10.000 | €40.000.000 | 25 |
| 20.000 | €90.000.000 | 40 |

El pago es al comenzar, con una obra por club y hasta 120.000 localidades. Durante los trabajos se habilita el 90 % del estadio. La Copa, Favoritos, Campeones y los encuentros recuperados no adelantan las obras. La gestión automática evalúa las últimas cinco localías de liga sin obras, requiere una media de ocupación de al menos 85 % y deja en caja al menos el 75 % del saldo anterior y diez gastos de plantel. La sección Noticias registra el inicio y la inauguración.

### Entrenar a un jugador

En **Planteles** o **Jugadores** elegí al futbolista y confirmá **Entrenar +1**. La tarifa depende del global al que llega. Cuesta €250.000 por debajo de 70, €500.000 desde 70, €750.000 desde 80 y €1.000.000 desde 90. Solo se puede comprar un punto completo cada vez, sin superar el potencial ni 99. El club debe disponer de saldo. La mejora modifica el global y la valoración del jugador inmediatamente. La fuerza del club se recalcula según su plantel y el gasto queda en Finanzas. La evolución normal por resultados sigue aplicándose en las aperturas de mercado.

### Asistencia

La asistencia parte del 70 % y queda entre 20 y 100 %. Los modificadores en puntos porcentuales son los siguientes.

| Motivo | Puntos |
|---|---:|
| Rival histórico | +25 |
| Rival entre los cuatro primeros de su división | +15 |
| Zona de ascenso | +10 |
| Entre los cuatro primeros a cinco puntos o menos del líder | +15 |
| Permanencia en juego desde el partido 90, a cinco puntos o menos del corte | +15 |
| Copa desde cuartos | +20 |
| Tres o cinco triunfos consecutivos | +8 o +15 |
| Tres o cinco derrotas consecutivas | −8 o −15 |
| Partido posterior a perder por cuatro goles o más | −10 |
| Partido posterior a perder un clásico | −10 |
| Cada bloque de cinco partidos sin ganar | −5 |

Se aplica el tramo mayor de la racha. El público sigue los resultados de todas las competiciones en orden de cierre, de forma independiente de la racha que modifica el global. La recaudación se distribuye 100/0 en liga, 60/40 en Copa, 70/30 en Favoritos y Campeones. En finales neutrales de Copa y Favoritos se usa el mayor estadio de los dos, el promedio de las previsiones de asistencia y reparto por mitades.

### Patrocinador deportivo

Al renovar, antes de las bajas de contrato y los ascensos, se toma la plantilla más cara de cada división. El campeón cobra el 60 %, los ascendidos del segundo al quinto el 40 %, los restantes ascendidos el 30 % y los clubes del segundo al quinto en primera el 10 %. Se aplica una categoría por equipo. El objetivo lo determina el orden inicial por global, desempatado según el catálogo inicial. Mejorar al menos tres lugares suma el 20 %. El segundo y el tercero deben salir campeones. El primer preclasificado no puede mejorar el primer puesto.

En Campeones y Favoritos completados, los porcentajes deportivos son una cuarta parte de los equivalentes sobre la referencia de la división de cada club. Campeones usa su clasificación final y carece de ascensos. En Favoritos, el grupo determina el objetivo y la clasificación al playoff equivale al ascenso. El campeón del playoff recibe la categoría de campeón en lugar de la de grupo. El premio por superar el objetivo es acumulable.

Los premios deportivos de Copa se suman a los ordinarios al alcanzar cuartos, semifinal y final y al ganar el título. Son del 0,5 %, 0,75 %, 1 % y 2 % respectivamente del plantel más caro de las 13 divisiones en ese momento.

### Premios ordinarios

| División | Victoria local | Victoria visitante | Empate visitante | Favoritos y Campeones local |
|---|---:|---:|---:|---:|
| 1 | 708.141 | 991.397 | 283.256 | 354.071 |
| 2 | 637.327 | 892.258 | 254.931 | 318.664 |
| 3 | 573.594 | 803.032 | 229.438 | 286.797 |
| 4 | 516.235 | 722.729 | 206.494 | 258.118 |
| 5 | 464.611 | 650.455 | 185.844 | 232.306 |
| 6 | 418.150 | 585.410 | 167.260 | 209.075 |
| 7 | 376.335 | 526.869 | 150.534 | 188.168 |
| 8 | 338.702 | 474.183 | 135.481 | 169.351 |
| 9 | 304.832 | 426.765 | 121.933 | 152.416 |
| 10 | 274.348 | 384.087 | 109.739 | 137.174 |
| 11 | 246.914 | 345.680 | 98.766 | 123.457 |
| 12 | 222.222 | 311.111 | 88.889 | 111.111 |
| 13 | 200.000 | 280.000 | 80.000 | 100.000 |

La Copa Universal paga €200.000 por superar la preliminar e incrementa el premio €200.000 por fase hasta €2.000.000 por ganar la final. Favoritos y Campeones pagan el 50 % de los importes de la división del club, incluidos los adicionales.

## Verificación

- `node v2/inicio.cjs` prueba la migración con almacenamiento en memoria, el acta individual, las vistas nuevas, la restauración y la generación de TSV.
- `node v2/economia.cjs` verifica fórmulas, premios, migración de aplazados y actualización de estadios.
- `node v2/jugadores.cjs` verifica el orden, los filtros, las sedes, la compatibilidad y las estadísticas de los cuatro torneos.
- `node v2/inversiones.cjs` prueba las tarifas, los límites, la restauración y las obras automáticas y manuales.
- `node v2/balance.cjs` simula cinco temporadas y coteja los movimientos de cada club con sus partidos y saldos.
- `node v2/prueba.cjs` ejecuta dos temporadas con semilla fija, seis mercados, partidos aplazados, Favoritos, Copa y Campeones. Verifica la integridad de los planteles y que la restauración no aplique los cambios por segunda vez.
- `python v2/browser.py` requiere Playwright y Chrome. Comprueba los formularios y la persistencia en un navegador de prueba.
