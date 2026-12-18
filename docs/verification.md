# Evidencia de verificación

Fecha de entrega: **4 de octubre de 2026**, zona de referencia America/Lima.

## Entorno y resultado

macOS arm64, Node **24.21.0**, Next **16.3.8**, React **19.3.0**, TypeScript **5.9.3**, Tailwind **4.3.3**, Framer Motion **14.0.0**, Playwright **1.63.0** y Chromium instalado por Playwright. Versiones exactas en `package-lock.json`.

El Node predeterminado de la máquina era 23.9.0. La validación final se ejecutó con Node 24 mediante `npm exec --yes --package=node@24 -- ...`, sin sustituir la instalación global del usuario. `.nvmrc` recomienda Node 24 para el trabajo posterior.

| Comprobación           | Resultado                                                                      |
| ---------------------- | ------------------------------------------------------------------------------ |
| `npm ci` con Node 24   | Instalación limpia completada                                                  |
| `npm run lint`         | Sin errores ni advertencias de código                                          |
| `npm run typecheck`    | Tipos de Next y TypeScript correctos                                           |
| `npm run format:check` | Correcto                                                                       |
| `npm run build`        | Build de producción correcto; páginas ES/EN y casos de estudio prerenderizados |
| `npm run test:e2e`     | **19/19 pruebas correctas**; última ejecución en 13.0 s                        |
| `npm run verify`       | Cadena completa finalizada con código 0                                        |
| `npm audit --omit=dev` | 0 vulnerabilidades detectadas                                                  |
| `npm audit` completo   | 5 paquetes afectados por un aviso transitivo en tooling; ver security.md       |

## Recorridos y pantallas

- Cambio de idioma en portada y detalle, preservando el slug.
- Cambio de tema y persistencia tras recargar/cambiar de idioma.
- Filtros con resultados y estado vacío; acceso y regreso del caso de estudio.
- Laboratorio controlable con teclado, velocidad, trayectoria, pausa y reset.
- Preferencia de movimiento reducido y contenido legible sin JavaScript.
- Menú móvil, Escape, devolución del foco y salto al contenido.
- Respuestas HTTP 404 para idioma, slug y ruta ausentes; 404 localizada de proyecto.
- `html lang`, robots de desarrollo y ausencia de enlaces vacíos.
- Sin overflow horizontal a **360, 390, 768, 1280 y 1920px**, en español e inglés.
- axe sin infracciones detectadas en las etiquetas WCAG A/AA seleccionadas para ambos idiomas/temas y el detalle.

Se inspeccionó visualmente la portada desktop/móvil y el laboratorio claro mediante navegador. Durante la revisión se corrigieron imports de fuentes y desbordamientos de adornos/enlaces. El build probado y las capturas finales corresponden a la versión corregida.

Capturas generadas desde el build de producción: [desktop](previews/desktop.png) y [móvil](previews/mobile.png). El reporte completo de la última ejecución local está en `playwright-report/index.html`; se excluye del control de versiones.

## Límites y pendientes conocidos

- No se proporcionaron correo, CV, foto, redes, experiencia ni autorización para publicar GM Social; esos datos siguen pendientes del usuario. Los estados condicionales evitan enlaces falsos.
- No se prueba el envío de correos porque no existe un servicio de envío. Tampoco se afirma haber validado un CV o contactos todavía vacíos.
- Los textos de presentación y proceso son una propuesta editorial para revisión; no contienen una trayectoria profesional inventada.
- `SITE_URL` permanece sin configurar; no se ha publicado el sitio ni validado un dominio externo.
- La auditoría automática no certifica conformidad completa WCAG ni reemplaza pruebas con lectores de pantalla, Safari/Firefox o dispositivos físicos.
- Next utiliza `experimental.globalNotFound` para la raíz localizada; su respuesta está probada y debe revisarse al actualizar el framework.
- Permanece el aviso de desarrollo sobre `braces` y el soporte de ESLint 9, documentado en [security.md](security.md). No se ocultó ni se aplicó un downgrade incompatible.

## Ejecución local

El servidor de desarrollo se entrega en **http://127.0.0.1:3000/es**, usando Node 24 y escuchando solo en loopback. La alternativa inglesa es **http://127.0.0.1:3000/en**. Reiniciar posteriormente con `npm run dev` desde la raíz y Node 24 activo. Las pruebas usan el puerto separado 3100 y terminan su propio servidor.

## Actualización del stack del perfil — 7 de octubre de 2026

Zona de referencia America/Lima. El usuario confirmó React, JavaScript, TypeScript y Next.js; Python, Django REST Framework y Node.js; PostgreSQL; y conocimientos básicos de AWS para despliegue con EC2, S3, IAM, Route 53 y VPC. EC2 fue confirmado después de aclarar la mención inicial «S2». No se añadieron empresas, cargos, años ni experiencia avanzada.

Se actualizaron `skillGroups`, los textos ES/EN y las guías de contenido. La base de datos tiene su propio grupo, con el contrato y el icono correspondientes. Se conserva la cuadrícula, los tokens y el stack particular de Orbital Signal; no se instalaron dependencias ni se añadieron servicios de backend al sitio.

La ejecución final de `npm run verify` con Node **24.19.0**, desde el runtime local de Codex, terminó con código **0**: lint, tipos, formato, build y **19/19 E2E** correctos en **10.0 s**. La primera ejecución detectó una comprobación desactualizada que prohibía cualquier `mailto:` aunque el perfil ya tenía correo configurado. Se corrigió para rechazar enlaces vacíos, incluyendo `mailto:` sin destinatario, y se repitió la cadena completa.

Se revisó visualmente el arsenal en español a **1440px** y en inglés a **360px**, sin desbordamiento horizontal ni errores de ejecución con movimiento predeterminado. Django REST Framework se ajusta a dos líneas en móvil. Las pruebas existentes también comprobaron ambos idiomas a 360, 390, 768, 1280 y 1920px, y axe en ambos temas. Capturas de la sección: [desktop ES](previews/stack-es-desktop.png) y [móvil EN](previews/stack-en-mobile.png); se ocultaron encabezado fijo y controles del entorno de desarrollo únicamente al capturar la sección.

Durante una inspección adicional del servidor de desarrollo con movimiento reducido se observó un aviso de hidratación en `OrbitalLab`: el servidor emite la órbita en marcha y el cliente cambia inicialmente a pausa. Ese componente no se modificó en esta actualización. La prueba de movimiento reducido valida el estado final, pero no detecta ese aviso. Queda registrado como límite de la validación; las pruebas no certifican conformidad WCAG completa.

El servidor de desarrollo sigue activo con Node 24 en **http://127.0.0.1:3000/es#stack**; la alternativa inglesa es **http://127.0.0.1:3000/en#stack**. No se crearon commits ni despliegues.

## Caso empresarial MFA — 7 de octubre de 2026

Zona de referencia America/Lima. Se añadió la descripción general autorizada por el usuario en **http://127.0.0.1:3000/es/projects/servicio-mfa** y **http://127.0.0.1:3000/en/projects/servicio-mfa**. El texto distingue reconstrucción/refactorización, validaciones y optimización del despliegue inicial, atribuido explícitamente a otro integrante del equipo. AWS Lambda, Zappa y Terraform solo describen la infraestructura heredada; el stack personal no se amplió con esas herramientas.

El contrato de proyectos incorpora categoría Backend, títulos ES/EN, fecha opcional, rótulo de contexto y secciones opcionales de participación y decisiones. La ilustración conceptual se mantiene exclusiva de Orbital Signal. MFA usa una ficha de texto sin fecha, demo, repositorio ni galería; las capturas del servicio siguen pendientes del usuario. Solo se añadieron dos reglas de presentación en `globals.css`: una columna para `.project-card-text` y un ancho de lectura de 720px para su descripción.

Archivos de implementación: `src/features/portfolio/data/portfolio.ts`, `src/features/portfolio/types/portfolio.types.ts`, `src/lib/i18n/index.ts`, `src/features/portfolio/components/MissionArchive.tsx`, `src/features/portfolio/components/views/ProjectView/index.tsx`, `src/app/[locale]/projects/[slug]/page.tsx` y `src/app/globals.css`. También se actualizaron README, las guías de contenido, arquitectura y pruebas, esta evidencia y `tests/e2e/portfolio.spec.ts`.

`npm run verify`, con Node **24.19.0**, terminó con código **0**: lint, tipos, formato, build y **20/20 E2E** correctos en **18.5 s**. El build prerenderizó ambos idiomas de ambos casos. Los recorridos comprueban filtro Backend, navegación y cambio de idioma del caso MFA, título/metadatos, atribución del despliegue y ausencia de fecha, ilustración y enlaces externos en el detalle. Ambos casos se leen y abren sin JavaScript, y sus detalles pasan las comprobaciones axe seleccionadas. La portada sigue sin desbordamiento horizontal en ambos idiomas a 360, 390, 768, 1280 y 1920px.

