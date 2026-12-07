# Auri

App de escritorio para Windows: pendientes, procesos paso a paso, tiempo reservado y recordatorios amables. Se actualiza sola.

## Para mis compañeros: instalarla

1. Entra a https://github.com/auditoriaromeroycorp-cmd/auri-actualizaciones/releases y descarga `Auri-Setup-X.Y.Z.exe` de la versión más reciente.
2. Ábrelo. Si Windows muestra "Windows protegió su PC", pulsa **Más información → Ejecutar de todas formas** (la app aún no tiene firma digital).
3. Listo: queda en el menú Inicio, en el escritorio y junto al reloj (bandeja).

- **Actualizaciones:** la app revisa al abrirse, cada hora y al volver a mostrar la ventana. Descarga la versión nueva sola y la instala al reiniciarla (o con "Reiniciar ahora"). También puedes pulsar **Ajustes → Buscar actualizaciones**.
- **Tus datos** se guardan solo en tu equipo y no se pierden al actualizar.
- Al cerrar la ventana, la app sigue en la bandeja para seguir avisándote. Para salir del todo: clic derecho en el icono de la bandeja → **Salir**.
- Por defecto se abre al iniciar Windows. Puedes cambiarlo en **Ajustes**.

## Para publicar una actualización

1. Haz los cambios (la app está en `src/index.html`; la ventana, la bandeja y las actualizaciones en `main.js`).
2. Pruébala: `npm start`
3. Sube el número de versión en `package.json` (`"version": "1.0.2"`). Cada publicación necesita un número nuevo.
4. Sube los cambios a GitHub (GitHub Desktop: **Commit** y luego **Push origin**).
5. En GitHub, repositorio **Auri** → pestaña **Actions** → **Publicar versión** → **Run workflow**.
6. En unos 5 minutos el instalador aparece como Release en `auri-actualizaciones`. Las apps instaladas se actualizan solas.

(Con terminal también funciona: `npm version patch` y `git push --follow-tags`.)

## Cómo están organizados los repositorios

| Repositorio | Visibilidad | Contiene |
|---|---|---|
| `Auri` | Privado | El código (este repositorio). |
| `auri-actualizaciones` | Público | Solo los instaladores. Es lo que consultan las apps para actualizarse. |

El secreto `RELEASES_TOKEN` de este repositorio es una clave de acceso de GitHub con permiso **Contents: lectura y escritura** solo sobre `auri-actualizaciones`. Si caduca, crea otra igual y reemplaza el secreto.

## Desarrollo

```
npm install
npm start        # abrir en modo prueba
npm run dist     # crear el instalador en dist/ sin publicar
npm run icon     # convertir build/logo.svg en build/icon.png
```
