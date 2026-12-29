# Base AI Study: regresiones CI v2
Ante cada push a una rama it/IT-* que contenga este workflow, GitHub Actions ejecuta Node, las suites locales de Playwright de la rama y QA-005-08 (estado y UI). No se activa en master, producción ni por horario. No usa IA, credenciales de alumnos ni red de producción. Acciones fijadas a commits conocidos; permisos de contenido de solo lectura y sin credenciales persistentes. No publica, despliega ni integra ramas.

## Evidencias y contrato de relevo
- GitHub Actions por HEAD exacto y evento push: comprobar resultado, job y línea BAI_CI_RESULT; contiene JSON schema 2 (SHA, árbol, checks, estado automático, run ID, checkout limpio, QA independiente PENDIENTE y publicación NO_AUTORIZADA).
- Ante error, consultar BAI_FAILURE_DETAIL y artefacto baseai-regression (report.json, report.md y logs, 14 días). Si falta JSON, el SHA no coincide, instalación falla o falta evidencia: validación incompleta. No transferir resultados entre SHA.
- FALLOS_AUTOMATICOS: corregir errores en la rama, nuevo push y nueva ejecución. REGRESIONES_SUPERADAS: solo permiso para continuar con QA independiente, nunca aprobación de QA ni publicación.
- No repetir automáticamente baterías idénticas con IA si existe evidencia íntegra del SHA vigente; QA puede repetir o ampliar controles independientes pertinentes según riesgo. QA revisa también diff, pruebas, pedagogía, accesibilidad, privacidad, evidencia visual y procedencia. No alteres los tests para ocultar defectos.
- QA-005-08 incluye 504 casos de estado en W2-W8 (negativos invisibles y positivos multilingües) y 20 de UI en W2/W8, dos dimensiones. El positivo actualmente verifica crédito de apuntes visibles bajo el contrato existente y conservación del texto; si se sustituye deliberadamente ese contrato por evidencias de dominio más exigentes, QA debe ajustar esa prueba positiva con un caso que cumpla el nuevo criterio, nunca quitar los negativos por conveniencia.
- CI no acredita dispositivos físicos. Cualquier nuevo script de navegador debe revisarse por privacidad y alcance antes de incorporarlo.

## Local
Git, Node 24, Python 3.12 y Playwright 1.62.0, Chromium instalado:
```bash
python qa/run.py --repo . --expected-sha "$(git rev-parse HEAD)" --output /tmp/baseai-ci
```
Desde un checkout limpio. Puede usarse BAI_CHROMIUM para un navegador compatible local. Requiere que el output esté fuera del checkout. 

## Ramas nuevas
Senior conserva los cinco archivos de CI y la configuración limitada a it/IT-*. Si la nueva base aún no los contiene, copia exactamente los archivos de una versión de CI validada antes del primer push. No trasladar el workflow a producción automáticamente. IT-006 y las ramas que no sean de desarrollo quedan intactas.