Se inspeccionó el detalle MFA en ES a **1440px** y EN a **360px**, además de la ficha bajo el filtro Backend, sin desbordamiento ni errores de ejecución con movimiento predeterminado. Capturas del portafolio local, no del servicio privado: [detalle desktop ES](previews/mfa-es-desktop.png), [detalle móvil EN](previews/mfa-en-mobile.png) y [ficha móvil EN](previews/mfa-card-mobile.png). Se ocultaron los controles del entorno de desarrollo para las capturas; en la captura de la ficha también se ocultó el encabezado fijo.

La validación corresponde al portafolio y su contenido. No se leyó el repositorio MFA ni se probó el servicio privado. No se publicaron nombres de empresas/plataformas, código, secretos, endpoints, payloads ni URLs internas; tampoco se infirieron métricas, fechas, modalidad MFA, proveedor de correo, base de datos, TTL o política de revocación. Se conserva el aviso de hidratación del laboratorio con movimiento reducido descrito anteriormente. La revisión responsive paralela registra su evidencia y cualquier validación posterior en `docs/responsive-verification.md`.

El servidor de desarrollo **3000** continúa activo con Node 24. No se crearon commits, dependencias, autenticación del portafolio ni despliegues.

## Revisión responsive — 7 de octubre de 2026

Se revisaron la portada completa, Header/Footer y ambos casos de estudio, incluido MFA, en ES/EN y claro/oscuro. Los ajustes en `globals.css` corrigen el desbordamiento decorativo del hero a 1024px, los separadores partidos del stack y las tarjetas de identidad comprimidas desde 400px; también amplían las áreas táctiles móviles.

La matriz de producción comprobó **60/60 combinaciones sin desbordamiento** a 360, 390, 768, 1024 y 1440px. La revisión visual añadió 400 y 640px, y las **20/20 combinaciones adicionales de interacción** pasaron. `npm run verify` con Node **24.19.0** terminó con código **0**, incluyendo **20/20 E2E** en **14.3 s**. El [informe responsive](responsive-verification.md) conserva los hallazgos, capturas y límites de Chromium y del aviso previo de hidratación con movimiento reducido. El servidor de desarrollo sigue activo en el puerto **3000**.

## Caso full stack GM Social — 7 de octubre de 2026

Zona de referencia America/Lima. El usuario autorizó la revisión de Plataforma-Encuestas-GM, su ejecución local y la publicación del relato y las capturas con datos demo. Esta autorización actualiza la restricción histórica de la entrega inicial; no distribuye código interno ni autoriza otros proyectos. El caso está en **http://127.0.0.1:3000/es/projects/plataforma-encuestas-gm** y **http://127.0.0.1:3000/en/projects/plataforma-encuestas-gm**.

Se añadieron ocho grupos de funcionalidades comprobadas, relato ES/EN, portada del dashboard y galería de ocho PNG reales autorizados. El contenido diferencia la contribución web/API del usuario de la aplicación móvil a cargo de otros compañeros. No se añade fecha, demo pública, repositorio ni experiencia cloud inferida. Se conservan los otros casos, el arsenal personal, los tokens y los ajustes responsive anteriores.

Los originales suman **1 862 922 bytes**, con ancho de **1600px** y alturas reales de 850 a 2403px. Se verificaron dimensiones y SHA-256 al copiar cada archivo; no se alteraron sus píxeles. La portada y galería incluyen aviso ES/EN de que cifras, personas, respuestas y ubicaciones son demo. La galería tiene alternativas, captions y enlaces al original en una pestaña nueva, conservando proporción y legibilidad. El [manifiesto persistido](previews/gm-social-captures.json) registra dimensiones, bytes y huellas sin URLs internas ni secretos.

La [matriz del caso contra producción local](previews/gm-social/responsive-results.json) comprobó **20/20 combinaciones** de ES/EN, claro/oscuro y 360, 390, 768, 1024 y 1440px: sin desbordamiento, proporciones conservadas, ocho imágenes cargadas por combinación y ningún error de ejecución observado. Se inspeccionaron visualmente portada, funcionalidades y galería en desktop y móvil. Capturas seleccionadas: [portada desktop ES](previews/gm-social/es-dark-1440-header.png), [funcionalidades desktop ES](previews/gm-social/es-dark-1440-features.png), [funcionalidades móvil EN](previews/gm-social/en-light-360-features.png) y [galería móvil EN](previews/gm-social/en-light-360-gallery.png). Las capturas por sección ocultan solo encabezado fijo y enlace de salto para evitar superposiciones; la portada conserva ambos. Esta evidencia de layout precede el ajuste editorial final de Flutter a «a cargo de otros compañeros», sin cambio de estructura ni imágenes.

La cobertura E2E se amplió al filtro Full stack con un resultado real, navegación ES/EN, ocho imágenes cargadas con ancho original, ocho originales PNG con HTTP 200, aviso demo, metadatos, ausencia de fecha/enlaces públicos y funcionalidades. Se conserva la lectura y navegación a los tres casos sin JavaScript; axe incluye el detalle GM Social. Una ejecución previa completa pasó **21/21 pruebas**; otra se detuvo únicamente por formato del JSON de la matriz, sin errores de lint o tipos. El archivo se formateó antes de la verificación de cierre.

La verificación de cierre `npm run verify`, con Node **24.19.0**, terminó con código **0**: lint, tipos, formato, build y **21/21 E2E** correctos en **13.8 s**. Ambos idiomas de los tres casos se prerenderizaron. Se confirmó HTTP **200** para las rutas ES/EN de GM Social en el puerto 3000 y para la web fuente en 3001. La API fuente sigue escuchando en 8000 y responde HTTP a la consulta de su raíz; esa raíz no tiene una página y devuelve 404. Estos chequeos de disponibilidad no repiten la auditoría de la plataforma.

Archivos principales: `data/portfolio.ts`, `data/gm-social-gallery.ts`, `types/portfolio.types.ts`, `MissionArchive.tsx`, `views/ProjectView/index.tsx` dentro de la feature portfolio; `src/lib/i18n/index.ts`, `src/app/globals.css`, `tests/e2e/portfolio.spec.ts` y los PNG en `public/images/projects/plataforma-encuestas-gm/`. También se actualizaron README, las guías de contenido, arquitectura, pruebas, planificación y el índice. El [registro persistente de GM Social](gm-social-verification.md) conserva las comprobaciones de la plataforma fuente y sus límites, separado de las pruebas del portafolio.

La fuente comprobó dashboard/filtro territorial, consultas existentes de estudios, instrumentos, asignaciones, actividades y calidad, permisos por rol y exportaciones CSV/XLSX. Bootstrap/sincronización idempotente se inspeccionó en código y documentación; Flutter no se ejecutó. Google Maps falló por origen local no permitido y se excluyó de la selección. Aceptación integral, instrumentos oficiales e infraestructura productiva siguen pendientes. Los datos demo no se publican como métricas comerciales; no se ejecutó una auditoría completa de seguridad o WCAG. El aviso previo de hidratación del laboratorio con movimiento reducido permanece fuera de este cambio.

El servidor del portafolio se mantiene en **3000** con Node 24. Los servidores de la plataforma fuente **3001** y **8000** se preservan. No se añadieron dependencias, servicios de autenticación al portafolio, commits ni despliegues. El servidor temporal de producción **3100** usado para la revisión del layout se detuvo al terminar.

## Corrección de capturas GM Social a formato horizontal — 7 de octubre de 2026

El usuario solicitó pantallas normales de monitor. Se reemplazaron los ocho PNG públicos y la portada por capturas fuente reales **1920×1080, 16:9, viewport fijo, escala/zoom 1 y `fullPage: false`**. Se verificaron dimensiones y SHA-256 de los ocho archivos antes de copiarlos, sin modificar sus píxeles ni combinar pantallas. El conjunto vigente suma **1 391 780 bytes**. El [manifiesto vigente](previews/gm-social-captures.json) registra esta revisión; el [manifiesto inicial](previews/gm-social-captures-initial.json) conserva la evidencia anterior. Los originales previos de la fuente se preservaron.

Se actualizaron dimensiones, títulos, alternativas y captions ES/EN en `data/gm-social-gallery.ts`. Los captions describen la función visible; detalles del encuadre permanecen en [gm-social-verification.md](gm-social-verification.md). La vista previa de instrumento no muestra los nueve tipos completos y el detalle de entrevista ahora muestra respuestas/ubicación/firma, sin atribuirle la sección de tiempos que queda fuera del encuadre. Las capacidades verificadas del caso permanecen; el aviso demo y los enlaces a PNG originales a resolución completa se conservan. No fue necesario cambiar componentes, estilos, contratos ni otras fichas.

