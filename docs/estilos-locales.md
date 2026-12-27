# Estilos locales del campus

GitHub Pages sirve css/utilities.css ya compilado. La navegación del campus no necesita el compilador ni el servicio de fuentes de Google. El entorno Python opcional se descarga desde jsDelivr al solicitar su ejecución.

Para actualizar las utilidades después de añadir clases a HTML o JavaScript, ejecuta desde la raíz con Node y npm en un entorno de desarrollo. Usa nombres de clase completos en las plantillas. Conserva las fuentes del final del archivo.

```sh
set -eu
build=$(mktemp -d)
printf '%s\n' '@tailwind base; @tailwind components; @tailwind utilities;' > "$build/input.css"
npx --yes tailwindcss@3.4.17 -i "$build/input.css" -o "$build/base.css" --content './index.html,./js/**/*.js' --minify
grep '^@font-face' css/utilities.css > "$build/fonts.css"
cat "$build/base.css" > css/utilities.css
printf '\n' >> css/utilities.css
cat "$build/fonts.css" >> css/utilities.css
node --test tests/*.test.cjs
```

Las fuentes son los archivos latin-wght-normal.woff2 de @fontsource-variable/inter y @fontsource-variable/jetbrains-mono 6.0.1. Sus licencias se conservan en assets/fonts. La licencia de Tailwind se incluye en css/tailwind-LICENSE.txt.
