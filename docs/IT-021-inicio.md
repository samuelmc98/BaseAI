# IT-021 · Inicio del campus

Decisión del 31 de diciembre de 2026. Se conserva la dirección del campus, las ocho semanas disponibles y el resto del programa. La portada y el programa destacan las doce primeras clases y muestran su propio contador. Las doce preguntas de transferencia permiten razonar con un caso distinto antes de abrir la explicación. Se mantienen los requisitos de aprobación, el historial y los identificadores de los ejercicios.

Los cuatro borradores legales se retiran del árbol publicado cuando se integre esta rama. Se pueden recuperar en el historial de Git. La interfaz recuerda el idioma en este navegador. La traducción se entrega con la web, sin APIs ni modelos en tiempo de ejecución. El código de los ejercicios y los datos escritos por el estudiante se conservan. Se aceptan títulos de plantilla en los dos idiomas. El resumen de un reto finalizado se puede guardar desde Revisa si aún no hay apuntes.

## Validación

- tests/qa_bilingual.py recorre las tres vistas de las doce clases, las secciones generales y cinco laboratorios. También admite un archivo de salida y un ancho de pantalla como argumentos.
- tests/qa_first_steps.py resuelve los retos en la interfaz inglesa, los dos controles, las seis funciones y las evaluaciones prácticas. Verifica los cambios de idioma, la persistencia, las descargas y el contador de doce clases.
- Los controles de cobertura detectan textos sin correspondencia. La equivalencia de las instrucciones, las respuestas y la retroalimentación requiere además revisión de contenido. La traducción heredada de IT-017 tiene entradas automáticas pendientes de revisión, especialmente variantes, errores, exportaciones y material posterior a la segunda semana. Mantener la publicación bloqueada hasta completar esta revisión.