`npm run verify` con Node **24.19.0** terminó con código **0**: lint, tipos, formato, build y **21/21 E2E** correctos en **12.6 s**. La prueba de galería ahora exige ancho natural 1920, alto 1080 y proporción renderizada 16:9; conserva el conteo de ocho imágenes y verifica originales PNG con HTTP 200. No se repitió la auditoría funcional de la plataforma fuente.

La [revisión adicional del formato horizontal](previews/gm-social-horizontal/responsive-results.json) comprobó **8/8 combinaciones** de ES/EN, claro/oscuro y anchos de **360/1440px** contra el servidor de desarrollo: ocho imágenes cargadas por combinación, proporción de contenido conservada en portada/galería, sin desbordamiento ni errores de ejecución observados. Se inspeccionaron visualmente [portada desktop ES](previews/gm-social-horizontal/es-dark-1440-cover.png), [galería desktop ES](previews/gm-social-horizontal/es-dark-1440-gallery.png), [portada móvil EN](previews/gm-social-horizontal/en-light-360-cover.png) y [galería móvil EN](previews/gm-social-horizontal/en-light-360-gallery.png). Las capturas de revisión por sección ocultan encabezado fijo, enlace de salto y controles del entorno para evitar superposiciones; las imágenes del producto permanecen completas.

La captura **09 — Mapa de actividades** sigue pendiente: Google Maps rechazó también el origen adicional probado con `RefererNotAllowedMapError`. No se publicó un mapa fallido o ficticio ni se cambiaron restricciones externas. Se requiere un origen permitido por la clave efectiva y evidencia de carga real de Google Maps con Perú antes de incorporar esa novena imagen y actualizar el límite del caso. La respuesta del usuario se gestiona en el chat coordinador; esta espera no impide entregar el reemplazo de las ocho pantallas.

El caso actualizado permanece en **http://127.0.0.1:3000/es/projects/plataforma-encuestas-gm**, con alternativa EN. Los servidores **3000, 3001 y 8000** se preservan. No se añadieron dependencias, commits o despliegues.

## Orbital Signal oculto temporalmente del inicio — 7 de octubre de 2026

Se añadió `showInArchive?: boolean` al contrato y `showInArchive: false` a Orbital Signal. `PortfolioView` excluye las entradas con ese valor antes de pasar proyectos al archivo cliente, por lo que el listado y todos sus filtros ES/EN muestran solo MFA y GM Social. Los demás proyectos se muestran por defecto. El contenido de Orbital Signal, su detalle directo en ambos idiomas, sus metadatos y su inclusión en las rutas generadas se conservan. No se modificaron textos ni capturas de los casos empresariales, estilos, tokens o stack.

Archivos cambiados: `src/features/portfolio/types/portfolio.types.ts`, `src/features/portfolio/data/portfolio.ts`, `src/features/portfolio/components/views/PortfolioView/index.tsx`, `tests/e2e/portfolio.spec.ts`, `docs/content.md` y este registro. La guía de contenido explica cómo revertirlo: quitar `showInArchive` de la entrada o cambiarlo a `true`.

`npm run verify` con Node **24.19.0** terminó con código **0**: lint, tipos, formato, build y **21/21 pruebas E2E** correctas en **11.4 s**. Los recorridos existentes comprueban los dos casos visibles, el filtro Frontend vacío, el acceso directo HTTP 200 a Orbital Signal y el cambio ES/EN conservando su slug. Sin JavaScript, el inicio también omite Orbital Signal y permite navegar a ambos casos empresariales; su detalle sigue legible por URL directa.

Se inspeccionó el listado en ES a **1440px** y EN a **360px**, con los dos casos empresariales y sin desbordamiento. Las verificaciones responsive y axe existentes siguen pasando. Los servidores **3000, 3001 y 8000** continúan activos; no hubo commits ni despliegues.

## Capturas verificadas del caso MFA — 8 de octubre de 2026

Zona de referencia America/Lima. El usuario autorizó revisar el backend MFA privado y preparar capturas con datos sintéticos en un entorno local aislado. Se integró la entrega fuente final de cuatro PNG **1920×1080, 16:9**, sin alterar sus píxeles. Se comprobaron dimensiones y SHA-256 antes y después de copiar los **505 766 bytes** a `public/images/projects/servicio-mfa/`. El [manifiesto sanitizado](previews/mfa-captures.json) conserva metadatos ES/EN y huellas; el [registro del servicio](mfa-verification.md) resume siete resultados HTTP reales y límites sin reproducir el informe privado.

La portada muestra la verificación de código en un cliente local construido para documentar pruebas. La galería presenta configuración de plataformas y contador de solicitud en Django Admin original, seguidos de código vigente y destinatario rechazado en el cliente de prueba. Portada y galería incluyen aviso ES/EN de entorno local, datos sintéticos y herramienta de prueba; el cliente no se presenta como frontend del producto ni Swagger. Los títulos, alternativas y captions describen las superficies reales y los cuatro originales se pueden abrir en una pestaña nueva.

El relato ES/EN ahora precisa caché de configuración de plataforma en autenticación, consulta de identificador/correo mediante la API de origen antes del envío e invalidación del código después de un uso correcto. La historia de reconstrucción/refactorización y la atribución del despliegue a otro compañero se conservan como contexto aportado por el usuario. AWS Lambda, Zappa y Terraform no se presentan como despliegue verificado localmente ni se añaden al stack personal.

Las **7/7 pruebas HTTP de la fuente** comprobaron registro 201, código vigente 202 e invalidación, código incorrecto/reutilizado 401, destinatario 400, clave incorrecta 401 y plataforma desconocida 400. Los rechazos no generaron nuevos archivos de correo. El entorno aislado utilizó SQLite para el backend y la plataforma de origen sintética, con correo a archivo; esto prueba la lógica backend y su contrato con ese origen, no una integración productiva. No se ejecutaron SMS, reenvío, vencimiento, límites diarios, servicios externos ni despliegue. No se repitió esa auditoría al integrar las capturas.

`npm run verify`, con Node **24.19.0**, terminó con código **0**: lint, tipos, formato, build y **21/21 E2E** correctos en **12.5 s**. La prueba existente de MFA comprueba la portada desde el filtro Backend, las cinco imágenes del detalle (portada más cuatro capturas), dimensiones naturales, proporción, originales PNG con HTTP 200, aviso de demo, navegación ES/EN, metadatos y atribución del despliegue. La navegación sin JavaScript ahora comprueba también los cuatro enlaces originales y el aviso. Se conservan los recorridos de GM Social y Orbital Signal, las comprobaciones responsive y las etiquetas axe seleccionadas.

La [matriz adicional contra desarrollo local](previews/mfa-demo/responsive-results.json) pasó **8/8 combinaciones**: ES/EN, claro/oscuro y **360/1440px**, tanto en el archivo del inicio como en el detalle MFA. Todas cargaron la portada y cuatro imágenes de galería, conservaron proporciones y no mostraron desbordamiento horizontal ni errores de ejecución o consola. La medida de proporción descuenta el borde decorativo de 1px de la portada; el primer intento de la herramienta de revisión midió ese borde como parte de la imagen y se corrigió el cálculo sin cambiar estilos ni píxeles. Se inspeccionaron visualmente [ficha desktop ES](previews/mfa-demo/es-dark-1440-card.png), [portada desktop ES](previews/mfa-demo/es-dark-1440-cover.png), [galería desktop ES](previews/mfa-demo/es-dark-1440-gallery.png), [ficha móvil EN](previews/mfa-demo/en-light-360-card.png), [portada móvil EN](previews/mfa-demo/en-light-360-cover.png) y [galería móvil EN](previews/mfa-demo/en-light-360-gallery.png). Las capturas de revisión por sección ocultan encabezado fijo, enlace de salto y controles del entorno para evitar superposiciones. En móvil el texto de las pantallas se reduce con la imagen completa; el enlace original permite leerlo a resolución completa.

Archivos principales: `data/mfa-gallery.ts`, `data/portfolio.ts` y los cuatro PNG, además de `tests/e2e/portfolio.spec.ts`, README, guías de contenido/arquitectura/pruebas, índice y evidencia sanitizada. Se reutilizaron contrato y componentes existentes; no hubo cambios de estilos, dependencias, servicios de negocio, autenticación del portafolio, commits o despliegues. GM Social conserva sus ocho capturas horizontales; Orbital Signal sigue oculto del inicio y accesible por URL directa. El stack y los ajustes responsive se conservan. El aviso previo del laboratorio con movimiento reducido y los límites de Chromium, WCAG y producción permanecen documentados.

