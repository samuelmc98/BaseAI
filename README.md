# Base AI Study

Campus gratuito en español e inglés para aprender QA, JavaScript, pruebas web y evaluación de IA. La versión de esta rama contiene cuatro semanas con seis sesiones de dos horas cada una. La versión desplegada se consulta en [GitHub Pages](https://samuelmc98.github.io/BaseAI/).

## Probar localmente

Desde la raíz, ejecuta `python -m http.server 8080 --bind 127.0.0.1` y abre http://127.0.0.1:8080/ en un perfil de pruebas. Usa datos ficticios. El progreso se conserva en ese perfil y origen. Las exportaciones contienen texto sin cifrar. Guarda una copia privada antes de importar otra.

## Mapa del proyecto

- `index.html`, `css/` y `js/app.js` forman la interfaz estática. La portada declara el modo estático y restringe las conexiones. No necesita cuentas, API ni claves.
- `js/modules/campus.js` controla las semanas visibles y la navegación. `campus-state.js` conserva el expediente. Recorrido, controles y competencia demostrada son medidas distintas.
- `js/data/competencias.js`, `js/data/practicas.js`, `js/modules/semana1-retos.js`, `js/modules/taller.js` y `js/modules/evidence.js` contienen los ejercicios, rúbricas y corrección. La justificación abierta requiere revisión humana.
- `js/data/i18n/` y `js/data/review-en.js` traducen la presentación. El trabajo del alumno se conserva literalmente.
- `labs/runner.html` ejecuta ejercicios en un entorno aislado. Mantén las excepciones de ejecución dinámica fuera de la portada.

## Verificación y entrega

1. Ejecuta `node --test tests/*.test.cjs` en una terminal compatible con expansión de rutas. Para las pruebas de navegador consulta `.github/workflows/baseai-qa.yml` y `qa/README.md`.
2. Recorre los cuatro bloques con un perfil limpio. Comprueba los controles, el dossier, el cambio de idioma, ambos temas, teclado, recarga y recuperación de expedientes anteriores. Algunas pruebas amplían las semanas visibles solo dentro de su entorno aislado.
3. Trabaja en ramas de desarrollo it/IT-*. Revisa el resultado de Actions del commit exacto. Los controles automáticos no publican. La entrega a campus-qa-ia-2027 requiere revisión, prueba visual y autorización de la versión.
