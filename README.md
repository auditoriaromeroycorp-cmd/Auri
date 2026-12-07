# Mis Pendientes

App de escritorio para Windows: pendientes, procesos paso a paso, tiempo reservado y recordatorios amables. Se actualiza sola.

## Para mis compañeros: instalarla

1. Entra a **Releases** de este repositorio y descarga `Mis-Pendientes-Setup-X.Y.Z.exe` de la versión más reciente.
2. Ábrelo. Si Windows muestra "Windows protegió su PC", pulsa **Más información → Ejecutar de todas formas** (la app aún no tiene firma digital).
3. Listo: queda en el menú Inicio, en el escritorio y junto al reloj (bandeja).

- **Actualizaciones:** la app revisa al abrirse y cada 4 horas. Descarga la versión nueva sola y la instala al reiniciarla (o con "Reiniciar ahora").
- **Tus datos** se guardan solo en tu equipo y no se pierden al actualizar.
- Al cerrar la ventana, la app sigue en la bandeja para seguir avisándote. Para salir del todo: clic derecho en el icono de la bandeja → **Salir**.
- Por defecto se abre al iniciar Windows. Puedes cambiarlo en **Ajustes**.

## Para publicar una actualización

1. Haz los cambios (la app está en `src/index.html`; la ventana, la bandeja y las actualizaciones en `main.js`).
2. Pruébala: `npm start`
3. Sube el número de versión y crea la etiqueta:
   ```
   npm version patch
   git push --follow-tags
   ```
   (`patch` = 1.0.0 → 1.0.1. Usa `minor` para cambios grandes.)
4. GitHub Actions compila el instalador y crea el Release (unos 5 minutos, pestaña **Actions**). Las apps instaladas se actualizan solas.

> El repositorio debe ser **público** para que las apps de tus compañeros puedan descargar las actualizaciones sin contraseña.

## Desarrollo

```
npm install
npm start        # abrir en modo prueba
npm run dist     # crear el instalador en dist/ sin publicar
npm run icon     # volver a dibujar build/icon.png
```