El caso queda en **http://127.0.0.1:3000/es/projects/servicio-mfa** y **http://127.0.0.1:3000/en/projects/servicio-mfa**. Se confirmaron activos los servidores del portafolio **3000**, GM web/API **3001/8000**, MFA **8001** y plataforma de prueba **8002**. La herramienta local MFA sigue en **http://127.0.0.1:8001/demo/**. Las pruebas del portafolio terminaron su servidor temporal **3100**.

## Preparación del primer commit — 8 de octubre de 2026

Por solicitud del usuario, se preparó el primer commit local del portafolio. Se amplió `.gitignore` para excluir dependencias, builds, tipos generados por Next.js, cachés, reportes de pruebas, autenticación local de Playwright, variables de entorno, claves privadas, metadatos locales de Vercel y archivos del sistema/editor. Se conserva `.env.example`, el lockfile, código, configuración, documentación y recursos públicos. La guía TypeScript incluida en Next **16.3.8** indica excluir `next-env.d.ts`; `next typegen`, ya incluido en `typecheck`, lo regenera en un checkout limpio.

Se reescribió el README en primera persona para presentar el proyecto, sus decisiones de arquitectura y el aporte personal en los casos de estudio. Se conservan la atribución del despliegue MFA y de la app móvil GM Social, los límites de las pruebas y los comandos reproducibles. No se añadieron cargos, años de experiencia o métricas. Los enlaces de contacto corresponden a la configuración pública existente. La aplicación y sus textos ES/EN no cambiaron.

`npm run verify`, con Node **24.19.0**, terminó con código **0**: lint, tipos, formato, build y **21/21 E2E** correctos en **14.9 s**. No se cambió el layout ni se repitió la inspección visual manual. Se revisaron los archivos candidatos y no se encontraron coincidencias en la búsqueda de patrones comunes de credenciales; esto no constituye una auditoría integral de secretos. Los límites funcionales y de accesibilidad documentados anteriormente se conservan. Este cierre no incluye publicación, remotos ni despliegues.

## Experiencias y comunidad — 8 de octubre de 2026

Se añadió una sección de servidor después de Proyectos y antes de Stack, con dos tarjetas ES/EN que identifican a Egresados UTP y a IGH como autores de las publicaciones de LinkedIn. El usuario confirmó que IGH es su empresa de trabajo y pidió conservar las capturas completas para mostrar quién las publicó. Los textos no deducen el logro concreto de la felicitación, fechas, cargos ni responsabilidades en el seminario. Se actualizó la numeración de las secciones posteriores y las guías de contenido y arquitectura.

Se creó `public/images/experiences/` y se dejó **vacía**, tal como pidió el usuario. Los archivos esperados son `utp-linkedin.png` e `igh-linkedin.png`. Mientras no existan, se muestra un estado pendiente sin enlaces ni solicitudes a imágenes ausentes. Añadirlos y refrescar el servidor de desarrollo habilita las capturas; producción necesita un nuevo build. Git no conserva carpetas vacías. No se añadieron dependencias ni conexiones a LinkedIn.

Las capturas se presentan completas en un marco 4:3 con `object-fit: contain`, sin filtros ni recomprimir el texto, y se pueden abrir a resolución original. Para verificar esta rama se copiaron temporalmente los dos adjuntos del usuario: **928×1292** y **2052×1148**. La [matriz de revisión](previews/experiences/results.json) pasó **8/8 combinaciones** de ES/EN, claro/oscuro y **360/1440px**, con ambas imágenes cargadas, originales HTTP 200, sin desbordamiento ni errores de ejecución observados con movimiento predeterminado. Se inspeccionaron visualmente [desktop con capturas](previews/experiences/es-dark-1440-captures.png) y [móvil con capturas](previews/experiences/en-light-360-captures.png). Estas imágenes de revisión documentan la presentación prevista; las copias temporales se retiraron tras comprobar que seguían siendo idénticas a los adjuntos originales.

El estado final con la carpeta vacía se comprobó a **1440px ES oscuro** y **360px EN claro**: dos estados pendientes, sin elementos de imagen/enlaces en la sección, sin desbordamientos ni errores de ejecución observados. Se inspeccionaron [desktop pendiente](previews/experiences/es-dark-1440-pending.png) y [móvil pendiente](previews/experiences/en-light-360-pending.png). Los screenshots de revisión ocultaron solo el encabezado fijo, enlace de salto y controles del entorno para evitar superposiciones.

`npm run verify`, con Node **24.19.0**, terminó con código **0** después de retirar las imágenes temporales: lint, tipos, formato, build y **21/21 E2E** correctos en **16.2 s**. Los recorridos existentes se ampliaron para comprobar ocho secciones, autores ES/EN, estado pendiente y lectura de las experiencias sin JavaScript; también comprueban carga y presentación sin recortes cuando existen archivos. La cadena conserva las pruebas responsive y axe existentes. Los cambios posteriores a esa ejecución se limitaron al registro de evidencia y a capturas de revisión; se comprobó su formato por separado.

La inspección inicial con movimiento reducido encontró el aviso de hidratación previamente documentado de `OrbitalLab`, ajeno a esta sección; la revisión visual se realizó con movimiento predeterminado. Las pruebas existentes de movimiento reducido siguen pasando, sin resolver ni certificar ese aviso. No se realizó una auditoría integral WCAG ni se validaron enlaces a publicaciones originales, aún no proporcionados.

El servidor local se mantiene en **http://127.0.0.1:3000/es#experiences**, con alternativa **http://127.0.0.1:3000/en#experiences**. No se crearon commits ni despliegues.

## Commit de Experiencias y comunidad — 8 de octubre de 2026

El usuario solicitó registrar la implementación anterior en un commit local. Antes del commit se encontraron las dos capturas completas incorporadas por el propietario en `public/images/experiences/`, con los nombres configurados y dimensiones **928×1292** (UTP) y **2052×1148** (IGH). Se actualizó la documentación vigente para reflejar su disponibilidad; la evidencia anterior del estado pendiente se conserva como historial de la implementación.

`npm run verify`, con Node **24.19.0**, terminó con código **0** con ambas imágenes presentes: lint, tipos, formato, build y **21/21 E2E** correctos en **18.2 s**. El recorrido de inicio comprobó la carga de las capturas, presentación con `object-fit: contain`, enlaces al original y autores ES/EN. La revisión visual previa documenta los mismos encuadres y dimensiones en desktop y móvil. El único cambio posterior a esta ejecución fue este registro de evidencia, cuyo formato se comprobó por separado.

El alcance del commit comprende la sección de experiencias, capturas, estilos, traducciones, pruebas y documentación. La educación y los idiomas aportados durante esta revisión permanecen como información para una etapa posterior; no se implementaron ni se incorporaron en este commit. No se realiza push ni despliegue. El servidor de desarrollo se conserva en **http://127.0.0.1:3000/es#experiences**.

## Actualización del stack personal — 8 de octubre de 2026

Por indicación del propietario se añadieron SQL Server y MySQL junto a PostgreSQL en bases de datos. El grupo «Herramientas y calidad» se renombró a «Herramientas y prácticas» / «Tools & practices» y ahora presenta Git, Docker y Testing. ESLint, Prettier y Playwright permanecen como dependencias de verificación del proyecto, sin declararse en el stack personal. Se actualizó `docs/content.md`; no se añadieron frameworks de testing ni niveles de dominio.

En ambas actualizaciones pasaron `npm run lint`, `npm run typecheck` y `npm run format:check` con Node **24.19.0**. La comprobación local de bases de datos validó ES a **1440px** y EN a **360px**, con los tres nombres visibles y sin desbordamiento. La de herramientas validó las **4 combinaciones** ES/EN y **360/1440px**, con los tres elementos nuevos, ausencia de las herramientas retiradas de la tarjeta y sin desbordamiento. Se inspeccionaron visualmente ambas tarjetas en desktop ES y móvil EN. No se añadieron pruebas permanentes para estos cambios de contenido ni se repitió la cadena completa de build/E2E. El layout, contratos y dependencias se conservaron.

Los cambios pendientes se registran en un commit local por la nueva instrucción de cierre de tareas del usuario. Educación e idiomas siguen sin implementar. El servidor de desarrollo permanece en **http://127.0.0.1:3000/es#stack**.

## Educación e idiomas — 8 de octubre de 2026

