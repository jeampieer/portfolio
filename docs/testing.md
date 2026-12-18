# Verificación

## Entorno reproducible

```bash
nvm use
npm ci
npx playwright install chromium
npm run verify
```

`verify` corre lint, tipos, formato, build y E2E. Next 16 no ejecuta ESLint dentro de `next build`, por eso es un paso explícito. `typecheck` ejecuta `next typegen` antes de `tsc` para funcionar en un checkout limpio.

Los E2E sirven el build de producción en `127.0.0.1:3100`, con dos workers y Chromium. No dependen del dev server ni de datos externos. El puerto debe estar libre. `reuseExistingServer: false` evita probar por error otro proceso. `test:e2e` por separado requiere ejecutar `build` después de editar código.

## Cobertura

- Redirección inicial y ocho secciones principales, incluidas experiencias y comunidad, autores ES/EN y estado pendiente sin imágenes rotas cuando la carpeta está vacía.
- Educación entre identidad y stack, programas UTP/IDAT, periodos y estados confirmados, y tres idiomas con sus niveles y el alcance del inglés en ES/EN. Educación e idiomas legibles sin JavaScript.
- Rutas y contenido ES/EN, también en detalles de proyectos.
- Inicio oscuro con sistema y preferencia guardada claros, HTML inicial oscuro, alternancia manual y conservación al navegar con Next. Recargas y cambios de idioma mediante documento completo vuelven a oscuro; las 404 globales también.
- Cards compuestas en servidor y carrusel sin filtros, orden Plenaris/GM Social/IPERC/MFA y Orbital Signal oculto con rutas directas.
- Navegación al caso MFA, título/metadatos ES/EN y atribución del despliegue inicial; ausencia de fechas inventadas, ilustración y enlaces públicos al servicio; cuatro capturas 1920×1080, proporción 16:9, originales PNG con HTTP 200 y aviso ES/EN de datos sintéticos y cliente local de prueba.
- Caso GM Social, ocho capturas horizontales 1920×1080 cargadas con proporción 16:9 conservada, enlaces a originales PNG con HTTP 200, aviso demo y navegación ES/EN.
- Caso IPERC Antapaccay, aporte API/web y atribución móvil, seis funcionalidades con límites de firma/exportación, metadatos y navegación ES/EN, tres capturas 1920×1080 con originales PNG y aviso explícito de respuestas API simuladas. Incluido en recorridos sin JavaScript, axe y matriz responsive.
- Laboratorio: teclado en slider, órbita, pausa y reset.
- Movimiento reducido y contenido visible.
- Menú móvil, cierre por Escape y por navegación.
- Ausencia de overflow horizontal a 360, 390, 768, 1024, 1280 y 1440px, con comprobación adicional a 1920px en ambos idiomas.
- axe WCAG A/AA en ambos temas/idiomas y página de detalle.
- 404, robots de desarrollo y ausencia de enlaces vacíos.
- Lectura del contenido y navegación a los cuatro casos de estudio sin JavaScript.
- Enlace para saltar al contenido como primer destino de teclado.

Los errores conservan trazas y capturas en `test-results/`; el reporte HTML está en `playwright-report/`. Ambos se excluyen de Git. `npx playwright show-report` abre el reporte.

## Revisión manual

Comprobar composición, tamaños, recortes, foco visible y encabezado al hacer scroll. Abrir ES/EN, claro/oscuro y una ventana móvil. Verificar enlaces de contacto, CV y redes después de completar esos valores; no se declaran probados mientras estén vacíos.

axe no sustituye una evaluación manual con lector de pantalla, todos los navegadores, dispositivos físicos ni auditorías completas de WCAG. El rango de pantallas comprobado no garantiza todos los tamaños posibles.

Resultados de la entrega: [verification.md](verification.md).

## Cierre de tareas

