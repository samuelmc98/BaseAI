# Piloto de QA automático de Base AI Study

Ejecuta regresiones sobre un checkout limpio y un SHA exacto con Python, sin modelos de IA. No escribe el repositorio, no publica, no fusiona y no usa cuentas ni datos reales. QA independiente sigue siendo obligatorio.

Uso local, desde el directorio que contiene el piloto:

```bash
python qa/run.py --repo /ruta/a/checkout --expected-sha SHA_COMPLETO --output /ruta/externa/resultados
```

Requisitos: Git, Node 24, Python 3.12, Playwright. Instalar Chromium mediante Playwright o indicar BAI_CHROMIUM a un binario disponible. Las rutas se interceptan. Los controles de navegador siguen siendo emulados.

El flujo GitHub Actions se limita a it/IT-009. Genera un resumen y un artefacto con JSON, Markdown y logs de cada prueba. Un estado automático verde no aprueba QA ni autoriza publicación. Si hay pruebas fallidas, el flujo marca error. Si vence el tiempo o no se puede arrancar el navegador, marca incompleto. La regresión QA-005-08 se añade como prueba del piloto.

Para integrar en otros trabajos, revisar el piloto, incluir los archivos de QA en la rama adecuada y extender de forma controlada el filtro de ramas. No incorporar este flujo a producción ni a ramas de tareas activas sin coordinación.