Se incorporó «Mi educación» después de Experiencias y comunidad y antes de Stack, con dos tarjetas académicas y un bloque de idiomas. Los datos confirmados por el propietario se mantienen en `data/portfolio.ts`: Ingeniería de Software en Universidad Tecnológica del Perú (UTP), Lima, Perú, **2026 – Actualidad**, **En curso**; Desarrollo de Sistemas de Información en IDAT – Instituto de Educación Superior, Lima, Perú, **2023**, **Egresado**. Se conserva el año único de IDAT sin inferir duración, grado, titulación ni fecha de inicio. Los nombres oficiales de las instituciones permanecen en español en ambos idiomas de la interfaz.

Los idiomas son Español nativo, Inglés intermedio con lectura técnica y comunicación oral/escrita, e Italiano básico. Sus traducciones EN conservan el mismo alcance. No se añadieron equivalencias MCER, porcentajes, certificaciones, logos ni documentos. `Education` es un componente de servidor que reutiliza `SectionHeading` y `Reveal`, con lista de programas y lista de definiciones para los idiomas; no añade interacciones, servicios, rutas ni dependencias.

Se actualizaron los contratos `EducationEntry` y `LanguageSkill`, la composición del inicio y los rótulos ES/EN de las secciones posteriores. Las tarjetas pasan de dos columnas a una en móvil y los idiomas de tres columnas a una. README y las guías de contenido, arquitectura y pruebas documentan dónde editar los datos y su alcance.

`npm run verify`, con Node **24.19.0**, terminó con código **0**: lint, tipos, formato, build y **22/22 E2E** correctos en **15.3 s**. Se añadió un recorrido bilingüe que comprueba las instituciones, programas, periodos, estados, idiomas y su ubicación en el orden de nueve secciones. El recorrido sin JavaScript comprueba también educación e idiomas. Las pruebas responsive y axe existentes siguen pasando; no constituyen una auditoría integral WCAG.

La [matriz adicional contra desarrollo local](previews/education/results.json) comprobó **12/12 combinaciones** de ES/EN, claro/oscuro y **360/768/1440px**, con dos programas, tres idiomas, estados correctos, sin desbordamiento ni errores de ejecución observados con movimiento predeterminado. Se inspeccionaron visualmente [desktop ES oscuro](previews/education/es-dark-1440.png) y [móvil EN claro](previews/education/en-light-360.png). Las capturas por sección ocultan encabezado fijo, enlace de salto y controles del entorno para evitar superposiciones; se finalizaron las animaciones de entrada antes de capturar. El aviso previo del laboratorio con movimiento reducido sigue fuera del alcance de esta sección.

Tras la verificación completa solo se añadieron este registro y las evidencias visuales; su formato se comprobó por separado. La tarea se cierra con un commit local según `AGENTS.md`, sin push ni despliegue. El servidor de desarrollo se mantiene en **http://127.0.0.1:3000/es#education**, con alternativa **http://127.0.0.1:3000/en#education**.

## UX/UI · Etapa 1: navegación y recorrido — 8 de octubre de 2026

Se reorganizó el inicio en ocho secciones: Hero, proyectos, identidad con proceso integrado, educación/idiomas, stack, experiencias/comunidad, laboratorio y contacto. GM Social antecede a MFA; Orbital Signal conserva `showInArchive: false` y sus detalles directos. El archivo ahora es de servidor y se retiraron los filtros y la ficha de proyectos futuros. Los resúmenes ES/EN de aporte conservan las atribuciones a otros integrantes.

Header y Footer comparten destinos tipados. Educación y Contacto son principales; Más reúne Experiencias y Labs. El menú compacto por debajo de 1280px es un disclosure nativo con todos los destinos y CV, con soporte de Escape, selección y clic exterior. Hero y Contacto ofrecen el CV existente. El cambio de idioma carga el documento localizado conservando ruta y ancla; se añadió `data-scroll-behavior="smooth"` para las transiciones de Next.

Se probó la restricción `dynamicParams: false` en el layout, pero Next 16.3.8 aplicaba también el cierre a slugs ausentes y reemplazaba su 404 EN localizada por la global ES, con `NoFallbackError`. Se conserva `generateStaticParams` ES/EN y el rechazo `isLocale`; `app/not-found.tsx` comparte la 404 global para los rechazos anteriores al layout. Así `/fr` responde 404 con diseño propio y los proyectos ausentes conservan su 404 localizada, sin añadir proxy ni redirecciones.

`npm run verify` con Node **24.21.0** terminó con código **0**: lint, tipos, formato, build y **24/24 E2E** en **18.3 s**. Los recorridos añadidos comprueban Educación, Más, CV a 1024px, selección/clic exterior, idioma con ancla, archivo ordenado y navegación móvil sin JavaScript. Se revisó visualmente identidad/proceso a 1440px y menú con CV a 360px en el navegador de desarrollo. No se afirma conformidad WCAG completa ni se validó contratación/conversión. El servidor **http://127.0.0.1:3000/es** permanece activo.

## UX/UI — etapa 2: superficies y movimiento (2026-10-08)

- Node 24.21.0: `npm run verify` pasó lint, tipos, formato, build actualizado y **26/26 E2E** (15.7s). Se añadieron recorridos de hover/foco, cambio de preferencia de movimiento, pausa fuera del viewport y navegación ES/EN sin errores de consola.
- Inspección visual: Identity Signal y proceso a 1440px, stack a 360px. Cards informativas estables; cards con acciones elevan hasta 3px y conservan su geometría de layout. No se expande ni oculta texto al pasar el mouse.
- Reveal: 400ms, 24px, una entrada, escalonado máximo 150ms. El laboratorio usa snapshots de servidor estables; CSS detiene animación desde el primer render con movimiento reducido y el estado cliente responde a cambios posteriores. Se pausa fuera de pantalla y al ocultar el documento.
- Se retiraron flechas sin destino del stack, se compactaron formación/stack/laboratorio y se homogeneizó la legibilidad de metadatos. La actualización de carga del retrato se incluye con las imágenes en la etapa 3.
- Un aviso de recarga de CSS de Turbopack durante HMR desapareció tras recargar el documento; las pruebas sobre producción no registraron errores de hidratación. La matriz responsive completa y evidencia del visor quedan para la etapa 3. Axe continúa siendo una comprobación parcial.

## UX/UI — etapa 3: casos, visor y cierre (2026-10-08)

- **Node 24.21.0**, Next 16.3.8: `npm run verify` terminó con código 0: lint, tipos, formato, build actualizado y **37/37 E2E** en **35.9s**. La matriz responsive cubrió **144/144 combinaciones** (seis anchos × ES/EN × oscuro/claro × inicio/tres casos/404 localizada/404 global), sin overflow horizontal. Se mantuvo una comprobación adicional de inicio a 1920px.
- Casos: títulos limitados a 56px (40px móvil), aporte personal antes de portada, índice con anclas independientes del idioma, atribuciones intactas y Orbital Signal accesible por URL pero ausente del archivo. Retrato y portada con loading eager conforme a la guía local de Image de Next; galerías lazy y PNG originales sin modificaciones.
- Visor compartido: teclado y touch simulado, anterior/siguiente, Escape, ciclo y retorno de foco, ajuste completo, tamaño original con scroll nativo, restauración del overflow/scroll, captions, autores y avisos demo. Se detectó y corrigió el paso del foco hacia el navegador con Shift+Tab desde el primer control. Axe en el visor no encontró violaciones en las reglas seleccionadas.
- Sin JavaScript: HTML y navegación de inicio/casos, disclosures, CV móvil, apertura del PNG original desde «Ampliar captura» y recuperaciones 404. La prueba adicional detectó que `notFound()` para parámetros no generados devolvía un documento de error sin contenido inicial en esta versión. Se corrigió con recuperación explícita en servidor y un proxy de routing que asigna HTTP 404 solo a idiomas/slugs no publicados; no añade auth, backend de negocio ni rutas públicas nuevas. Se probaron idioma inválido, variantes con guion/punto, slug ausente y recursos excluidos (PDF/icono/imágenes/robots).
- 404 global/localizada: misma marca, fuentes y tokens, acciones ES/EN separadas o Inicio/Proyectos, preferencia de tema conservada tras hidratación. RecoveryTheme evita el aviso de script inline observado cuando Next montaba el fallback raíz en cliente. Los guardas de metadata devuelven metadata 404 sin interrumpir la envoltura del documento; solo ES/EN y slugs existentes generan contenido de portafolio.
- Inspección visual: ocho secciones del inicio, cabeceras y contenido de los tres casos, galerías, 404 y visor, con capturas de producción a 390/1440px, revisión de menú/stack a 360px y comprobaciones geométricas de 768/1024/1280px. La matriz comprueba ambos idiomas/temas; las capturas seleccionadas conservadas representan ES oscuro desktop y EN claro móvil. No se ocultaron header ni contenido para capturarlas.

