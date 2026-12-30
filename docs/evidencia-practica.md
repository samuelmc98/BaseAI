# Evidencia práctica del campus · IT-013 (Rediseño completo de Semana 1)

El recorrido y las prácticas demostradas son estados diferentes. El expediente local v2 conserva sesiones, notas, borradores, notas semanales, intentos y XP; `evidence` almacena evidencias versionadas (`v: 1`/`v: 2` heredadas y `v: 3` para los 6 retos interactivos de la Semana 1) sin migrar ni borrar datos previos.

## Tres estados visibles

El estado visible de cada sesión se calcula en vivo (`BaseIA.CampusState.sessionState`) desde la evidencia y el avance guardado:

- **Pendiente:** la sesión no está completada ni hay evidencia superada sin pistas.
- **Recorrida:** la sesión está completada (`done === true`), conservando todo el progreso histórico. Un apunte libre como «nubes verdes» en S2D1 marca *Recorrida*, nunca *Competencia demostrada*.
- **Competencia demostrada:** se superan los criterios críticos del reto **sin pistas**.

Reglas comunes vigentes:

- Cada reto de la Semana 1 ocupa el bloque central de `Practica` (45–75 minutos de las 2 horas).
- Repetir tras cerrar un intento rota a una variante distinta para evitar memorizar la solución.
- El texto libre se muestra como «redacción pendiente de revisión»; su longitud no puntúa.
- Máximo 20 XP por sesión, una sola vez; *Siguiente clase* permanece siempre disponible.

## Los 6 retos interactivos de la Semana 1 (`js/modules/semana1-retos.js` · `v: 3`)

- **Día 1 · La reunión antes de programar (45 min · Gimnasio):** constructor de preguntas bloqueantes con dos interpretaciones + autoevaluación frente a 5 ambigüedades + 8 predicciones cerradas + clasificación de 8 evidencias (crítica: «Sin evidencia sobre la lista») + priorización de 3 riesgos.
- **Día 2 · Cazar siete versiones defectuosas (45 min · Aparcamiento):** particiones y laboratorio de *mutation testing* donde el alumno diseña hasta 10 casos (incluyendo decimales y residentes) y los ejecuta contra 7 versiones defectuosas ocultas hasta cazarlas todas y explicar qué regla rompe cada una.
- **Día 3 · Tres quejas y ningún dato (50 min · Restaurante):** calentamiento sin apuntes + app interactiva de reservas (crear, editar, cancelar, aforo) + constructor de 2 tickets verificados por un reproductor automático desde cero que rechaza cualquier paso sobrante + respuesta al falso defecto de 30 caracteres.
- **Día 4 · Versión C con el reloj en contra (50 min · Carrito C):** tablero interactivo de 12 pruebas con reloj simulado de 25 min, aviso de Producto sobre la campaña de cupón, predicciones bloqueadas, consola de versión C con 3 variantes ocultas (`sinCupon`, `acumula`, `sinStock`), veredictos y decisión de bloqueo.
- **Día 5 · Auditar a un agente de IA (45 min · Fichas de incidencias):** calentamiento BVA al céntimo (`29,99 / 30,00 / 30,01`) + auditoría de 6 afirmaciones contra el registro literal (crítica: afirmación inventada) + app exploratoria viva con 3 variantes ocultas de pérdida de datos + reescritura del encargo con oráculo y criterio de bloqueo.
- **Día 6 · Auditoría completa de un producto nuevo (75 min · Taquilla de cine, sin pistas):** detección de ambigüedad, diseño y ejecución de hasta 12 casos en un mapa interactivo de 12 butacas con 2 de 5 defectos ocultos, tickets verificados contra los casos ejecutados, recomendación vinculada a evidencia y defensa bajo presión del estreno.

## Semanas 2 y 3 (conservadas)

- **S2D1 (piloto 3 estados):** conversión y suma en JavaScript (`Number(x) + 5`).
- **S2D3, S2D4, S2D5 y S3D5:** recuperación espaciada, traza de contador (BR-004), depuración (BR-005) y auditoría de prueba de API sugerida por IA (BR-007).
