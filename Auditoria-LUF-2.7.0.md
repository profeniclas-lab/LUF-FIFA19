# LUF 2.7.0 — Fase 3 · Auditoría general
Fecha: 27/12/2026. Base auditada: `d6f700d5b8f869d60a9bfa211d35e7dacd9a11b0` (Fase 2.2). Alcance: aplicación web, motor, datos, compatibilidad, publicación y riesgos de equilibrio. No se accedió a la partida personal del usuario ni se reinició, recalculó o modificó su historial. Las partidas de prueba son aisladas y reproducibles.

## 1. Alcance funcional y regresiones

| Área | Reglas y comportamientos contrastados |
|---|---|
| Deportivo y calendario | 13 divisiones, ascensos/descensos, Liga, Copa, Campeones, Favoritos y Naciones, pendientes/aplazados, preparación, simulación, cierre y avance, clima de Brasil/Rusia por país, registros manuales y penales. |
| Gestión de planteles y DT | Cupos, alineaciones y eventos ordenados por global general, contratos, lesiones/sanciones, entrenadores y global del DT, posiciones, histórico, evolución y distinciones. |
| Mercado | Ventanas y respuestas en cada avance, límite de incorporaciones, objetivos sin cupo, búsqueda de 70 % y global descendente, fichajes libres, intercambios con continuidad contractual y compensación, contraofertas y necesidades/excedentes. |
| Economía | Finanzas por fecha (histórico sin fechas no inventadas), premios de patrocinadores por victoria y fichaje, gastos, estadios, deuda, refinanciación y pagos. Las reglas aprobadas se conservan. |
| Análisis y noticias | Rendimiento global, filtros y goleadas/penales, favoritos, Mis clubes, seguimiento automático de jugadores, premios individuales y archivo histórico. |
| Fase 2.2 | Nota base 6,6, pisos 6,7 / 7,0 / 7,0 / 6,7, factores individuales, rendimiento por posición, rival y minutos, acciones defensivas, sin doble cómputo directo de ánimo; actas antiguas respetadas. |
| Datos y compatibilidad | Integridad referencial, carga de copias, almacenamiento local y concurrencia, navegación, recuperación, publicación y contratos de formato. |

La batería histórica `pruebas.cjs` reúne pruebas de las versiones y fases precedentes, además de `v2/auditoria270.cjs`. La batería de Chromium `navegador.py` incluye el nuevo ensayo `v2/auditoria_browser.py`. GitHub Actions registra su resultado en validación y main; no debe darse por homologado un flujo pendiente.

## 2. Integridad cuantitativa

- 651 clubes con identificadores únicos (51 en primera división y 50 en cada una de las restantes); 25.508 fichas de jugadores con identificadores únicos y referencias coherentes a sus clubes o condición de libres. En la partida de control inicial hay 18.171 jugadores inscritos en planteles.
- 211 selecciones, 46 disponibles en FIFA 19: 39 sin preferencia especial y 7 con preferencia existente. Se compararon individualmente las 211 filas del TSV aprobado, código de bandera, global y disponibilidad: cero diferencias. 5.490 cruces de una rueda de los grupos de Naciones, sin repetidos.
- Planteles iniciales entre 18 y 35, hasta tres arqueros; ninguna duplicación de jugador entre clubes en la muestra.
- Se generaron copias independientes con el código de 2.6.0 y 2.7.0 Fase 2.2, con 160 favoritos, dos clubes propios y un jugador seguido, partidos y fechas de selecciones cerrados. El nuevo código reproduce exactamente el JSON de ambas copias (15.495.395 y 15.880.179 caracteres) y permite continuar del día 12 al 18; los resultados y actas previas no cambian. El guardado posterior vuelve a restaurarse exactamente.

## 3. Hallazgos y correcciones

