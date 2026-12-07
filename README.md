# Auri

App de escritorio para Windows: pendientes, procesos paso a paso, tiempo reservado y recordatorios amables. Se actualiza sola.

## Para mis compaÃ±eros: instalarla

1. Entra a https://github.com/auditoriaromeroycorp-cmd/auri-actualizaciones/releases y descarga `Auri-Setup-X.Y.Z.exe` de la versiÃ³n mÃ¡s reciente.
2. Ãbrelo. Si Windows muestra "Windows protegiÃ³ su PC", pulsa **MÃ¡s informaciÃ³n â†’ Ejecutar de todas formas** (la app aÃºn no tiene firma digital).
3. Listo: queda en el menÃº Inicio, en el escritorio y junto al reloj (bandeja).

- **Actualizaciones:** la app revisa al abrirse, cada hora y al volver a mostrar la ventana. Descarga la versiÃ³n nueva sola y la instala al reiniciarla (o con "Reiniciar ahora").
- **Tus datos** se guardan solo en tu equipo y no se pierden al actualizar.
- Al cerrar la ventana, la app sigue en la bandeja para seguir avisÃ¡ndote. Para salir del todo: clic derecho en el icono de la bandeja â†’ **Salir**.
- Por defecto se abre al iniciar Windows. Puedes cambiarlo en **Ajustes**.

## Para publicar una actualizaciÃ³n

1. Haz los cambios (la app estÃ¡ en `src/index.html`; la ventana, la bandeja y las actualizaciones en `main.js`).
2. PruÃ©bala: `npm start`
3. Sube el nÃºmero de versiÃ³n en `package.json` (`"version": "1.0.1"`). Cada publicaciÃ³n necesita un nÃºmero nuevo.
4. Sube los cambios a GitHub (GitHub Desktop: **Commit** y luego **Push origin**).
5. En GitHub, repositorio **Auri** â†’ pestaÃ±a **Actions** â†’ **Publicar versiÃ³n** â†’ **Run workflow**.
6. En unos 5 minutos el instalador aparece como Release en `auri-actualizaciones`. Las apps instaladas se actualizan solas.

(Con terminal tambiÃ©n funciona: `npm version patch` y `git push --follow-tags`.)

## CÃ³mo estÃ¡n organizados los repositorios

| Repositorio | Visibilidad | Contiene |
|---|---|---|
| `Auri` | Privado | El cÃ³digo (este repositorio). |
| `auri-actualizaciones` | PÃºblico | Solo los instaladores. Es lo que consultan las apps para actualizarse. |

El secreto `RELEASES_TOKEN` de este repositorio es una clave de acceso de GitHub con permiso **Contents: lectura y escritura** solo sobre `auri-actualizaciones`. Si caduca, crea otra igual y reemplaza el secreto.

## Desarrollo

```
npm install
npm start        # abrir en modo prueba
npm run dist     # crear el instalador en dist/ sin publicar
npm run icon     # volver a dibujar build/icon.png
```
