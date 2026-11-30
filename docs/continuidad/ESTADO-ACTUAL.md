# Estado actual

- `/` y `/en` sirven la portada premium con banner diurno y nocturno, cabecera, niveles, galería, noticias, preguntas frecuentes, formulario informativo y pie de página.
- `/niveles/inicial` y `/niveles/primaria` sirven páginas premium propias. Están enlazadas desde la portada, el menú y el sitemap. La ruta heredada de Secundaria redirige a Niveles.
- Inicial usa menta y durazno, con pintura y bloques de construcción. Primaria usa celeste y lavanda, con una maqueta y una escena complementaria. Cómputo, Ballet y Alimentación tienen filas independientes en ambas páginas.
- El marco guarda `sms-language` y `sms-theme`. La portada alterna entre `/` y `/en`. Los niveles comparten URL para ambos idiomas y usan el selector global.
- Admisión mantiene el formulario informativo, su alternativa de WhatsApp y el acceso a `/admision`. El Libro de Reclamaciones muestra un aviso si faltan los datos institucionales necesarios. Términos y Privacidad dependen de las URLs oficiales configuradas.
- URL local de referencia [http://127.0.0.1:3028/](http://127.0.0.1:3028/).
- Aprobación visual de Work V2 pendiente.

- Vista local. Next.js compiló correctamente. El entorno de ejecución devolvió EACCES al intentar abrir el puerto 3028. Para revisar el resultado desde una terminal de Windows, ejecutar npm.cmd run start -- --hostname 127.0.0.1 --port 3028 en la carpeta del proyecto.
`Nuestras instalaciones` muestra Vida escolar a toda altura junto a dos filas equilibradas de Cómputo y Ballet. Alimentación continúa en las páginas de niveles.
- Portada móvil. Imagen panorámica completa seguida del mensaje y los botones. En escritorio, el texto continúa sobre la fotografía, con el encuadre anclado a la derecha para proteger a ambos estudiantes.
- La foto de Inicio ocupa toda la parte superior en móvil. La navegación flota sobre la imagen con esquinas redondeadas. El desplegable tiene iconos por opción y contiene el enlace Intranet.

## Premium V2

Portada activa en español e inglés con banner, cinco tarjetas institucionales, niveles, vida escolar, noticias, contacto, formulario de admisión y preguntas frecuentes. Las páginas interiores conservan sus rutas y comparten cabecera, pie, temas y dock. La URL local prevista es http://127.0.0.1:3028/.
