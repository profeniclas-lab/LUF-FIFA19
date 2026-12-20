# LUF 2.0 · Versión de validación

Abrí el archivo `index.html` **de esta carpeta v2** después de extraer el ZIP completo de la rama. Mantené los archivos juntos. La página de la raíz sigue siendo la versión 1.4.

## Primera partida

Al detectar una partida 1.4 en el mismo navegador y origen, la aplicación ofrece copiar favoritos, clubes seguidos, escudos, colores y rivalidades. La temporada comienza de cero. Si probás la versión descargada y tu partida está en GitHub Pages, exportá primero un JSON desde la versión 1.4 y elegilo en **Backup general → Preferencias de LUF 1.4**. El botón general de restauración espera una partida 2.0 completa.

Las dos versiones usan claves separadas en el navegador y nombres distintos para las copias de Drive. Para usar Drive hace falta un origen web autorizado. Guardá una copia JSON antes de cambiar de navegador o ubicación.

## Partidos y planteles

- En **Planteles** aparecen el once probable y las estadísticas. Tocá un jugador para consultar su evolución y seguirlo.
- En el formulario de resultado abrí **Alineaciones y acontecimientos de FIFA**. Seleccioná los titulares y registrá goles, asistencias, tarjetas, cambios y lesiones. Si indicás que completaste los cambios, las tarjetas y las lesiones, esos hechos dejan de simularse para ese equipo. Los goles faltantes se asignan hasta completar el marcador. La nota siempre se calcula. Los minutos admitidos son 1 a 90.
- POR no se lesiona. El máximo de ausencia por lesión es de veinte partidos del club, sumando torneos. Las sanciones por tarjetas se cumplen en el torneo correspondiente. Las posiciones nuevas requieren 900 minutos y promedio mínimo de 6,5.
- Las fichas se identifican por ID FIFA. Se incluyen los 7.200 libres y ambos Malcom. Los valores monetarios son de simulación.

## Mercado

En la **Central de mercado** elegí el club antes de buscar refuerzos. Podés delegar por separado las ofertas y las respuestas para cada favorito. Los clubes empiezan en modo automático. Para presentar una oferta, abrí **Jugadores**, seleccioná una ficha y elegí el importe y el jugador de intercambio si corresponde. Tanto los jugadores como el club de destino pueden rechazar la operación. Las ofertas sin respuesta manual vencen al cierre.

Las ventanas comienzan al cerrar J30, J60 y J90 y terminan al cerrar J34, J64 y J94. En la primera ventana, al cierre de J32 se liberan arqueros excedentes y los planteles que aún superan 24 bajan a 21. Los puestos indispensables tienen prioridad sobre el orden de minutos y global. El TSV de cambios permite revisar diferencias respecto del FIFA original. No escribe en la base del juego.

## Finanzas

Una jornada de liga cerrada genera un cargo del 0,5 % del valor de cada plantel, incluso si descansa. Una copa, otra competición o resolver un partido aplazado no genera un segundo cargo. Los resultados aplazados pagan el premio cuando se resuelven. Las bonificaciones de cada partido aparecen sumadas en el mismo movimiento. El saldo negativo impide compras que requieren desembolso. El tope de acumulación limita los premios de final de temporada.

| División | Victoria local | Victoria visitante | Empate visitante | Favoritos local |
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

La Copa Universal paga €200.000 por superar la preliminar e incrementa el premio €200.000 por fase hasta €2.000.000 por ganar la final. El 50 % de Favoritos se aplica también a los adicionales. Campeones usa los importes de la división del club.

## Verificación

- `node v2/inicio.cjs` prueba la migración con almacenamiento en memoria, el acta individual, las vistas nuevas, la restauración y la generación de TSV.
- `node v2/prueba.cjs` ejecuta dos temporadas con semilla fija, seis mercados, partidos aplazados, Favoritos, Copa y Campeones. Verifica la integridad de los planteles y que la restauración no aplique los cambios por segunda vez.
- `python v2/browser.py` requiere Playwright y Chrome. Comprueba los formularios y la persistencia en un navegador de prueba.
