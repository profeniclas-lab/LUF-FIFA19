# LUF 2.9.0 · Liga Universal de Fútbol

[Abrir la aplicación](https://profeniclas-lab.github.io/LUF-FIFA19/v2/) · [Acceder a LUF 1.4](https://profeniclas-lab.github.io/LUF-FIFA19/v1/)

Para jugar desde el ZIP extraé todas las carpetas y abrí `v2/index.html`. Una partida anterior mantiene su calendario hasta que decidas reiniciarla.

## Guardado con varias pestañas

Cerrá las pestañas viejas después de guardar la partida más avanzada. En **Backup general** usá **Exportar favoritos y Mis clubes** y **Reiniciar conservando favoritos y Mis clubes**. Comprobá que se descargó la copia completa antes de confirmar. También podés importar el JSON de ambas listas; el formato antiguo de solo favoritos no modifica Mis clubes.

Ver [LUF 2.8 Fase 1](../LUF-2.8-Fase1.md) para los nuevos cupos, el archivo de sincronización FIFA y la migración.

Dos o más pestañas pueden consultar la misma partida. Una vez que una guarda, las que quedaron atrás muestran un aviso. **Exportar esta pestaña** descarga el estado de esa pestaña a un JSON independiente. Los datos que todavía estás escribiendo en un formulario sin confirmar quedan fuera. **Cargar partida actualizada** descarta los cambios locales sin guardar y lee la última partida confirmada en ese navegador. Las partidas no se combinan.

La aplicación comprueba la revisión de la partida en la misma transacción de IndexedDB que guarda los cambios y los escudos. El control funciona aunque se retrase el aviso entre pestañas. La revisión es local y se mantiene fuera de los archivos JSON. Esta protección no sincroniza distintos dispositivos, perfiles de navegador ni copias de Google Drive.

## Cambios 2.5.1

En Jugadores y Dirección del club, combiná edad, global y valor de mercado con los filtros existentes. Los límites vacíos no restringen la búsqueda. Los selectores largos de clubes admiten escritura por cualquier parte del nombre, sin distinguir acentos ni mayúsculas, y filtro de favoritos. Desde la ficha de un jugador con contrato podés abrir la ficha de su club y regresar al jugador.

Las ofertas a libres pasan directamente a la respuesta del jugador, sin aprobación ficticia de un vendedor. El acuerdo sigue sujeto a presupuesto, cupos y cierre del día.

## Primera partida

Al detectar una partida 1.4 en el mismo navegador y origen, la aplicación ofrece copiar favoritos, clubes seguidos, escudos, colores y rivalidades. La temporada comienza de cero. Si probás la versión descargada y tu partida está en GitHub Pages, exportá primero un JSON desde la versión 1.4 y elegilo en **Backup general → Preferencias de LUF 1.4**. El botón general de restauración espera una partida 2.0 completa.

Las dos versiones usan claves separadas en el navegador y nombres distintos para las copias de Drive. Para usar Drive hace falta un origen web autorizado. Guardá una copia JSON antes de cambiar de navegador o ubicación.

## Liga Universal de Naciones

Las 211 selecciones se distribuyen en divisiones de 55, 55, 55 y 46. Disputan una rueda en 55 fechas. Suben y bajan 15 por frontera. Se aplica la puntuación y los desempates de Liga. La fuerza combina el global nacional (60 %) y el rendimiento del once (40 %), con ánimo y localía. Editá el marcador desde Calendario y Partidos. La aplicación simula los datos individuales.

Se asigna una nacionalidad deportiva por futbolista elegible al crear la partida. Las convocatorias mensuales reúnen 22 jugadores y admiten hasta once sustituciones. Los libres pueden jugar. Las sanciones internacionales quedan en Naciones y se comparte energía, ánimo y lesiones con los clubes. La participación aporta la mitad de los minutos a la evolución. Las estrellas de las selecciones indican tus preferencias del archivo.

## Gestión 2.4

En **Mis clubes** agrupá los equipos que administrás y configurá sus prioridades. En Planteles también podés cambiar la rotación. EI, ED y MCD pasan a MI, MD y MC. El mínimo posicional de 40 se aplica antes del cansancio. La adaptación entre DFC y MC es del 85 %. El efecto emocional de los refuerzos está limitado a diez puntos netos por ventana.

Desde 2.5, si el club juega y cierra el día en negativo se cobra el 5 % del gasto de plantel y DT del partido. No hay multa por descanso ni por partidos de selecciones. Las multas anteriores se conservan. Las ayudas por resultado se calculan solamente sobre la multa del día y se usa la mayor aplicable, de 10 a 60 %. Sin partido no hay ayuda. Al renovar, después de los premios, se descuenta el 20 % de la ganancia positiva del año. Se conserva el impuesto mensual.

## Calendario y efectos deportivos

En **Calendario y Partidos** el botón superior permite preparar, simular, cerrar y pasar al día siguiente. Son 365 días con 12 meses. Las 13 jornadas de Campeones se reservan como descanso durante la primera temporada. Cada club puede tener tres reservas simultáneas. Un aplazado de Copa debe tener una fecha libre antes de la siguiente fase.

La lista de favoritos es ilimitada. Al comenzar cada temporada inscribí de 16 a 200 para jugar la copa o elegí omitirla. Las inscripciones se mantienen hasta el final aunque cambies tus estrellas. Hasta 50 inscritos juegan un grupo, hasta 100 juegan dos y hasta 200 juegan cuatro. Pasan 16, 8 o 4 por grupo y siempre se juegan octavos, cuartos, semifinal y final.

Los demás clubes juegan automáticamente la Copa Alternativa Universal. Los grupos se sortean por bombos con un máximo de 50 clubes. Clasifican los campeones y los mejores segundos hasta completar 16. Ambas copas comparten 50 fechas de grupos y cuatro eliminatorias. Descansan los clubes sin partido ese día.

Se recuperan 12 puntos de energía en días de partido y 25 cuando el club descansa, hasta 100. Cada día cerrado descuenta un día de lesiones previas. Desde ocho días restantes se permite un tratamiento por lesión. Las reducciones del 20, 35 y 50 % cuestan respectivamente el 0,5, 1 y 2 % del valor del jugador.

La tabla indica los cambios del club débil y del fuerte, en ese orden. Favoritos y Alternativa aplican la mitad del ajuste de global y quedan fuera de la racha de tres. Sus partidos sí figuran en los últimos cinco.

| Diferencia | Gana el débil, global | Ánimo | Empate, global | Ánimo |
|---|---|---|---|---|
| Menos de 4 | 0 / 0 | +5 / −5 | 0 / 0 | 0 / 0 |
| 4 a menos de 8 | +0,50 / −0,25 | +10 / −8 | +0,10 / −0,05 | +3 / −2 |
| 8 a menos de 12 | +1 / −0,50 | +18 / −15 | +0,25 / −0,10 | +6 / −4 |
| 12 o más | +2 / −1 | +30 / −25 | +0,50 / −0,25 | +10 / −7 |

Con más de 20 puntos de desventaja, perder por uno o dos, o por tres marcando, da +5 de ánimo. Con más de 30 da +10, perder 0–3 o por cuatro marcando da 0 y perder 0–4 da −5. La derrota sigue contando en la clasificación.

Con más de 20 puntos de diferencia y derrota por uno o dos, se requieren 45 minutos y nota de 6,5. La defensa recibe +0,10 al conceder hasta dos goles y el ataque +0,10 al marcar. El MC recibe +0,06 y +0,04 respectivamente. Tope acumulado de un punto.

## Entrenadores

**Dirección deportiva → Entrenadores** permite buscar, elegir un reemplazo libre por una a tres temporadas, cancelar la elección antes del cierre y revisar el historial. La contratación se confirma al siguiente cierre si hay saldo y disponibilidad. Los 23.378 nombres del listado de FM21 son elegibles independientemente del cargo. Primero se preserva el técnico de LUF. A falta de una coincidencia se usa el nivel del club. Las vacantes se cubren por ID del club de FM y cargo de entrenador principal y luego por sorteo entre niveles similares.

En el calendario anual el técnico ajusta la fuerza efectiva en ±0,25, ±0,50 o ±1 según supere o quede por debajo del global del club por al menos 2, 5 o 10 puntos. Perder resta un punto. Tres victorias seguidas recuperan uno. Una derrota o empate aumenta en uno el contador de presión. Perder un clásico o perder ante un club al menos 12 puntos inferior suma dos en total. Ganar reinicia la cuenta. En 6 aparecen candidatos y en 9 hay un reemplazo al cierre. Se usan los resultados antes de los penales. Cada dos días libre se pierde un punto hasta diez por debajo del nivel de referencia.

El precio inicial aleatorio se limita al 20 % del futbolista de mayor valor. Cada partido cuesta el 0,5 % del valor del DT. La firma cuesta el 5 % por año. Al vencimiento se renueva por un año salvo presión alta o falta de saldo, casos en que se contrata un sustituto.

## Partidos y planteles

En **Partidos** e **Historial** podés buscar por local o visitante, incluso sin tildes. Mientras escribís se consultan todas las divisiones de esa fecha. Se respeta el filtro de favoritos y al limpiar la búsqueda vuelve la división que habías elegido.

**Planteles** y **Jugadores** fijan la posición, el nombre y el global al desplazar la tabla. Tocá cualquier encabezado para ordenar la lista completa y repetí el toque para invertir el orden. La flecha de **Ficha del club** abre el equipo seleccionado. Al final de la fila podés marcar transferible o intransferible. Hay cuatro protecciones por club. El jugador pierde la protección si solicita salir.

- En **Planteles** aparece el once principal por global y posición. Podés fijar jugadores o recalcular todos los puestos. Para un partido influyen también la disponibilidad, la forma, el ánimo y el cansancio. Tocá un jugador para consultar su evolución y seguirlo.
- En el formulario de resultado abrí **Alineaciones y acontecimientos de FIFA**. Seleccioná los titulares y registrá goles, asistencias, tarjetas, cambios y lesiones. Si indicás que completaste los cambios, las tarjetas y las lesiones, esos hechos dejan de simularse para ese equipo. Los goles faltantes se asignan hasta completar el marcador. La nota siempre se calcula. Podés anotar un minuto del 1 al 90 o dejarlo vacío. El símbolo ≈ muestra la estimación que se usará al guardar.
- Podés anotar los goles antes de cargar las sustituciones. En **Cambio**, elegí quién sale y quién entra. A igual minuto, el sistema ordena las acciones del titular antes del cambio y las del suplente después. Si los minutos que escribiste son incompatibles, tocá el aviso para ir a la jugada y revisarlos.
- El contador de cada equipo incluye los penales convertidos durante el partido y los autogoles del rival. Si supera el marcador, revisá los goles o corregí el resultado. La aplicación conserva las filas del formulario mientras corregís. No sumes los penales de una tanda.
- El arquero no se lesiona. Las suspensiones se cumplen en orden de disputa efectiva.
- Las fichas se identifican por ID FIFA. Se incluyen los 7.200 libres y ambos Malcom. Los valores monetarios son de simulación.

## Estadísticas de jugadores

Entrá por **Dirección deportiva → Estadísticas de jugadores**, o desde **Análisis → Estadísticas**. Elegí toda la temporada, Liga Universal (todas las divisiones o una), Copa Universal, Favoritos o Campeones. Podés filtrar por plantel actual o ver a todos, incluso a quienes ahora están libres. La ficha del jugador también incluye el desglose. Los partidos aplazados cuentan al resolverse.

Se registran goles, asistencias, partidos, minutos, nota media, amarillas, rojas y vallas invictas. Para una valla invicta el arquero debe jugar al menos 60 minutos y su equipo terminar sin recibir goles, excluida la tanda de penales. Las estadísticas de la temporada acompañan al jugador cuando cambia de club. La división depende del equipo al que representó en el partido. Los empates en goles o asistencias se ordenan por menos minutos.

Las partidas anteriores mantienen los acumulados generales. Si hasta la actualización solo se jugó Liga y no hubo cambios de plantel, se recupera el desglose de Liga. En los demás casos se separan por competición los partidos que cierres en adelante. Las vallas invictas comienzan a contarse desde la actualización. La pantalla muestra un aviso si la cobertura es parcial.

### Actas, rival principal y nombres del club

En **Planteles** se conservan los 20 últimos partidos cerrados de cada uno de los 651 clubes, contando todas las competiciones y temporadas. El histórico mantiene, por temporada, los partidos contra el rival principal y los que se jugaron contra los 15 clubes de mayor global inicial de la primera división. Esa lista queda fija durante la temporada, con desempate según el orden del catálogo. Un cruce que cumpla ambos criterios figura una sola vez en el histórico.

En la ficha del club o en **Finanzas → Editar DT, estadio y rival** podés elegir tu rival principal y personalizar los nombres. Por defecto se toma el clásico de mayor intensidad, desempatado por el global inicial. Si no hay clásico registrado podés elegir otro club. Al editar el rival también se marcan los cruces recientes contra él. Se conservan los ya archivados. Dejá el nombre vacío para volver a la base original sin afectar el aforo.

Se recuperan las actas disponibles en el guardado anterior. Los detalles descartados por la versión anterior no se pueden reconstruir a partir del marcador.

### Noticias y once ideal

En Noticias podés elegir en conjunto los clubes que querés seguir. El resumen presenta hasta tres jugadores por categoría y fecha. La Liga tiene un resumen por división y jornada. La Copa, Favoritos y Campeones tienen uno por fase o jornada. En Favoritos podés filtrar los destacados por grupo. Se entrega un único once de toda la competición en cada fecha de Favoritos.

Se destacan figuras, goleadores, asistentes, arqueros invictos y revelaciones ante equipos con al menos cuatro puntos más de global. Cuando corresponda se muestran los primeros tripletes registrados, las rachas de cinco partidos marcando o manteniendo la valla invicta, lesiones de al menos cinco encuentros en favoritos y nuevos líderes de goleo. Las rachas se computan por competición y división en el orden de cierre.

El once ideal usa el puesto jugado en el 4-2-3-1. Se priorizan actuaciones de al menos 45 minutos, luego la nota, los goles más asistencias y los minutos. Si falta un partido, la selección queda provisional hasta resolverlo. Una jornada anterior sin detalle completo no asigna distinciones retroactivas.

Cada aparición figura en el historial del jugador y aumenta su visibilidad para los clubes automáticos. En cada apertura de mercado el valor calculado recibe un 1 % por aparición desde la apertura previa, hasta el 10 %. Se reinicia la cuenta para la próxima ventana. Este premio no modifica el global. La tabla de jugadores y las clasificaciones también permiten ordenar por apariciones en el once ideal.

**Informes técnicos** recomienda un arquero si falta un suplente. En los demás casos busca el puesto de campo más débil del once ideal por global ajustado a la posición. También identifica vencimientos, solicitudes de salida y lesiones. El desarrollo juvenil es la suma de los cambios de global de los actuales jugadores de hasta 23 años en la última apertura de mercado.

## Mercado

**Objetivos y comparador** permite reunir candidatos por club y contrastar dos fichas. Desde la ficha de un jugador podés agregarlo a la lista del club seleccionado. Se conservan los objetivos al renovar temporada y se quitan al contratar al jugador. La lista es independiente del seguimiento de noticias. Marcar un nombre no envía una propuesta.

### Ajuste inicial y contratos

Cada club comienza con 18 a 35 jugadores y hasta tres arqueros. Se liberan los arqueros excedentes por global y se cubren los mínimos antes del sorteo. El mercado inicial dura hasta el cierre de la cuarta jornada de Liga.

Los contratos originales de un año se revisan al comenzar la segunda temporada. Los originales más largos cumplen años en la apertura de J30. Los nuevos vencen en su ventana de origen. Cada año cuesta el 5 % del valor del jugador.

Hay cuatro altas, quince propuestas y ventas sin límite por ventana, protegiendo el mínimo y las posiciones. Los intercambios consumen una incorporación de cada club. Cada jugador solo puede cambiar de club una vez por temporada. Al inicio se exceptúan las altas imprescindibles para llegar a 18. El club decide, después el jugador y por último se firma al cierre del día, incluidos los descansos. El último cierre agiliza las negociaciones pendientes.

### Primas y nuevo valor

A los importes de la tabla se suma el contrato. Las ofertas heredadas mantienen las condiciones que ya tenían al presentarse.

| Operación | Desembolso | Valor al incorporarse |
|---|---|---|
| Libre | Prima del 20 al 40 % | Cinco veces la prima |
| Compra | Pase más prima del 15 al 30 % | Promedio entre el pase y la prima dividida por 0,15 |
| Intercambio | Cada club paga al jugador que recibe el 20 % de su valor, además de la compensación pactada | El mayor valor se conserva. Solo puede aumentar el menor, según el promedio ajustado por el dinero |

En un intercambio de €20 M por €40 M, si el primer club agrega €10 M, el jugador de menor valor pasa a (€20 M + €40 M − €10 M) / 2 = €25 M. El más caro conserva los €40 M. Los clubes pagan primas de €8 M y €4 M respectivamente. La valoración nueva se usa para el mantenimiento de los siguientes partidos y sirve de base para la evolución posterior. El vendedor cobra el pase y la prima corresponde al jugador. En Finanzas hay filtros separados para pases y primas.

Al presentar propuestas simultáneas se evalúan primero las primas más altas entre las ofertas autorizadas. Se mantienen los requisitos deportivos, el presupuesto, los puestos protegidos y los cupos.

### Ofertas anticipadas

Fuera del mercado podés presentar una propuesta por un jugador en su último año si queda una apertura en esa temporada. Usá **Central de mercado → Buscar contratos por vencer**. Las propuestas se presentan con importes fijos y se revalidan al abrir J30, J60 o J90. La autorización manual del vendedor se puede dar antes de la apertura. Los clubes en modo automático también pueden anticipar propuestas en J29, J59 y J89. No se mueve dinero ni se cambia el plantel antes de que se concrete la operación. Sin vacante o sin saldo, la operación no se concreta.

En **Jugadores** podés combinar la situación contractual, incluido el último año, con el filtro de posibilidad de fichaje. «Hasta 70 %» muestra porcentajes positivos de hasta el 70 % inclusive. «70 % o más» incluye desde el 70 %. El cálculo simula una compra al valor del jugador más la prima mínima, o la prima mínima si está libre. Se suma un año de contrato. Las ofertas con otros importes o intercambios pueden obtener otra respuesta.

La estimación usa las mismas reglas del mercado para la voluntad del jugador y la exigencia del vendedor automático. Tiene en cuenta el global, la división, la clasificación, el ascenso, la Copa, resultados contra rivales fuertes, solicitudes de salida, necesidad del puesto, rivalidades y presupuesto. Con vendedor manual queda sujeta a su aprobación. Durante el mercado comprueba los cupos reales. Fuera de la ventana supone una vacante y los límites de operaciones renovados.

En la **Central de mercado** elegí el club antes de buscar refuerzos. Podés delegar por separado las ofertas y las respuestas para cada favorito. Los clubes empiezan en modo automático. Para presentar una oferta, abrí **Jugadores**, seleccioná una ficha y elegí el importe y el jugador de intercambio si corresponde. Tanto los jugadores como el club de destino pueden rechazar la operación. Las ofertas sin respuesta manual vencen al cierre.

Las ventanas normales comienzan al cerrar J30, J60 y J90 y terminan al cerrar J34, J64 y J94. El TSV de cambios permite consultar las diferencias con el FIFA original.

## Finanzas por partido

Al final de cada mes se cobra el 1 % del valor del plantel. En divisiones 5 a 13, cumplir al menos uno de los seis desafíos cubre la mitad del impuesto de ese mes. Cada mes los contadores vuelven a cero. El objetivo de victorias exige ganar al menos la mitad de los partidos de Liga disputados en el mes.

El presupuesto de una partida nueva parte de al menos el 15 % del valor del plantel. Los saldos anteriores se conservan. La renovación resume los movimientos por categoría y sentido, incluidos apertura y cierre, después de comprobar las cuentas. El detalle de la temporada actual permanece disponible.

Abrí **Dirección deportiva → Finanzas** para consultar saldo, contrato, aforo, objetivo y movimientos por temporada o concepto. El nuevo sistema rige desde el siguiente partido. Las partidas de la beta anterior conservan sus saldos, planteles, partidas aplazadas y asientos contables históricos.

- Se descuenta el 0,5 % del valor de la plantilla de cada participante. El patrocinador principal parte del 40 % de ese gasto, con un punto porcentual por cada punto de variación del global permanente desde el comienzo de temporada. El porcentaje se limita al intervalo 0–100 y se reinicia en 40 al comenzar otra temporada. Se suma el 7 % del mayor gasto actual de la división.
- La base se toma antes de aplicar el resultado. El efecto de ese partido se verá en el próximo. Las operaciones del mercado y las actualizaciones de los jugadores modifican automáticamente la referencia de la división.
- Liga, Copa, Campeones y Favoritos generan movimientos al cerrar el partido. En un descanso se omite la liquidación. Un aplazado se liquida al resolverse. En los aplazados de liga de la beta anterior se respeta el gasto ya descontado. Los cargos y los premios se redondean a euros enteros.
- Los premios anteriores por clasificación se sustituyen por el patrocinador deportivo. Los ingresos comerciales y los derechos de televisión quedan excluidos.

### Estadios y asistencia

Se usan 468 registros de FC 26 y 183 de FIFA 19. Las entradas de primera a decimotercera cuestan €68, €52, €41, €33, €28, €24, €20, €17, €15, €12, €9, €6 y €4.

En **Finanzas → Estadios** podés descargar un TSV con todos los aforos y actualizar uno o varios mediante las columnas `id_club_fifa` y `capacidad`. Usá números enteros sin separadores de miles. La importación valida todos los registros antes de aplicar el cambio. Cada recaudación conserva la asistencia, el aforo y la tarifa utilizados en esa fecha. Esta opción sirve para corregir la base de datos. Durante una obra, esperá a la inauguración antes de corregir el aforo de ese estadio.

### Ampliar el estadio

En **Finanzas → Ampliar estadio** podés elegir una inversión o delegar la decisión. Los favoritos empiezan en modo manual y el resto en automático. La elección explícita de cada club se conserva al cambiar de temporada.

En partidas con las reglas de LUF 2.4 o posteriores, el coste de una obra nueva es localidades adicionales × precio de entrada de la división × 25 × factor de capacidad × factor de ampliación, redondeado al euro.

| Aforo actual | Factor de capacidad |
|---:|---:|
| Hasta 10.000 | 1,00 |
| Hasta 20.000 | 1,10 |
| Hasta 40.000 | 1,20 |
| Hasta 60.000 | 1,30 |
| Hasta 80.000 | 1,40 |
| Más de 80.000 | 1,50 |

| Localidades nuevas sobre el aforo actual | Factor de ampliación |
|---:|---:|
| Hasta 10 % | 1,00 |
| Hasta 20 % | 1,10 |
| Hasta 30 % | 1,20 |
| Hasta 50 % | 1,35 |
| Más de 50 % | 1,50 |

Las partidas clásicas conservan la fórmula anterior. Las obras ya contratadas conservan su coste, capacidad adicional y plazo. Las opciones existentes siguen siendo 1.000, 2.500, 5.000, 10.000 y 20.000 localidades.

El pago es al comenzar, con una obra por club y hasta 120.000 localidades. Durante los trabajos se habilita el 90 % del estadio. Cada día cerrado, incluidos descansos y selecciones, descuenta un día de obra. La gestión automática evalúa las últimas cinco localías de liga sin obras, requiere una media de ocupación de al menos 85 % y deja en caja al menos el 75 % del saldo anterior y diez gastos de plantel. La sección Noticias registra el inicio y la inauguración.

### Entrenar a un jugador

En **Planteles** o **Jugadores** elegí **Programar +1**. En el próximo cierre se comprueba nuevamente el presupuesto y el potencial. Para un global de llegada de hasta 50, 55, 60, 65, 70, 75, 80, 85, 90, 95 o 99 se pagan respectivamente €25.000, €75.000, €125.000, €200.000, €500.000, €750.000, €1.000.000, €1.500.000, €2.250.000, €3.500.000 o €5.000.000.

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

Al renovar se calcula el premio sobre la plantilla más cara de la división. El campeón recibe 6 %, los ascendidos del segundo al quinto 4 %, los demás ascendidos 3 % y los puestos segundo a quinto de la primera 1 %. Superar el objetivo agrega 2 %.

En Campeones, Alternativa y Favoritos completados, los porcentajes deportivos son una cuarta parte de los equivalentes sobre la referencia de la división de cada club. Campeones usa su clasificación final y carece de ascensos. En Favoritos, el grupo determina el objetivo y la clasificación al playoff equivale al ascenso. El campeón del playoff recibe la categoría de campeón en lugar de la de grupo. El premio por superar el objetivo es acumulable.

En Copa, cuartos, semifinal, final y título aportan 0,10 %, 0,15 %, 0,20 % y 0,40 % de la plantilla más cara del mundo. Ante rivales al menos 12 puntos superiores, ganar aporta el 100 % de la base por victoria local y empatar el 50 %. Se suma 25 % por marcar y otro 25 % por recibir hasta dos goles. Con más de 20 de diferencia se multiplica por 1,5 y con más de 30 por 2. Todo el patrocinio deportivo comparte un límite de €80 millones por club y temporada. El resto de ingresos es independiente.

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

La Copa Universal paga €200.000 por superar la preliminar e incrementa el premio €200.000 por fase hasta €2.000.000 por ganar la final. Alternativa, Favoritos y Campeones pagan el 50 % de los importes de la división del club, incluidos los adicionales.

## Verificación

- `node v2/control22.cjs` comprueba el calendario, los aplazados, la ausencia de efecto del técnico, los contratos, los cupos, las multas y las finanzas.

- `node v2/inicio.cjs` prueba la migración con almacenamiento en memoria, el acta individual, las vistas nuevas, la restauración y la generación de TSV.
- `node v2/economia.cjs` verifica fórmulas, premios, migración de aplazados y actualización de estadios.
- `node v2/jugadores.cjs` verifica el orden, los filtros, las sedes, la compatibilidad y las estadísticas de los cuatro torneos.
- `node v2/inversiones.cjs` prueba las tarifas, los límites, la restauración y las obras automáticas y manuales.
- `node v2/temporada.cjs` verifica actas, aplazados, distinciones, editor, comparador, objetivos, primas, ofertas simultáneas y movimientos por intercambio.
- `node v2/balance.cjs` simula cinco temporadas y coteja los movimientos de cada club con sus partidos y saldos.
- `node v2/prueba.cjs` ejecuta dos temporadas con semilla fija, seis mercados, partidos aplazados, Favoritos, Copa y Campeones. Verifica la integridad de los planteles y que la restauración no aplique los cambios por segunda vez.
- `python v2/browser.py` requiere Playwright y Chrome. Comprueba los formularios y la persistencia en un navegador de prueba.

## LUF 2.6.0 — Fase 1 (reglamento prospectivo)

La partida de 2.5.1 se abre en el mismo almacenamiento. La migración añade metadatos correspondientes a la fecha actual: no reinicia calendario, jugadores, clasificación, favoritos, resultados, saldos, contratos, obras, escudos, noticias ni registros ya liquidados. No se vuelven a cobrar multas anteriores. En una temporada ya avanzada se usan los datos iniciales de global disponibles y los planteles y recursos que existen al migrar; los objetivos se congelan hasta la renovación siguiente. Las partidas clásicas mantienen los reglamentos deportivos históricos.

* **Resultados:** Mis clubes y la ficha existente muestran el partido de hoy, el resultado provisional simulado o manual y el marcador cerrado. El historial mantiene únicamente los resultados oficiales. Se conserva la simulación original incluso si se reserva el encuentro; el modo diferencia permite empezar FIFA con el handicap y registrar el resultado final incluyéndolo. Si no existe una simulación previa no se inventa. Se puede asignar equipo manejado también en aplazados, Favoritos y Campeones. Los goles que falten se simulan con participantes reales. Divididas destacadas (+0,15) para defensa/mediocampo y atajadas (+0,25) para arqueros, máximo +1,50 de nota por jugador y nota total 10. La información no cambia estadísticas hasta el cierre.
* **Mercado:** cobertura natural única por titular y relevo (22 plazas objetivo), salidas e incapacidades previstas, después global superior al del club. Se estima coste total incluyendo mantenimiento, edad/potencial, rendimiento e interés; se reservan cupos y dinero por ofertas pendientes automáticas. Se conservan los límites de 35 futbolistas, 4 altas y 15 propuestas, máximo 3 arqueros y un cambio por temporada. Los intercambios y libres se mantienen. Los compradores pueden ofrecer por encima del valor, con una contraoferta del vendedor y hasta dos propuestas del comprador. En el cierre acelerado no se sustituye una decisión manual pendiente.
* **Precios mínimos orientativos:** reserva 50%, promesa 100%, suplente 75%, rotación 90%, titular 120%, estrella 150%. Descuento condicionado por transferibilidad, solicitud de salida, último año, situación económica e intercambio; piso excepcional 35% y protección de posiciones esenciales. Las primas y contratos previamente aprobados no cambian. Las primas se siguen separando del precio pagado al club.
* **Valoración:** el multiplicador de forma se mantiene entre 0,70 y 1,30 con cambio neto de hasta ±10% por apertura, según rendimiento, juventud con minutos, actuaciones internacionales, falta de minutos, lesiones y vencimiento del contrato. Se combina con el valor por global/edad y la bonificación previa de once ideal, sin alterar el global por ese cálculo. No se repite el premio de la misma ventana.
* **Deuda:** primer movimiento por partido del club cuando su saldo sea negativo; 5% del saldo negativo al cierre del encuentro anterior, limitado al saldo negativo actual si ha recuperado dinero. Si no existe una deuda anterior registrada, se usa el saldo con que empieza el partido. Ayuda deportiva según el resultado (no acumulativa), también 10% al ganar de visitante ante un rival más débil. Sin multa en descansos ni por convocatorias nacionales. Plan gradual de venta de excedentes, restricciones y refinanciación cuando el déficit alcance 30% del valor de plantilla: cada tres temporadas como máximo, interés 10%, 100 cuotas que vencen por partidos, principal separado. Una cuota vencida sin caja positiva permanece pendiente dentro de la deuda refinanciada, sin convertirse automáticamente en saldo operativo negativo; se abona del saldo positivo después del partido. No implica condonación automática. Rescisión programable de jugadores con indemnización del 5% por año restante, máximo 25%; vencimiento natural exento.
* **Aforo y directiva:** lleno si el rival supera en 20 o más puntos al local, clásico, final de Copa o últimas cinco jornadas con posibilidad matemática de título. Otros bonos por rival y fases decisivas, respetando el aforo utilizable. Objetivo congelado 40% global, 25% plantilla, 20% historia reciente y 15% recursos. Mantiene el despido por la regla existente de nueve partidos ponderados sin ganar; permite preparar candidatos antes bajo presión. No se modifican las capacidades ni las obras ya contratadas.
* **Clima simplificado:** ventaja temporal local de 0 a 3 puntos en el motor, sin cambiar global permanente, premios ni mérito deportivo. Brasil tiene clima tropical general y Rusia clima continental frío general. Noruega, Suecia, Finlandia e Islandia fríos; Dinamarca se clasifica como frío templado. Se usa el mes de la fecha efectiva, incluidos aplazados y Naciones. Cero en sedes neutrales y entre climas iguales. No usa datos meteorológicos en vivo.
* **Interfaces:** las tres primeras columnas de Central de mercado quedan fijas, filtro de concretadas combinable con favoritos y posición del futbolista en propuestas/movimientos. Se elimina la edición del nombre del entrenador. La edición de estadio se conserva hasta auditar sus nombres.
* **Preparación de premios:** se conservan acumuladores compactos por competición y temporada desde la actualización, incluyendo minutos, nota, puesto, contexto y selección. El archivo previo no se completa con datos ficticios. La elección de premios y su presentación, noticias de jugadores, estadios y rivalidades corresponden a la Fase 2. Auditoría general, Fase 3.

Pruebas: `fase26.cjs`, regresiones de versiones anteriores con `pruebas.cjs`, simulación de tres temporadas en `anual24.cjs` y comprobaciones de navegación/edición en `browser.py`.

## 2.6.0 · Fase 2

* Trayectoria → Premios individuales. Con el calendario anual activo, la pantalla calcula diez premios y el once ideal por división, torneo y en conjunto. Muestra los criterios y la fecha de cobertura. La renovación guarda los datos del cierre. Las distinciones no alteran contratos, dinero ni globales. El corte sub-22 y el mínimo del 25 % son criterios de esta versión.
* Noticias prioriza las competiciones. Desde esta actualización se registran hasta 100 novedades por sección de jugadores y cinco titulares al día. Se puede filtrar por favoritos y abrir la ficha del protagonista.
* [Estadios](SEDES.md) recoge las 539 sustituciones de nombres genéricos. Se mantiene el nombre elegido por el usuario. Se preservan las capacidades, las obras y los nombres de la base original. Los nombres históricos no pretenden reproducir los patrocinios de hoy.
* Rivalidades permite activar individualmente clásicos y propuestas para equipos sin rival. Se preservan los clásicos del catálogo y las decisiones anteriores. Los cruces nacionales generados afectan el ánimo en ±3 y los internacionales en ±2 frente a ±4 del clásico importante. Las propuestas se recalculan según globales y países, sin reescribir fechas anteriores.
* Referencias de clásicos: [MLS](https://www.mlssoccer.com/news/mls-rivalries-schedule), [derbis del Rin](https://www.bundesliga.com/en/bundesliga/news/rhine-derbies-explained-borussia-monchengladbach-cologne-bayer-leverkusen-17674), [norte de Alemania](https://www.bundesliga.com/en/bundesliga/news/hamburg-werder-bremen-a-history-of-the-nordderby-north-germany-19024/).

### Fase 1.1 · Mercado deportivo

Consulta el desglose de las probabilidades al cotizar un jugador o intercambio. El buscador de intercambios muestra las cuatro estimaciones independientes. El uso de prima y duración representa las condiciones económicas existentes (no se simula un sueldo individual). Una contraoferta automática puede mejorar el factor económico, pero no obliga al vendedor a aceptar. Se conservan los contratos, las cuotas independientes 4+4 y el calendario de respuestas.

### Fase 2 · Vestuario, cohesión, precontratos y entrenadores (2.8.3)

* Satisfacción: comienza en 50; sólo partidos en que el jugador estaba disponible, últimos diez, con un mínimo de tres antes de ajustar. Objetivos de minutos (90 por partido): estrella 80 %, titular 65 %, rotación 40 %, suplente 20 %, promesa 15 %, reserva 0 %. Variación por partido: diferencia entre participación y objetivo multiplicada por ocho, limitada a ±3, más 0,15 si quedan varios años de contrato; reserva +0,25 o +1 si juega. Una incorporación competidora puede reducir 3 puntos. No cambia su ánimo ni sus notas. Afecta el factor de oportunidades del mercado, no las ponderaciones aprobadas en 2.8.2.
* Cohesión: continuidad reciente del once 40 %, antigüedad media 30 %, estabilidad de plantilla (movimientos últimos 90 días) 20 %, continuidad del DT 10 %. Antigüedad de plantilla y DT escala hasta 365 días. En una partida sin datos históricos se usa una referencia neutral del 60 % para antigüedad y continuidad inicial del once; no se inventan minutos ni partidos. Bonus de global efectivo: 90–100 +1; 75–89 +0,50; 60–74 +0,25; 40–59 0; 25–39 −0,50; 0–24 −1.
* Precontratos: desde J60, último año, hasta cuatro por club y temporada. Prima 20–40 % y contrato 5 % por año (1–3 años); sin pase, se cobra al incorporarse. La firma impide renovaciones y transferencias ordinarias, reserva plaza, cupo de primera ventana y, si vence más tarde, cupo de llegada. Si el contrato vence antes de cerrar la temporada, permanece hasta el inicio siguiente; si vence en una ventana posterior de la siguiente temporada, llega al vencimiento real. No se rescinde anticipadamente. En caso de incumplimiento de saldo, cupo o cobertura reglamentaria no se ejecuta. Los clubes automáticos pueden proponer ofertas; el jugador procesa su respuesta al avanzar una instancia. Se mantiene el límite independiente de 4 compras/libres y 4 intercambios.
* DT: tablas de resultado por diferencia de global permanente visibles en el panel de entrenadores, 55–100, penales como empate; Favoritos 50 % sin rachas. Bonos y sanciones por rachas a los umbrales de 3/5 y premios deportivos por competición. Una derrota normal ante rival ≥20 superior no aumenta presión ni racha negativa. Desempleo: 30 días de gracia, luego −0,50 cada otros 30, máximo −5; al migrar se mantiene el valor vigente de los libres (mínimo 55). El valor económico sigue la fórmula existente. Se mantienen tarifas y umbrales de despido anteriores.
* No se reinicia la partida ni se modifican resultados, finanzas o plantillas anteriores, salvo el mínimo de global de los entrenadores. El estado de los nuevos sistemas se valida al cargar.

### 2.8.4 · Mejoras de intercambios

La pantalla muestra el saldo de tu club y un resumen de cobertura natural de cada puesto (titulares y relevos), con déficit o excedente frente al mismo objetivo de Dirección. Las posiciones secundarias pueden aparecer en varias coberturas; un excedente no implica que una salida sea reglamentariamente posible. El botón de regreso conserva el club seleccionado. Cada tabla de candidatos fija Jugador y Global durante el desplazamiento horizontal. No se modifica el motor de ofertas ni la partida.

### 2.9.0 · Fase 1 de interfaz

El aviso del mercado enlaza con su central y distingue mercado abierto, última jornada y mercado cerrado. En cada ficha se puede navegar entre Plantel, Dirección, Finanzas, Entrenadores, Jugadores, Objetivos, Liberados y Estadísticas. Dirección separa Resumen, Negociaciones, Refuerzos, Administración e Historial. La cobertura muestra el número disponible respecto de titulares y relevos naturales; tocá un puesto para ver el detalle. Mis clubes mantiene el partido actual o el último resultado oficial, y ofrece tarjetas o tabla con seis órdenes de visualización. En Inicio se muestran hasta cinco avisos prioritarios y diez noticias de resultados, con acceso a las restantes. Los ajustes de vista son temporales y no forman parte de la partida.

### 2.9.0 · Fase 2 de interfaz

Noticias separa cinco secciones, en este orden: Competiciones, Resultados seguidos, Jugadores, Mercado y movimientos, Configurar noticias. Los resultados conservan sus escudos y marcador. Cuando existe un acta del encuentro de la temporada actual, se muestran las mejores notas y goleadores registrados; la versión completa también puede destacar asistencias, paradas e intervenciones y abrir las actas disponibles. En caso de empate en la mejor nota se informa más de un jugador, hasta dos nombres y el resto como cantidad. El historial de actas tiene retención limitada: una noticia sin el acta correspondiente no reconstruye estadísticas; si sólo existe la de un equipo, se identifica explícitamente. El inicio muestra una versión breve y enlaza directamente a Resultados seguidos.

Plantel reúne el once principal con la situación de la plantilla; la búsqueda por nombre o ID, los filtros de posición natural y estado y el orden de columnas no modifican los jugadores. Finanzas muestra el saldo y los gastos primero y conserva los movimientos fechados, filtros, negociación de deuda, estadio y patrocinio. Entrenadores conserva sus controles y evaluación. El calendario muestra sus cuatro instancias; las flechas sólo consultan fechas, no procesan mercado ni partidos. Los filtros y las pestañas son temporales. No se cambia la clave ni el formato de guardado.

### Exportar para FIFA 19 (LUF-FIFA19-SYNC)

Backup general → Exportar para FIFA 19. Conserva el exportador anterior de vínculos, pero añade los archivos deportivos del conversor. [Especificación de los TSV, ZIP, alineaciones opcionales y validación](../LUF-FIFA19-SYNC.md). Los datos se leen en el momento de la descarga sin modificar la partida.

## 2.10.3 · Rivalidades

El catálogo corregido sustituye las propuestas dinámicas de 2.6.0: 362 pares activos por defecto (101 históricos de LUF, 20 reales adicionales, 237 nacionales artificiales y 4 internacionales artificiales). Las bajas y las intensidades decididas por el usuario conservan prioridad. La migración se realiza después de reconstruir la partida, a partir del siguiente cierre del diario. La pantalla permite filtrar, editar, desactivar y reactivar. No se reinicia la partida. [Auditoría y compatibilidad](LUF-2.10.3.md).
