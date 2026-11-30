# Historial de cambios

## 28 de noviembre de 2026 — Continuación Work V2

- Solicitud. Recuperar el estado de Work V1, refinar Inicial y Primaria, añadir las filas de actividades y documentar la continuidad.
- Rutas. `app/niveles/inicial/page.tsx`, `app/niveles/primaria/page.tsx` y `app/sitemap.ts`.
- Componentes. `PremiumLevel.tsx`, `PremiumFrame.tsx`, `PremiumHome.tsx`, `settings.ts` y `premium.css`, bajo `components/santa-premium/`.
- Recursos. Seis JPEG independientes bajo `public/santa-marta/premium/`. Se recuperaron las referencias sin archivo de la portada y se conservaron los banners de fachada.
- Estado. Implementación local, pendiente de revisión visual del usuario.

- Pruebas. npm ls y TypeScript correctos. npm run build generó 32 páginas y emitió advertencias de lint y Browserslist. Se validaron cuatro HTML de la compilación, once rutas de imágenes locales, sitemap y redirecciones. La prueba HTTP quedó bloqueada por EACCES al escuchar en 127.0.0.1:3028.

## 28 de noviembre de 2026 — Galería de Inicio

- Se retiraron los rótulos de las fotos en español e inglés en la portada y en ambos niveles.
- Vida escolar ahora ocupa una columna completa con una fusión de escenas. Cómputo usa una edición de la foto de la sala aportada por el usuario. Su tarjeta y la de Ballet se apilan a la derecha y ocupan la misma altura total.
- Alimentación sale de la galería de Inicio. Permanece en Inicial y Primaria.
- Archivos. PremiumHome.tsx, PremiumLevel.tsx, copy.ts, settings.ts, premium.css, vida-escolar.jpg y sala-computo.jpg.
- Compilación correcta. HTML de cuatro rutas, referencias locales a fotos y ausencia de rótulos comprobados. Revisión visual pendiente.

## 28 de noviembre de 2026 — Vegetación en los banners

- Se añadieron árboles y arbustos a los bordes de los banners mediante una capa independiente del recorte panorámico, con encuadre para móvil y follaje más tenue en modo noche.
- Archivos. `components/santa-premium/premium.css` y `public/santa-marta/premium/hero-vegetacion.png`.
- La composición queda pendiente de revisión visual del usuario.

## 28 de noviembre de 2026 — Banners integrados y portada móvil

- Se reemplazó la capa de vegetación por dos composiciones completas con el follaje integrado en la escena y los rostros despejados.
- En móvil, la fotografía conserva su proporción original y aparece antes del texto y los botones.
- Archivos. `PremiumHome.tsx`, `premium.css`, `settings.ts` y `hero-jardin-dia.jpg` y `hero-jardin-noche.jpg`.
- La aprobación visual queda pendiente de revisión del usuario.

## 28 de noviembre de 2026 — Cabecera y menú móvil

- Inicio usa banners móviles propios para Día y Noche. La imagen comienza arriba de la página y la barra de navegación se superpone sobre el cielo.
- Menú móvil con iconos para Inicio, Nuestro colegio, Niveles, Inicial, Primaria y Contacto. El verde intenso del elemento activo se sustituyó por azul y se incorporó Intranet al pie del desplegable.
- Archivos. `PremiumHome.tsx`, `PremiumFrame.tsx`, `premium.css`, `settings.ts` y los dos JPEG `hero-movil-*`.
- Revisión visual pendiente del usuario.

## 28 de noviembre de 2026 — Aislamiento del entorno de desarrollo

- El navegador informó un módulo de Webpack faltante dentro de `.next`. Desarrollo ahora usa `.next-dev`. Compilación y servidor de producción comparten `.next`.
- El cargador de configuración de Next.js confirmó las tres fases. El entorno de trabajo bloqueó la apertura de 3028 con EACCES. Reiniciar la terminal local de Next.js aplica la nueva carpeta.

## 28 de noviembre de 2026 — Idioma, controles y contacto móvil

- El selector va a la ruta real de la portada en cada idioma y conserva la preferencia para las páginas interiores. El documento indica al navegador que conserve el texto servido por el sitio.
- Controles de idioma y apariencia con color en escritorio y móvil. En móvil, el banner sube 10 px y el pie de contacto se distribuye con iconos y mayor separación.
- Archivos. `app/layout.tsx`, `PremiumFrame.tsx` y `premium.css`.

## 28 de noviembre de 2026 — Navegación flotante

- La cabecera acompaña el desplazamiento en móvil y escritorio. En Inicio, escritorio conserva el tratamiento sobre el banner y al bajar cambia a una barra azul redondeada.
- Los anclajes reservan espacio para que la cabecera flotante no cubra el contenido de destino.
- Archivos. `PremiumFrame.tsx` y `premium.css`.

## 30 de noviembre de 2026 — Premium V2

- Respaldo recuperable en `_backup_web_premium_v1` verificado con SHA-256 para los 238 archivos copiados. El respaldo anterior permanece intacto.
- Portada renovada en `PremiumHome.tsx` y `premium-v2.css`, dock en `MobileDock.tsx`, y textos y recursos centralizados en `copy.ts` y `settings.ts`.
- Backend, contratos API, rutas y datos institucionales preservados. Revisión visual por el usuario pendiente.
- Verificación. La compilación de producción concluyó tras tolerar temporalmente EPERM de mkdir solo cuando el directorio ya existía. Se verificaron las salidas ES/EN, rutas, recursos y estilos del dock. El entorno bloqueó la apertura de 3028 con EACCES.
