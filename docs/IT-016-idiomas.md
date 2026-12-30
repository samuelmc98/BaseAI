# IT-016 · Español / English
> Superseded for release purposes by IT-017: no on-device model download is allowed. IT-016 is not authorised for production.

- El tema oscuro es predeterminado si no hay una preferencia previa; claro se conserva si se eligió explícitamente. Ambas vistas comparten la paleta IT-015.
- El selector ES/EN de la cabecera conserva el idioma localmente y cambia únicamente la presentación del documento. Los datos académicos, respuestas, valores de formularios, código y expedientes permanecen en su idioma original.
- El catálogo revisado incluye la interfaz principal, portada, lecturas iniciales y etiquetas del primer reto. Se utiliza la API de traducción local del navegador cuando está disponible; si no, un worker de origen propio ejecuta Marian ES→EN (Transformers.js 3.8.1 y Xenova/opus-mt-es-en, cuantizado WASM). La primera descarga requiere conexión y puede superar 100 MB. Los recursos se obtienen del CDN/Hugging Face; el código no envía el texto a un servicio remoto de traducción.
- Las páginas independientes de laboratorios y documentos legales conservan su propia versión; no se ha creado una edición legal inglesa ni se han traducido los archivos/expedientes exportados.
- La traducción automática no sustituye la revisión docente de todo el programa; en caso de discrepancia, ES es el material canónico.
- QA: el fixture de worker comprueba conmutación, foco, persistencia, navegación y recuperación de error; no evalúa calidad lingüística. Verificación separada del worker real con dos frases QA, Chromium. No equivale a validación física en iOS.
