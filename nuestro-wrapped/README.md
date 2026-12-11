# Nuestro Wrapped

Sitio estático con historias, fotos, collage, música y carta. No necesita npm ni compilación.

## Subir a GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube **el contenido de esta carpeta** a la raíz del repositorio: `.github`, `dist`, `scripts`, `.gitignore`, este README y los archivos de vista previa. No subas la carpeta `nuestro-wrapped` como una subcarpeta ni el ZIP sin descomprimir.
3. En el repositorio, abre **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
4. En **Actions**, abre **Publicar Wrapped en GitHub Pages** y pulsa **Run workflow**. Después se publicará automáticamente cuando subas cambios a `main` o `master`.
5. Al terminar, el enlace aparece en **Settings → Pages** y en el despliegue del workflow. Tendrá una forma similar a `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

La carpeta `.github` es oculta en macOS; usa `Cmd + Shift + .` para verla en Finder. El workflow debe quedar en `.github/workflows/pages.yml` dentro del repositorio.

Solo se publica `dist`. Los originales que quedaron fuera de esta carpeta de proyecto no hacen falta: las fotos y el audio utilizados ya están copiados en `dist/assets`.

## Archivos

- `dist/index.html`: pantallas, entrada y carta.
- `dist/app.js`: navegación, contraseña, música y listado de fotos.
- `dist/styles.css`: diseño general.
- `dist/mobile.css`: ajustes para celular.
- `dist/time-story.css`: historias y animaciones.
- `dist/entry.css`: entrada y carta.
- `dist/assets/`: imágenes y canción local.
- `.github/workflows/pages.yml`: validación y publicación automática.
- `scripts/check-site.mjs`: comprobación de referencias locales.

## Ver localmente

En macOS, abre `Abrir Wrapped.command`, o ejecuta:

```sh
python3 serve.py
```

La ventana de Terminal debe permanecer abierta. El servidor solo escucha en esta computadora.

## Verificar cambios

Con Node.js instalado:

```sh
node --check dist/app.js
node scripts/check-site.mjs
```

## Entrada y música

La contraseña se comprueba en `dist/app.js`. Esta entrada es una barrera visual, **no autenticación**: el código, las fotos, la carta y el audio pueden consultarse directamente cuando se publican. GitHub Pages no ejecuta un servidor para validar esa contraseña. No publiques material que necesite acceso privado mediante esta pantalla.

El botón «Toca para comenzar» inicia la experiencia y prepara el audio para la animación. Prueba el sonido en el teléfono de destino; algunos navegadores pueden requerir activar la música otra vez.

La música usa `dist/assets/sanctuary.m4a`. Todas las rutas son relativas para funcionar dentro de la URL del repositorio.

Referencia: [publicación con workflows de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