Cada agente cierra una tarea con cambios mediante un commit local de su trabajo, después de ejecutar las comprobaciones aplicables. Debe evaluar si corresponde actualizar las guías de `docs/` e incluirlas en el mismo commit; las etapas significativas conservan evidencia y límites en `verification.md`. Revisar el diff preparado para evitar incluir cambios ajenos y comunicar el hash y las verificaciones realizadas. Las tareas de análisis o lectura sin cambios no generan commits vacíos. Esta regla no autoriza push ni despliegues; una instrucción explícita del usuario de no hacer commit prevalece. La regla completa vive en [AGENTS.md](../AGENTS.md).

Los recorridos UX comprueban ocho secciones principales, proceso dentro de identidad, orden Plenaris/GM Social/IPERC/MFA, aporte localizado, Educación, Más y CV móvil. El cambio ES/EN conserva anclas y slug. Se prueba el disclosure nativo y el CV con JavaScript deshabilitado.

Las cards se prueban con hover y foco: las informativas no se transforman, las enlazadas elevan 3px y eliminan desplazamiento bajo movimiento reducido. El CTA primario «Explorar proyecto» mide al menos 48px de alto, mantiene su aspecto base al pasar por la card y solo cambia al color de hover y eleva 2px con el puntero directamente encima. Se comprueba su foco visible y la eliminación del desplazamiento con movimiento reducido. También se comprueba pausa del laboratorio fuera de viewport, cambio dinámico de preferencia y ausencia de errores de hidratación/navegación ES/EN.

El visor se prueba con teclado y touch simulado: apertura, anterior/siguiente, foco cíclico, Escape, tamaño original con desplazamiento, ajuste sin overflow, atribuciones/avisos y devolución del foco/scroll. Los originales siguen accesibles sin JavaScript. Las variantes 404 conservan HTML de recuperación sin JavaScript; el proxy asigna HTTP 404 a parámetros no publicados y deja pasar los recursos estáticos. La 404 global conserva el oscuro inicial, carga las fuentes y ofrece recuperaciones ES/EN; la localizada vuelve a Proyectos.

`responsive.spec.ts` recorre seis anchos (360, 390, 768, 1024, 1280, 1440), dos idiomas, dos temas y inicio, cinco proyectos y 404 localizada en ambos temas, más 404 global solo en oscuro (**180 combinaciones**). El claro se activa mediante el control visible de cada documento, sin precargar `localStorage`. La recuperación global no ofrece selector de tema y abre siempre en oscuro. Comprueba HTTP, tema real, overflow, límites tipográficos e intercambio de navegación a 1280px. Guarda páginas completas a 390/1440px para inspección visual; los artefactos seleccionados están en `docs/previews/ux-ui/`. Estas comprobaciones usan Chromium, no dispositivos físicos ni todos los navegadores.

Se prueban clics repetidos de marca tras desplazarse con el mismo hash y regreso desde detalle en ES/EN; apertura de cards desde texto, padding y teclado con un solo destino por card; ciclos de escritura/borrado del saludo y su estado completo bajo movimiento reducido.

La señal del retrato se comprueba en cuatro posiciones del ciclo, conservando radio y fotografía estable. Se verifica halo por hover en ambos temas, pausa/reanudación por teclado y touch simulado, pausa fuera del viewport y visibilidad del documento mediante evento simulado. Movimiento reducido se prueba desde hidratación y al cambiar la preferencia; sin JavaScript, saludo y retrato permanecen estáticos y el control se oculta.

`carousel.spec.ts` cubre controles y límites, conservación del foco, selección directa, navegación con flechas e Inicio/Fin, Tab hacia enlaces fuera de vista, desplazamiento táctil mediante eventos CDP, conservación del proyecto al redimensionar, desplazamiento instantáneo con movimiento reducido y lectura/navegación sin JavaScript. A 1440/768/390/360px comprueba que las flechas flotantes crucen los bordes opuestos de la card, queden centradas y dentro del viewport, midan al menos 44px, no invadan el área de texto móvil y cambien de proyecto sin abrir su enlace. Los recorridos de IPERC y MFA seleccionan primero su card mediante controles visibles. Las capturas de la matriz responsive restablecen la primera card después de verificar las imágenes de todos los proyectos.
