# Recursos gráficos

| Archivo bajo `public/santa-marta/` | Uso | Procedencia |
| --- | --- | --- |
| `premium/emblema.webp` | Cabecera y pie | Provisional, centralizado en `settings.ts` |
| `premium/hero-dia.webp`, `premium/hero-noche.webp` | Portada | Composiciones referenciales de Work V1. Las versiones anteriores están en `_backup_web_anterior/banners_v1/` |
| `premium/nivel-inicial.webp`, `premium/nivel-primaria.webp` | Recursos previos. Primaria se reutiliza como imagen secundaria | Work V1 |
| `premium/aula-inicial.jpg` | Portada y banner de Inicial | Work V2, pintura y aprendizaje con docente |
| `premium/aula-primaria.jpg` | Portada y banner de Primaria | Work V2, maqueta escolar |
| `premium/juegos.jpg` | Portada y experiencias de Inicial | Work V2, bloques de construcción |
| `premium/sala-computo.jpg` | Portada y ambas páginas de niveles | Edición de la fotografía de la sala aportada por el usuario |
| `premium/ballet.jpg` | Portada y ambas páginas de niveles | Work V2, Ballet |
| `premium/refrigerio.jpg` | Páginas interiores de niveles | Work V2, alimentación saludable |
| premium/vida-escolar.jpg | Columna completa de Vida escolar en portada | Composición creada a partir de las fotos de aula, patio y alumno con globo |
| 
inos.webp | Recurso anterior de Vida escolar | Recurso institucional existente |
| `danicsa.webp`, `luis.webp`, `natalia.webp`, `logo.png`, `martita.png`, `apple-touch.png`, `favicon.png` | Retratos, identidad previa e iconos | Recursos institucionales existentes |

Las seis fotos nuevas se recrearon tomando como guía la composición proporcionada por el usuario. Cada escena de la primera entrega se exportó en JPEG de 758 × 331 px y se registra aquí como ilustración. `levelPhotos` en `settings.ts` centraliza sus rutas. Los uniformes ilustrados quedan sujetos a revisión.


Los banners activos son `premium/hero-jardin-dia.jpg` y `premium/hero-jardin-noche.jpg` (1536 × 508 px). Cada imagen contiene la fachada, ambos estudiantes y la vegetación como una composición completa. Los WebP de Work V1 se conservan como versiones anteriores.
- `premium/hero-movil-dia.jpg` y `premium/hero-movil-noche.jpg` (1024 × 764 px) se cargan hasta 760 px. Su composición deja cielo libre para superponer la cabecera móvil.

## Recursos de portada V2

- `public/santa-marta/premium/hero-v2-dia.jpg` y `hero-v2-noche.jpg` son composiciones panorámicas generadas a partir de las referencias aprobadas. Son ilustraciones de portada.
- `hero-v2-movil-dia.jpg` y `hero-v2-movil-noche.jpg` son sus composiciones móviles. `settings.ts` centraliza los recursos del banner y el logotipo.
- Se reutilizan Vida escolar, Cómputo, Ballet, Inicial, Primaria y bloques de aprendizaje. Alimentación saludable se conserva en niveles sin presentarla como un servicio institucional nuevo.
- Corrección de fachada V2. La portada activa vuelve a usar `hero-jardin-dia.jpg` y `hero-jardin-noche.jpg` en escritorio, y `hero-movil-dia.jpg` y `hero-movil-noche.jpg` en móvil. Comparten el techo curvo, la fachada azul y blanca, el portón y el escudo de la referencia. Se conserva el diseño de portada V2.
- Ajuste posterior. V2 usa `hero-fachada-dia.jpg` y `hero-fachada-noche.jpg` en ambos tamaños de pantalla. Son composiciones de referencia con los uniformes blancos de V2 y la fachada recreada con techo curvo, cladding azul y blanco, portones y escudo. Los encuadres móviles reutilizan las mismas imágenes.