Evidencia seleccionada:

- [Inicio ES oscuro desktop](previews/ux-ui/es-dark-1440-home.png) y [EN claro móvil](previews/ux-ui/en-light-390-home.png).
- [Orbital Signal desktop](previews/ux-ui/es-dark-1440-projects-orbital-signal.png) y [móvil](previews/ux-ui/en-light-390-projects-orbital-signal.png).
- [MFA desktop](previews/ux-ui/es-dark-1440-projects-servicio-mfa.png) y [móvil](previews/ux-ui/en-light-390-projects-servicio-mfa.png).
- [GM Social desktop](previews/ux-ui/es-dark-1440-projects-plataforma-encuestas-gm.png) y [móvil](previews/ux-ui/en-light-390-projects-plataforma-encuestas-gm.png).
- [404 localizada](previews/ux-ui/en-light-390-projects-missing.png), [404 global](previews/ux-ui/es-dark-1440-missing-path.png), [visor desktop](previews/ux-ui/viewer-desktop.png) y [tamaño original móvil](previews/ux-ui/viewer-mobile-original.png).

Límites: Chromium y touch simulado; no Safari/Firefox, dispositivos físicos ni evaluación completa con lector de pantalla. Axe y las verificaciones de foco no certifican WCAG completa. La mejora de evaluación profesional requiere validación con usuarios; no se atribuyen resultados de contratación. Los efectos de dialog usan transiciones discretas según soporte del navegador; sin JavaScript se abre el archivo original. La recuperación global usa oscuro en HTML inicial y restaura la preferencia guardada al hidratar. El proxy requiere ejecución Next, coherente con el servidor actual; no se declara exportación estática nueva. Se mantiene el desarrollo en http://127.0.0.1:3000/es y http://127.0.0.1:3000/en.

## Interacciones de marca, cards y saludo (2026-10-08)

La marca usa un enlace nativo al inicio localizado con `#top`: vuelve arriba incluso al repetir el clic después de desplazarse sin cambiar el hash. Cada card del archivo conserva un único enlace «Explorar proyecto», extendido mediante CSS a toda su superficie, con foco visible alrededor de la card. Se mantienen los componentes de servidor y la navegación sin JavaScript. El saludo localizado repite escritura, pausa y borrado en un ciclo CSS de seis segundos; el cursor continúa parpadeando. Con movimiento reducido se muestra el texto completo y estático, conservado en el DOM.

`npm run verify` con Node **24.21.0** y Next **16.3.8** terminó con código **0**: lint, tipos, formato, build actualizado y **40/40 E2E** en **42.6s**. Los tres recorridos nuevos comprueban la marca desde inicio y detalle en ES/EN, clic repetido con el mismo hash, apertura desde contenido y margen de la card, un único enlace y activación por teclado, repetición de la animación y movimiento reducido. La matriz existente volvió a comprobar las **144 combinaciones** de tamaños, idiomas, temas y vistas sin overflow horizontal.

Se revisó visualmente el inicio y el archivo a 1440px y 390px en el navegador local. La [captura del archivo](previews/ux-ui/project-card-interactions.png) es un recorte de la captura de producción ES claro a 1440px de esta ejecución; las interacciones y el ciclo se verifican mediante los recorridos, no mediante una imagen estática. La cobertura sigue limitada a Chromium y touch simulado, sin certificar conformidad WCAG completa. Tras la verificación solo se añadió este registro y la captura; el formato se comprobó por separado. El servidor de desarrollo permanece activo en http://127.0.0.1:3000/es.

## Satélite y halo del retrato (2026-10-08)

Se implementaron las opciones aprobadas: una señal cian recorre el anillo intermedio en **28 segundos**, con estela corta SVG; el halo aumenta suavemente en **220ms** al pasar un puntero preciso sobre la escena. Retrato y anillos conservan dimensiones y posición. El tema claro usa menor opacidad; touch conserva el halo base. No se añadieron dependencias, canvas ni render loop JavaScript.

Hero y OrbitalScene conservan composición en servidor. HeroMotion aporta pausa/reanudación localizada y observadores separados del Hero y la escena: el satélite se pausa fuera del viewport, y los efectos se pausan con el documento oculto. El control manual muestra el saludo completo y permite volver al ciclo. Con movimiento reducido se eliminan órbita, estela y escritura; sin JavaScript se conservan fotografía y saludo estáticos y se oculta el control. Los snapshots iniciales son estables para la hidratación.

**Node 24.21.0**, Next **16.3.8**: la ejecución final de `npm run verify` terminó con código **0**, con lint, tipos, formato, build actualizado y **43/43 E2E** en **44.7s**. Los tres recorridos añadidos comprueban cuatro posiciones orbitales con radio constante, fotografía estable, halo en ambos temas, pausa por teclado/touch, movimiento reducido desde hidratación y al cambiar preferencia, visibilidad y lectura sin JavaScript. Se precisó el selector del botón de laboratorio para distinguirlo del nuevo control del Hero. La matriz existente volvió a comprobar **144 combinaciones** de tamaños, idiomas, temas y vistas sin overflow horizontal.

La inspección visual detectó y corrigió una reducción del retrato móvil producida por el ancho automático del nuevo contenedor; se conserva el ancho original y se añadió una comprobación de tamaño a 390px. La revisión también sustituyó una estela de trazo discontinuo por un arco SVG único para conservar una cola corta. Se revisó la escena en el navegador local a 1440/390px y las capturas finales de producción, con animación pausada y halo activado en desktop:

- [ES oscuro desktop](previews/ux-ui/portrait-desktop-dark.png).
- [EN claro desktop](previews/ux-ui/portrait-desktop-light.png).
- [ES oscuro móvil](previews/ux-ui/portrait-mobile.png).

Límites: Chromium y touch simulado; la visibilidad del documento se verificó mediante un evento simulado. No se probaron dispositivos físicos ni Safari/Firefox y no se afirma conformidad WCAG completa. Las capturas muestran estados estáticos; el recorrido comprueba el ciclo y sus controles. Tras la verificación solo se añadió este registro y las capturas, con formato comprobado por separado. El servidor local sigue activo en http://127.0.0.1:3000/es; no se realiza push ni despliegue.

## IPERC Antapaccay — caso de estudio (2026-10-18)

Se incorporó `iperc-antapaccay` al archivo junto a GM Social, antes de MFA, con detalle y metadatos ES/EN, aporte personal, seis funcionalidades, portada y galería. El propietario confirmó autoría de API y panel web; la aplicación móvil se atribuye a otros integrantes. Dos revisiones de código contrastaron dependencias, rutas, modelos, servicios, permisos y componentes conectados. El [registro de evidencia de IPERC](iperc-verification.md) conserva las fuentes y los límites. No se añadieron cargos, fechas del proyecto, métricas, enlaces privados ni tecnologías al stack personal.

Se reutilizaron `Project`, las vistas, el visor y los rótulos existentes. No fue necesario cambiar componentes, CSS, configuración o dependencias. La entrada distingue la consulta/administración web de la creación y registro de firmas expuestos por la API; limita los exportadores PETAR a altura e izaje y no presenta dashboards de demostración como datos operativos.

Las tres capturas originales del módulo real de control de tareas se obtuvieron desde una copia temporal aislada del frontend, con fixtures sintéticas y respuestas API simuladas, sin backend, credenciales reales ni datos operativos. Se ocultaron únicamente indicadores del entorno de desarrollo. Se comprobaron de forma independiente formato PNG, dimensiones **1920×1080**, **300 046 bytes** totales y las tres huellas SHA-256 contra [el manifiesto](previews/iperc-captures.json). Portada, galería y visor identifican la simulación. Las imágenes no acreditan persistencia, integración API, exportaciones reales ni producción.

**Node 24.22.0**, Next **16.3.8**: `npm run verify` terminó con código **0**: lint, generación de tipos/TypeScript, formato, build actualizado y **44/44 E2E** en **42.8 s**. La matriz responsive cubrió **168 combinaciones** (seis anchos × ES/EN × oscuro/claro × inicio/cuatro casos/dos recuperaciones), sin overflow horizontal ni errores de ejecución/hidratación observados. El recorrido nuevo comprueba publicación desde el archivo, metadata e idioma, atribución móvil, límites funcionales, carga de los tres PNG y originales HTTP 200. Se ampliaron los recorridos sin JavaScript, axe y orden del archivo, y se evitó que la prueba de cards dependiera de la posición de MFA.