| Prioridad | Hallazgo comprobado | Resolución |
|---|---|---|
| Crítica | Un registro IndexedDB corrupto permitía que una llamada posterior a guardar sustituyera el guardado anterior por una partida incompleta. Reproducido con la versión publicada. | Se introduce bloqueo de recuperación, sin escritura ni exportación de estado incompleto. La única sustitución permitida es confirmar una copia JSON válida; se mantiene el control de revisión entre pestañas. Se verifican corrupción JSON y estructura inválida, rechazo de importación inválida, recuperación explícita y recarga idéntica en Chromium. |
| Alta | La validación de Naciones admitía marcadores provisionales fuera de rango, convocatorias incompletas y actas ausentes o inválidas, capaces de romper consultas y cierres. | Validación de posiciones, nacionalidad, convocatorias, índices, marcadores y estructura de actas; apoyo explícito a actas de 6 y 10 columnas. No inventa eventos perdidos ni recalcula notas. |
| Alta | La verificación de GitHub Pages sólo consultaba la página raíz y no fallaba al detectar una versión antigua. | Nuevo `verificar_publicacion.py`: en main requiere coincidencia byte por byte de los 22 recursos públicos con el árbol probado; reintenta la propagación y falla si no coincide. En rama de validación comprueba disponibilidad de la página publicada, no confunde esa página con el código de la rama. Los recursos modificados tienen nueva etiqueta de caché. |
| Crítica, abierta (regla económica) | Multa compuesta del 5 % por partido: deuda de algunos clubes aumenta hasta el límite de precisión entera de JavaScript. | Se conserva la regla pedida por el usuario. Alerta informativa cuando un importe alcanza el 90 % del límite exacto o lo supera. No modifica saldos, multas, cuotas ni refinanciación. No certifica exactitud financiera indefinida. |
| Observación | Evaluaciones mayores desde 2.2 pueden repercutir en progresión y valor de jugadores. | Medición reproducible, sin corrección de equilibrio no autorizada. |

## 4. Simulaciones de largo plazo

Dos semillas deterministas, 134 y 2027, tres temporadas completas cada una en la base auditada, con competiciones, mercado y finanzas automáticos. Saldos negativos al cierre:

| Semilla | T1: clubes / saldo mínimo | T2: clubes / saldo mínimo | T3: clubes / saldo mínimo |
|---|---:|---:|---:|
| 134 | 9 / −162.669.017 | 14 / −52.385.356.060 | 13 / −34.565.383.652.392 |
| 2027 | 9 / −204.628.391 | 15 / −243.224.639.869 | 19 / −150.818.738.337.246 |

La semilla 134 se prolongó más allá del tercer cierre: el primer saldo fuera del rango entero seguro apareció en la temporada 4, día 308, en Liverpool (−9.203.755.739.212.616). Se detuvo en ese punto para no seguir produciendo cifras inexactas. Es un resultado de simulación, no de la partida personal.

En ambas semillas, nota media de clubes 6,88, selección 6,84–6,85; al cierre de T3, global medio de jugadores 70,78, ningún jugador con 99, valor medio aproximado 4,24 millones. El JSON de la partida simulada a T3 es de aproximadamente 106 millones de caracteres. Este volumen depende del historial; no implica una capacidad ilimitada del navegador. Exportaciones periódicas recomendadas.

Evaluación individual, 100.000 muestras reproducibles (`v2/fase2722.cjs`): media 6,22 → 6,98 y notas ≥7,5 de 11,95 % → 35,80 %; notas 10 de prácticamente 0 % → 1,13 %. El resultado es compatible con la subida de la base, pisos y acciones aprobadas; exige observación posterior de precios, premios y progreso, no disminución de notas de oficio.

Prueba aislada de estrés contable: deuda inicial de 1.000.000, sin ingresos, gastos, ayudas ni refinanciación. Tras 470 partidos el saldo JavaScript se convierte en −9.098.523.403.865.498; el cálculo exacto con enteros es −9.098.523.403.865.497. Una diferencia de una unidad demuestra el riesgo que crece con el endeudamiento. El límite de enteros seguros es 9.007.199.254.740.991. No es una predicción de la partida del usuario; es un escenario controlado. La advertencia no repara cifras que ya perdieron precisión. Se recomienda decidir una futura reforma de multas/refinanciación y estudiar representación contable exacta con migración controlada. 

## 5. Reproducción y homologación

- `node pruebas.cjs`: regresión acumulativa completa, incluyendo las comprobaciones nuevas.
- `node v2/auditoria270.cjs`: integridad y caso financiero; `node v2/fase2722.cjs`: evaluación individual.
- `python navegador.py` (Chromium/Playwright): navegación, concurrencia, guardado, copias, restauración, protección de recuperación y flujos existentes.
- `python verificar_publicacion.py --branch luf-2.0-validacion`: disponibilidad de recursos.
- `python verificar_publicacion.py --branch main`: coincidencia estricta de los recursos desplegados. La publicación requiere validación de rama y verificación posterior de main.

Alcance de la certificación: compatibilidad probada con copias sintéticas y formatos históricos; no se examinó el JSON personal del usuario, una cuenta real de Drive ni todos los servidores externos de escudos. El soporte de Drive se prueba mediante los flujos simulados existentes. La auditoría no sustituye una sesión de uso del propietario. La deuda exponencial sigue abierta por decisión del usuario: constituye una reserva para la homologación económica a largo plazo, no un cambio encubierto del reglamento.

Para continuar: usar la misma dirección y navegador, esperar confirmación de guardado, conservar un JSON independiente antes de avanzar. Si aparece el bloqueo de recuperación, no iniciar una partida nueva: reintentar o importar una copia válida de confianza.
