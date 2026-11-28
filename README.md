# Santa Marta School 2027

## Abrir la portada en Windows

Abre PowerShell y ejecuta:

```powershell
Set-Location 'C:\web-santamarta'
npm.cmd run dev -- --hostname 127.0.0.1 --port 3028
```

Cuando Next.js indique que está listo, abre [la portada en español](http://127.0.0.1:3028/) o [la portada en inglés](http://127.0.0.1:3028/en) desde Chrome o Edge. Mantén abierta la terminal durante la revisión.

Si el puerto 3028 ya está ocupado, prueba primero la dirección y comprueba que muestra Santa Marta. Si muestra otro proyecto, inicia Santa Marta con `--port 3029` y abre [el puerto alternativo](http://127.0.0.1:3029/).

## Revisar la portada

- Pulsa la luna para ver el banner nocturno y el sol para volver al diurno.
- Cambia de idioma con **EN** o **ES** desde cualquier sección.
- Abre **Niveles** y verifica las opciones **Inicial** y **Primaria** en escritorio y móvil.
- Pulsa **Admisión 2027** para llegar al formulario. La opción de WhatsApp abre una consulta editable antes del envío.

La documentación anterior está en `_backup_web_anterior/archivados_de_la_raiz`.