La revisión visual usó el build de producción y Chromium a **1440px ES oscuro** y **390px EN claro**, sin ocultar contenido ni encabezado. Se inspeccionaron cabeceras, portada, texto completo, funcionalidades, galería y cards. Se comprobó además la apertura del visor del nuevo caso con original 1920×1080 y cierre por Escape en ambos tamaños, sin errores de página. La captura de la card móvil usa un viewport más alto para conservar el encabezado fijo fuera del elemento, sin cambiar la UI. El [registro visual](previews/iperc/visual-results.json) conserva ese detalle.

Evidencia seleccionada:

- Cabecera: [desktop ES](previews/iperc/es-dark-1440-header.png) y [móvil EN](previews/iperc/en-light-390-header.png).
- Galería: [desktop ES](previews/iperc/es-dark-1440-gallery.png) y [móvil EN](previews/iperc/en-light-390-gallery.png).
- Card del archivo: [desktop ES](previews/iperc/es-dark-1440-card.png) y [móvil EN](previews/iperc/en-light-390-card.png).

Límites: las capacidades de la API fuente se comprobaron mediante lectura de código; no se ejecutaron sus pruebas, servicios externos ni app móvil. La presentación se verificó en Chromium, sin Safari/Firefox ni dispositivos físicos, y axe no certifica conformidad WCAG completa. Tras `verify` solo se añadieron este registro y las evidencias visuales, con formato y diff comprobados por separado. Los servidores temporales de captura se detuvieron; el desarrollo del portafolio queda activo en http://127.0.0.1:3000/es/projects/iperc-antapaccay y http://127.0.0.1:3000/en/projects/iperc-antapaccay. Cierre con commit local, sin push ni despliegue.

## Carrusel de proyectos — UX/UI (2026-10-18)

La sección de proyectos presenta una card por vista, con flechas, contador y selectores directos, gesto táctil y desplazamiento por trackpad. Se mantiene el orden GM Social/IPERC/MFA, el contenido completo y un único enlace extendido por card. Se retiró la numeración interna de las cards del inicio para que la posición se lea solo en el contador; los identificadores de los detalles se conservan. La composición es horizontal desde **1024px** y vertical en tablet/móvil, con altura compartida para evitar saltos entre proyectos. No hay avance automático ni librerías nuevas.

`MissionArchive` conserva la composición de servidor y entrega las cards como hijos a la isla `ProjectCarousel`. CSS resuelve el scroll nativo y el ajuste entre cards; el estado cliente añade controles y anuncios ES/EN. Las flechas izquierda/derecha e Inicio/Fin funcionan con foco en el track, sin interceptar combinaciones del navegador con Alt/Ctrl/Meta. Tab conserva el recorrido por enlaces y alinea la card enfocada. Los botones mantienen el foco al llegar a los límites; el estado anuncia posición/título de forma discreta. Movimiento reducido usa cambios instantáneos. Sin JavaScript quedan presentes todas las cards y enlaces, con scroll y barra nativos; los controles dependientes de hidratación se ocultan y permanecen inertes. Se documentó el patrón y se actualizaron README, arquitectura, contenido y sistema visual.

**Node 24.22.0**, Next **16.3.8**: la ejecución final de `npm run verify` terminó con código **0**: lint, tipos, formato, build actualizado y **49/49 E2E** en **48.3 s**. Las cinco pruebas nuevas comprueban límites y foco, selección directa, desplazamiento suave hasta el destino real, teclado y enlaces fuera de vista, gesto táctil mediante CDP, selección conservada al redimensionar, movimiento reducido sin desplazar la página y navegación sin JavaScript. Se adaptaron los recorridos de IPERC/MFA para usar los controles visibles. La matriz de **168 combinaciones** volvió a pasar sin overflow horizontal ni errores de ejecución/hidratación observados; se mantienen las comprobaciones axe existentes sin certificar WCAG completa.

La revisión visual adicional contra producción comprobó los tres proyectos a **1440px ES oscuro**, **390px EN claro**, **768px ES claro** y **360px EN oscuro**, con alturas iguales entre cards en cada escenario, contador coherente, texto completo y ningún error de página o consola observado. Las capturas por sección usan un viewport alto para evitar que el encabezado fijo cubra el elemento; se conserva también una captura normal de **390×844**. No se ocultó contenido ni controles. Dimensiones, alturas y proyectos revisados están en [el registro visual](previews/carousel/visual-results.json).

Evidencia seleccionada:

- [Escritorio ES oscuro, GM Social](previews/carousel/es-dark-1440-section.png).
- [Móvil EN claro, IPERC](previews/carousel/en-light-390-section.png) y [viewport 390×844](previews/carousel/en-light-390-viewport.png).
- [Tablet ES claro, MFA](previews/carousel/es-light-768-section.png).
- [Móvil EN oscuro a 360px](previews/carousel/en-dark-360-section.png).

Límites: Chromium, gesto táctil simulado y revisión visual seleccionada; no Safari/Firefox, dispositivos físicos ni evaluación integral con lector de pantalla. La adaptación usa scroll nativo, no arrastre personalizado con mouse. Tras la verificación solo se añadieron este registro y las capturas, con formato y diff comprobados por separado. El servidor temporal de producción se detuvo y el desarrollo permanece activo en http://127.0.0.1:3000/es#projects y http://127.0.0.1:3000/en#projects. Cierre con commit local, sin push ni despliegue.

## Inicio siempre en oscuro (2026-10-18)

Cada apertura o recarga de documento comienza en oscuro, incluso si el sistema o una antigua preferencia guardada indican claro. Los layouts localizados y las recuperaciones globales emiten `data-theme="dark"` desde el servidor. `AppProvider` controla `forcedTheme` de next-themes con estado React inicializado en oscuro; Header alterna ese estado mediante `useThemeToggle`, sin persistir la elección. La navegación interna de Next conserva el tema elegido durante la visita; una recarga, apertura directa o cambio de idioma con carga completa vuelve a oscuro. `RecoveryTheme` mantiene oscuro el documento de recuperación sin consultar `localStorage` ni añadir un bootstrap inline.

**Node 24.22.0**, Next **16.3.8**: `npm run verify` terminó con código **0**: lint, tipos, formato, build actualizado y **49/49 E2E** en **49.8 s**. El recorrido de tema verifica sistema claro, preferencia previa clara, HTML inicial oscuro, alternancia manual, conservación al abrir un proyecto mediante Next, reinicio oscuro tras recarga/cambio de idioma y conservación intacta de la clave antigua. También comprueba apertura con sistema oscuro y recuperación 404 oscura.

La matriz responsive ahora activa el claro mediante el botón visible de cada documento y cubre **156 combinaciones**: seis anchos × ES/EN × seis vistas con ambos temas, más la 404 global solo en oscuro, que no ofrece selector. Pasó sin overflow ni errores de ejecución/hidratación observados, junto a las comprobaciones axe y recorridos sin JavaScript existentes. La paleta y el layout no cambiaron; no se añadieron nuevas capturas de revisión. La cobertura sigue limitada a Chromium y no certifica conformidad WCAG completa.

Se actualizaron README y las guías de arquitectura, sistema visual, seguridad y pruebas. Tras la cadena completa solo se añadió este registro, con formato y diff comprobados por separado. El desarrollo permanece activo en http://127.0.0.1:3000/es#projects. Cierre con commit local, sin push ni despliegue.

## CTA de proyectos con hover (2026-10-19)

«Explorar proyecto» / «Explore project» usa la apariencia primaria del sistema: fondo de acento, texto de contraste y altura de **48px**. El hover directo cambia a `accent-hover` y eleva el CTA **2px** en **180ms**. Se conserva el único enlace extendido de cada card; su superficie visual queda encima del overlay para que el hover del resto de la card no active el efecto del CTA. La navegación por teclado resalta el control y el contorno de la card; movimiento reducido elimina los desplazamientos. El contenido, los títulos, las atribuciones, el carrusel y la apertura desde toda la card permanecen como en la versión restaurada. No se añadieron dependencias ni JavaScript.

**Node 24.22.0**, Next **16.3.8**: `npm run verify` terminó con código **0**: lint, tipos, formato, build actualizado y **49/49 E2E** en **50.0 s**. El recorrido de hover/foco comprueba altura, cambio de color y elevación solo sobre el CTA, foco visible y movimiento reducido. Los recorridos existentes verifican navegación ES/EN, clic desde texto/padding, enlace único, acceso sin JavaScript y las **156 combinaciones** responsive; también pasaron las comprobaciones axe existentes.

Se revisó visualmente el build de producción a **1440px ES oscuro** (GM Social con hover y foco de teclado) y **390px EN claro** (IPERC). Una comprobación adicional a **1440px EN claro** sobre MFA confirmó color de hover y foco. Se activó el claro con el selector visible y el foco mediante Tab. No se observaron overflow horizontal ni errores de página/consola. Las capturas por sección usan viewports altos para conservar todo el contenido y dejar el header fijo fuera del elemento, sin ocultar controles.

