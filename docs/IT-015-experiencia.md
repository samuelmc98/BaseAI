# IT-015 · Experiencia y QA por impacto

- Semana 1: se retira la interfaz de los talleres y repasos sustituidos por IT-014. No se elimina ninguna evidencia, XP, apunte, borrador ni progreso guardado. Semana 2 en adelante conserva sus talleres actuales.
- Fases: la fase actual se señala explícitamente, las futuras son estados pendientes no interactivos, las anteriores se consultan en solo lectura (respuestas propias, sin soluciones ni desbloqueo). Se mantiene la evaluación original y la prevención de edición de predicciones.
- Interfaz: paleta cálida verde, terracota y malva, navegación y superficies consistentes, foco de teclado, versión clara/oscura y movimiento reducido. Se conserva la ilustración original del itinerario.
- QA: comparar los cambios con el SHA validado de referencia; ejecutar pruebas de impacto nuevas/cambiadas y dependencias afectadas. No repetir pruebas de temario, motores de calificación o persistencia sin cambios. CI compara con la base publicada; una dependencia sin clasificar exige cobertura ampliada, nunca falso aprobado. Una revisión completa deliberada sigue disponible sin --base-sha.
- Los recorridos qa_criterio.py y qa_limites.py se conservan como evidencia histórica de módulos ya retirados del aula, no como regresiones vigentes. Sus pruebas unitarias de compatibilidad se conservan. qa_pages.py mantiene su regresión de áreas activas, con opción --smoke-only para la comprobación modificada.
- La publicación sigue requiriendo decisión del propietario sobre el SHA validado; el CI no publica.
