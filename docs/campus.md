# BaseAI University — QA & AI 2027

Campus personalizado de aprendizaje con un itinerario de 40 semanas, 6 sesiones semanales y 2 horas por sesión (480 horas planificadas). Enero contiene 24 clases desarrolladas y 20 preguntas de control. Las semanas 5 a 40 disponen de guías semanales ampliadas, seis actividades específicas y controles de cinco preguntas con corrección. La teoría diaria de estos bloques se ampliará progresivamente con ejemplos técnicos y prácticas guiadas.

## Inicio local

Desde la raíz del repositorio, ejecuta:

```sh
python -m http.server 8080
```

Abre http://localhost:8080. También puede servirse desde cualquier alojamiento estático. No se precisa un backend para el campus, el cuaderno, las evaluaciones ni los laboratorios. Para el tutor en vivo se conserva la integración anterior y su configuración de backend. El campus funciona sin iniciar sesión. La biblioteca de IA original conserva su contenido y progreso independiente.

## Práctica

Los cuatro laboratorios ofrecen una simulación local de acceso y notas con defectos intencionales, expresiones y un validador JavaScript, casos HTTP simulados, y respuestas ficticias de IA con referencias. Los ejercicios no requieren introducir datos reales. El ejecutor de JavaScript utiliza un iframe sin acceso al origen de la página principal, una política CSP que impide conexiones de red y un worker con límite temporal. Si el navegador no admite este entorno, se puede practicar mediante las expresiones predeterminadas.

## Evaluaciones

Los 40 controles tienen cinco preguntas (200 preguntas en total) y corrección explicada. El mínimo para aprobar es el 80 %, se mantiene la mejor nota y pueden repetirse intentos. El progreso de una práctica se registra manualmente en el cuaderno. Las notas no constituyen una certificación oficial.

El expediente se guarda mediante almacenamiento local, por usuario si existe una sesión y por navegador en caso contrario. Existe exportación/importación JSON para respaldarlo o trasladarlo. No hay sincronización del nuevo expediente con el backend. Las notas de las cuatro semanas sustituidas de la versión inicial se archivan; las semanas posteriores conservan sus identificadores.

## Comprobaciones

```sh
node --test tests/campus.test.cjs
```

Las pruebas de Node cubren datos académicos, lógica de progreso, aprobación, persistencia simulada, cambio de perfil, migración y el código de ejecución del validador. No sustituyen una prueba de integración con un navegador real ni prueban las políticas CSP o la compatibilidad del iframe en iOS. Antes de publicar, probar en un navegador de escritorio y uno móvil, incluido Safari, el recorrido de una clase, un control, el laboratorio y la exportación/importación.

## Publicación gratuita con GitHub Pages

En GitHub, entra en Settings → Pages del repositorio. Selecciona **Deploy from a branch**, la rama **campus-qa-ia-2027** y **/(root)**; guarda. La dirección esperada para este repositorio es https://samuelmc98.github.io/BaseAI/. El archivo `.nojekyll` indica que se deben publicar los archivos estáticos directamente. Las futuras actualizaciones a esta rama se publicarán mediante GitHub Pages, sin consumir despliegues de Netlify.

En el dominio github.io no se muestra el acceso a cuentas ni el plan de pago. El tutor prepara preguntas contextuales para copiar a una IA externa, sin enviar datos automáticamente ni requerir claves. El expediente se guarda en el navegador; GitHub Pages no sincroniza el progreso entre dispositivos. No se deben incluir contraseñas, datos de clientes ni código confidencial del trabajo en las actividades o consultas al tutor.