- [Hover del CTA en escritorio](previews/project-cta/es-dark-1440-hover.png).
- [Foco de teclado](previews/project-cta/es-dark-1440-focus.png).
- [CTA en móvil y tema claro](previews/project-cta/en-light-390.png).
- [Registro de estilos y escenarios](previews/project-cta/visual-results.json).

Límites: Chromium y touch simulado, sin Safari/Firefox ni dispositivos físicos. Axe no acredita conformidad WCAG completa y no se midió conversión. Se actualizaron las guías de sistema visual y pruebas; la arquitectura y el contenido no cambian. Tras `verify` solo se añadieron este registro y las capturas, con formato y diff comprobados por separado. El servidor temporal de producción se detuvo y el desarrollo permanece activo en http://127.0.0.1:3000/es#projects. Cierre con commit local, sin push ni despliegue.

## Flechas flotantes del carrusel (2026-10-19)

Las flechas anterior/siguiente se superponen sobre los bordes izquierdo/derecho de la card, centradas verticalmente. Son circulares, de **48px** en escritorio/tablet y **44px** en móvil, con fondo de tema al 88%, blur de 8px, borde visible, hover de acento y foco interior. En móvil sobresalen 16px hacia fuera; el padding lateral del texto pasa de 24px a 32px para mantener separación. El contador permanece arriba y los selectores directos debajo. Se conservan contenido, CTA, orden, límites, foco, gesto táctil y movimiento reducido.

`project-carousel-stage` reúne track y controles en una capa aislada; las flechas no se desplazan con los proyectos y quedan sobre el enlace extendido de la card. Solo los botones capturan eventos, dejando el resto del área disponible para swipe y navegación. No se añadieron dependencias ni lógica de navegación. Sin JavaScript, flechas/contador/paginación permanecen ocultos y los enlaces y scroll nativo siguen disponibles.

**Node 24.22.0**, Next **16.3.8**: `npm run verify` terminó con código **0**: lint, tipos, formato, build actualizado y **50/50 E2E** en **50.5 s**. El recorrido nuevo comprueba posición sobre bordes opuestos, centrado, tamaño táctil, límites del viewport, separación respecto al texto móvil y clic de navegación sin abrir el caso a **1440/768/390/360px**. Pasaron también los recorridos de foco/límites, swipe mediante CDP, teclado, CTA, movimiento reducido, acceso sin JavaScript y las **156 combinaciones** responsive, junto a las comprobaciones axe existentes.

Se revisaron capturas de producción a **1440px ES oscuro** (GM Social), **390px EN claro** (IPERC) y **768px ES claro** (MFA), con comprobación geométrica adicional a **360px EN oscuro**. Las flechas permanecieron centradas e íntegramente dentro del viewport, las cards conservaron alturas iguales en cada escenario y no se observaron overflow horizontal ni errores de página/consola. La revisión adicional comprobó anterior/siguiente y foco mediante Tab en los cuatro escenarios. Las capturas incluyen todo el ancho para mostrar la parte exterior de las flechas y usan viewports altos para conservar la sección completa debajo del header visible. No se ocultó contenido ni controles.

- [Escritorio ES oscuro](previews/floating-carousel/es-dark-1440.png).
- [Móvil EN claro](previews/floating-carousel/en-light-390.png).
- [Tablet ES claro](previews/floating-carousel/es-light-768.png).
- [Geometría y escenarios](previews/floating-carousel/visual-results.json).

Límites: Chromium, touch simulado y revisión visual seleccionada, sin Safari/Firefox ni dispositivos físicos. Axe no certifica conformidad WCAG completa. Se actualizaron arquitectura, sistema visual y pruebas; no hubo cambios de contenido ES/EN. Tras `verify` solo se añadieron evidencias y documentación, con formato y diff comprobados por separado. El servidor temporal de producción se detuvo y el desarrollo permanece activo en http://127.0.0.1:3000/es#projects. Cierre con commit local, sin push ni despliegue.

## Caso Plenaris (2026-12-17)

Se añadió `plenaris`, el SaaS para centros de terapia que el propietario cofundó y desarrolla solo con agentes de IA (Claude Code y Codex). El propietario autorizó mostrarlo. Es el primer caso del archivo; el orden queda Plenaris, GM Social, IPERC Antapaccay y MFA. El detalle ES/EN enlaza a https://plenaris.pe y usa cuatro WebP del centro de demostración con datos ficticios, copiados sin cambios del sitio público. Cada afirmación tiene su fuente en el [registro de evidencia](plenaris-verification.md); dimensiones y huellas, en el [manifiesto](previews/plenaris-captures.json).

**Node 24.22.0**, Next **16.3.8**: `npm run verify` terminó con código **0**: lint, tipos, formato, build y **51/51 E2E** en **56.9 s**. El recorrido nuevo comprueba que Plenaris encabeza el archivo, su aporte, el rótulo «05 / SAAS PROPIO · EN PRODUCCIÓN / 2026», el enlace externo con `noopener noreferrer`, seis funcionalidades, el aviso de datos ficticios en portada y galería, cinco imágenes de 1280 px y cuatro originales `image/webp` con HTTP 200, y el cambio a EN. Los recorridos de carrusel, archivo, apertura de cards y acceso sin JavaScript se actualizaron a cuatro proyectos. Axe incluye el nuevo detalle, y la matriz responsive pasa a **180 combinaciones** con la nueva ruta.

Revisión visual del build de producción a **1440px ES oscuro** (card del archivo, cabecera del detalle y galería) y **390px EN claro** (card y detalle tras navegar desde el archivo). Sin overflow horizontal ni errores de consola. En escritorio, la captura del PDF es más alta que las demás y la segunda fila de la galería queda con alturas distintas, como permite `align-items: start`. No se guardaron capturas de revisión.

Límites: Chromium, sin Safari/Firefox ni dispositivos físicos. Los hechos de Plenaris salen de la lectura de sus repositorios y del sitio público; no se ejecutaron sus suites ni se consultó producción. Axe no certifica conformidad WCAG completa. Tras `verify` solo se añadió este registro, con formato comprobado por separado. El servidor temporal de producción se detuvo. Cierre con commit local, sin push ni despliegue.

### Publicación del caso Plenaris (2026-12-17)

A pedido del propietario se hizo push de `55eb6ef` a `origin/main`. Antes del push se reemplazaron en `docs/plenaris-verification.md` los nombres internos de la política RLS y del rol de base de datos de Plenaris por descripciones genéricas, y el commit local se rehízo. Vercel construyó el despliegue de producción en unos 38 s (estado READY, región iad1), con alias https://portfolio-jeampieer.vercel.app.

En producción respondieron **HTTP 200** `/es`, `/en`, `/es/projects/plenaris` y `/en/projects/plenaris`, y las cuatro capturas con `image/webp` y los mismos tamaños en bytes del manifiesto. El detalle tiene el título esperado y el enlace a https://plenaris.pe con `target="_blank"` y `rel="noopener noreferrer"`. El inicio publicado muestra Plenaris como primera card de 04.

Límites: `SITE_URL` sigue sin definirse en Vercel, así que producción conserva `noindex, nofollow`, `Disallow: /` y sitemap vacío, sin Open Graph. No se repitieron los E2E contra producción; la revisión fue por HTTP y una captura del inicio.

### Indexación en producción (2026-12-17)

A pedido del propietario se definió `SITE_URL=https://portfolio-jeampieer.vercel.app` en Vercel, solo para producción. Antes se construyó en local con esa variable: build correcto, `robots.txt` con `Allow: /` y el sitemap, sitemap con 12 rutas, y canonical, hreflang ES/EN/x-default y Open Graph en el inicio y en Plenaris. Después se lanzó un despliegue de producción nuevo de `380757a` (READY en unos 33 s).

En producción, `robots.txt` permite el rastreo y apunta al sitemap, el sitemap lista 12 URL, y `/es`, `/en`, `/es/projects/plenaris` y `/en/projects/plenaris` emiten `index, follow` con canonical, `og:title` y `og:url` del dominio de producción.

Límites: Open Graph es solo de texto, sin imagen. El sitemap incluye Orbital Signal, que sigue oculto del archivo pero mantiene su ruta, como está documentado. No se solicitó indexación a buscadores ni se probó la vista previa en LinkedIn. El alias `portfolio-jeampieers-projects.vercel.app` redirige al inicio de sesión de Vercel. A pedido del propietario, el homepage del repositorio `jeampieer/portfolio` en GitHub, que usaba ese alias, se cambió a https://portfolio-jeampieer.vercel.app; la página pública del repositorio muestra el enlace nuevo, que responde 307 a `/es` y luego 200 sin login.
