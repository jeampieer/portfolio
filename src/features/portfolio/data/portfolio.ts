import type {
    EducationEntry,
    LanguageSkill,
    Project,
    SkillGroup,
} from "@/features/portfolio/types/portfolio.types";
import { gmSocialGallery } from "@/features/portfolio/data/gm-social-gallery";
import { mfaGallery } from "@/features/portfolio/data/mfa-gallery";
import { ipercGallery } from "@/features/portfolio/data/iperc-gallery";
import { plenarisGallery } from "@/features/portfolio/data/plenaris-gallery";

// Publish only the project details explicitly approved by the owner.
export const projects: Project[] = [
    {
        slug: "orbital-signal",
        showInArchive: false,
        number: "01",
        title: { es: "Orbital Signal", en: "Orbital Signal" },
        artwork: "orbital-signal",
        category: "frontend",
        year: "2026",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        description: {
            es: "Una identidad digital donde ingeniería y diseño comparten la misma órbita.",
            en: "A digital identity where engineering and design share the same orbit.",
        },
        problem: {
            es: "Crear un espacio personal para presentar proyectos de software, con una identidad coherente y contenido en dos idiomas.",
            en: "Create a personal space to showcase software projects, with a consistent identity and content in two languages.",
        },
        architecture: {
            es: "Next.js App Router, páginas prerenderizadas por idioma y organización por features. Componentes de servidor para el contenido y componentes cliente para las interacciones.",
            en: "Next.js App Router, prerendered locale pages and a feature-based structure. Server components for content and client components for interactions.",
        },
        impact: {
            es: "Una base bilingüe con temas claro y oscuro, navegación por teclado y contenido editable desde un único módulo. Sin métricas de uso publicadas todavía.",
            en: "A bilingual foundation with light and dark themes, keyboard navigation and content editable from one module. No usage metrics published yet.",
        },
        learnings: {
            es: "La identidad visual también es un sistema: tokens compartidos, tipografía consistente y movimiento que respeta las preferencias de accesibilidad.",
            en: "Visual identity is a system too: shared tokens, consistent typography and motion that respects accessibility preferences.",
        },
        gallery: [],
    },
    {
        slug: "plenaris",
        number: "05",
        title: {
            es: "Plenaris — Software para centros de terapia",
            en: "Plenaris — Software for therapy centers",
        },
        contributionSummary: {
            es: "Cofundador y único desarrollador: API, web, despliegue y respaldos, construidos con agentes de IA (Claude Code y Codex).",
            en: "Co-founder and sole developer: API, web app, deployment and backups, built with AI coding agents (Claude Code and Codex).",
        },
        category: "fullstack",
        year: "2026",
        context: {
            es: "SAAS PROPIO · EN PRODUCCIÓN",
            en: "OWN SAAS · IN PRODUCTION",
        },
        cover: plenarisGallery[0],
        tags: [
            "Django REST Framework",
            "PostgreSQL",
            "Next.js",
            "React",
            "TypeScript",
            "Ant Design",
            "TanStack Query",
            "GitHub Actions",
        ],
        description: {
            es: "SaaS multicentro para centros de terapia: pacientes, historias y documentos clínicos con borradores e informes en PDF, agenda con Google Calendar y finanzas. En producción desde diciembre de 2026.",
            en: "Multi-tenant SaaS for therapy centers: patients, clinical records and documents with drafts and PDF reports, scheduling with Google Calendar and finances. In production since December 2026.",
        },
        problem: {
            es: "En un centro de terapia pequeño, las historias, los documentos, las citas y los cobros suelen quedar repartidos entre carpetas, hojas de cálculo y mensajes. Plenaris nació en el centro que dirige la cofundadora, terapeuta, para reunir ese trabajo en una sola plataforma y ofrecerla después a otros centros sin que compartan su información.",
            en: "In a small therapy center, clinical records, documents, appointments and payments tend to be scattered across folders, spreadsheets and chat messages. Plenaris started at the center run by the co-founder, a therapist, to bring that work into one platform and later offer it to other centers without them sharing data.",
        },
        participation: {
            es: "Soy cofundador y el único desarrollador del proyecto. Construí la API, la aplicación web, el sitio público, el despliegue y los respaldos. Trabajé con agentes de IA (Claude Code y Codex) a partir de reglas versionadas en AGENTS.md, documentos de arquitectura y verificaciones automáticas que cada cambio debe pasar. La cofundadora es terapeuta y dirige el centro donde se usa la plataforma.",
            en: "I am the co-founder and the project's only developer. I built the API, the web app, the public site, the deployment and the backups. I worked with AI coding agents (Claude Code and Codex) guided by rules versioned in AGENTS.md, architecture documents and automated checks that every change must pass. The co-founder is a therapist and runs the center where the platform is used.",
        },
        architecture: {
            es: "La API usa Django 5.2, Django REST Framework y JWT sobre PostgreSQL 18 en Neon, y se despliega en Render. La web usa Next.js 16, React 19 y TypeScript estricto, con Ant Design, TanStack Query, Tiptap para el editor y React PDF para los informes, y se despliega en Vercel. La sesión vive en cookies httpOnly: un BFF del servidor añade el token a cada solicitud a la API. Cada centro entra por su propio subdominio, con su marca. GitHub Actions ejecuta la integración continua y un respaldo diario cifrado de la base de datos y los archivos.",
            en: "The API runs Django 5.2, Django REST Framework and JWT on PostgreSQL 18 in Neon and is deployed on Render. The web app uses Next.js 16, React 19 and strict TypeScript, with Ant Design, TanStack Query, Tiptap for the editor and React PDF for reports, and is deployed on Vercel. The session lives in httpOnly cookies: a server-side BFF adds the token to each API request. Each center has its own subdomain and branding. GitHub Actions runs CI and a daily encrypted backup of the database and files.",
        },
        decisions: {
            es: "El aislamiento entre centros lo garantiza PostgreSQL, no solo el código de la aplicación: seguridad a nivel de fila (RLS) forzada en las tablas de cada centro y claves foráneas compuestas que incluyen su identificador. La API se conecta con un rol que no es superusuario ni puede saltarse esas políticas. El paso de un centro a varios se hizo por fases: los comandos de mantenimiento simulan y deshacen los cambios por defecto, y solo los aplican con una confirmación explícita. Las reglas para los agentes viven en cada repositorio, junto a la documentación, para que cada sesión de trabajo siga los mismos criterios.",
            en: "Isolation between centers is enforced by PostgreSQL, not only by application code: forced row-level security (RLS) on each center's tables and composite foreign keys that include the center's ID. The API connects with a role that is neither a superuser nor allowed to bypass those policies. The move from one center to many was done in phases: maintenance commands simulate and roll back by default and only apply changes with an explicit confirmation. Agent rules live in each repository next to the documentation, so every working session follows the same criteria.",
        },
        impact: {
            es: "En producción desde el 5 de diciembre de 2026 en el centro de la cofundadora, unas seis semanas después del primer commit. El 15 de diciembre se completó el paso a la versión multicentro y el centro volvió a operar sobre ella. El backend tiene más de mil pruebas con pytest, y la web, pruebas unitarias con Vitest y recorridos de navegador contra un Django real aislado, con datos sintéticos. Por ahora la plataforma la usa un centro; no se publican métricas de uso.",
            en: "In production since December 5, 2026, at the co-founder's center, about six weeks after the first commit. On December 15 the move to the multi-tenant version was completed and the center resumed work on it. The backend has more than 1,000 pytest tests, and the web app has Vitest unit tests and browser walkthroughs against a real, isolated Django backend with synthetic data. For now one center uses the platform; no usage metrics are published.",
        },
        learnings: {
            es: "Los agentes de IA aceleran el trabajo cuando las reglas, la arquitectura y las pruebas están escritas; el diseño, la revisión y la verificación siguen siendo mi responsabilidad. Con datos clínicos, el aislamiento debe garantizarlo la base de datos, y una migración de producción se ensaya antes con datos sintéticos.",
            en: "AI agents speed up the work when rules, architecture and tests are written down; design, review and verification remain my responsibility. With clinical data, isolation must be enforced by the database, and a production migration is rehearsed first with synthetic data.",
        },
        features: [
            {
                title: {
                    es: "Pacientes e historias clínicas",
                    en: "Patients and clinical records",
                },
                description: {
                    es: "Registro de pacientes con búsqueda por nombre, DNI o número de historia, filtro por estado e historia clínica de cada paciente.",
                    en: "Patient registry with search by name, ID or record number, a status filter and each patient's clinical record.",
                },
            },
            {
                title: {
                    es: "Documentos clínicos e informes PDF",
                    en: "Clinical documents and PDF reports",
                },
                description: {
                    es: "Anamnesis y otros documentos clínicos con borradores privados por autor y centro, e informes en PDF con la marca del centro.",
                    en: "Intake assessments and other clinical documents with private drafts per author and center, and PDF reports with the center's branding.",
                },
            },
            {
                title: { es: "Agenda y Google Calendar", en: "Scheduling and Google Calendar" },
                description: {
                    es: "Calendario mensual y vista del día por terapeuta, con la asistencia y el pago de cada cita, y conexión con Google Calendar por centro.",
                    en: "Monthly calendar and daily view by therapist, with attendance and payment for each appointment, and a Google Calendar connection per center.",
                },
            },
            {
                title: { es: "Finanzas del centro", en: "Center finances" },
                description: {
                    es: "Cobros, gastos, caja, entregas a terapeutas y porcentajes de reparto calculados a partir de cada atención.",
                    en: "Collections, expenses, cash, therapist payouts and revenue-split percentages calculated from each session.",
                },
            },
            {
                title: {
                    es: "Multicentro con aislamiento en la base de datos",
                    en: "Multi-tenancy enforced by the database",
                },
                description: {
                    es: "Cada centro tiene su subdominio, su marca y sus datos, separados en PostgreSQL con RLS forzada y claves foráneas compuestas.",
                    en: "Each center has its own subdomain, branding and data, separated in PostgreSQL with forced RLS and composite foreign keys.",
                },
            },
            {
                title: { es: "Operación y respaldos", en: "Operations and backups" },
                description: {
                    es: "Integración continua en GitHub Actions, despliegue en Render, Vercel y Neon, y respaldo diario cifrado de la base de datos y los archivos fuera de Neon.",
                    en: "CI on GitHub Actions, deployment on Render, Vercel and Neon, and a daily encrypted backup of the database and files outside Neon.",
                },
            },
        ],
        galleryNotice: {
            es: "Capturas del centro de demostración de Plenaris con datos ficticios, las mismas que publica plenaris.pe. No muestran pacientes reales ni el centro en producción.",
            en: "Screenshots of the Plenaris demo center with fictitious data, the same ones published on plenaris.pe. They show no real patients and not the production center.",
        },
        gallery: plenarisGallery,
        demoUrl: "https://plenaris.pe",
    },
    {
        slug: "servicio-mfa",
        number: "02",
        title: {
            es: "Servicio MFA para plataformas empresariales",
            en: "MFA service for enterprise platforms",
        },
        contributionSummary: {
            es: "Reconstrucción y refactorización del backend, validaciones y optimización del flujo de correo. Despliegue inicial a cargo de otro integrante.",
            en: "Backend reconstruction and refactoring, validation and email flow optimization. Initial deployment by another team member.",
        },
        category: "backend",
        cover: mfaGallery[2],
        context: {
            es: "BACKEND EMPRESARIAL · PROYECTO PRIVADO",
            en: "ENTERPRISE BACKEND · PRIVATE PROJECT",
        },
        tags: ["Python", "Django", "Django REST Framework"],
        description: {
            es: "Reconstrucción y refactorización de un servicio de autenticación multifactor, con controles de plataforma y destinatario en los flujos de correo, y caché de configuración por plataforma.",
            en: "Reconstruction and refactoring of a multifactor authentication service, with platform and recipient checks in email flows, and caching of platform configuration.",
        },
        problem: {
            es: "Heredé un servicio MFA empresarial que había dejado de funcionar tras varios fallos. La documentación era insuficiente para seguir el flujo completo. Necesitaba entender el código existente y reorganizar el backend, incluidos el registro de usuarios y el envío de correos y códigos, para atender solicitudes de varias plataformas conectadas.",
            en: "I inherited an enterprise MFA service that had stopped working after several failures. The documentation was insufficient to follow the complete flow. I needed to understand the existing code and reorganize the backend, including user registration and email and code delivery, to handle requests from several connected platforms.",
        },
        participation: {
            es: "Primero estudié el código y reconstruí el flujo de principio a fin. Después rehíce y refactoricé el backend, extendí las validaciones y optimicé el registro de usuarios y el envío de correos y códigos. Mi participación se centró en reconstrucción, refactorización, validaciones y optimización. No desarrollé el servicio original. Despliegue inicial realizado por otro integrante del equipo.",
            en: "I first studied the code and reconstructed the flow from start to finish. I then rebuilt and refactored the backend, extended the validations and optimized user registration and email and code delivery. My contribution focused on reconstruction, refactoring, validation and optimization. I did not develop the original service. Initial deployment performed by another team member.",
        },
        architecture: {
            es: "El servicio es exclusivamente backend, desarrollado con Python, Django y Django REST Framework. En los flujos de correo identifica la plataforma solicitante y valida su clave, almacenada como hash. Consulta por API la plataforma de origen para contrastar el identificador y el correo del destinatario antes del envío. La infraestructura heredada, según el contexto del proyecto, ya estaba desplegada en AWS Lambda mediante Zappa y Terraform antes de mi intervención; ese despliegue no se verificó en la revisión local.",
            en: "The service is exclusively backend, built with Python, Django and Django REST Framework. In email flows it identifies the requesting platform and validates its key, stored as a hash. It queries the origin platform through an API to check the recipient's identifier and email before delivery. According to the project context, the inherited infrastructure had already been deployed to AWS Lambda through Zappa and Terraform before my involvement; that deployment was not verified in the local review.",
        },
        decisions: {
            es: "Extendí los controles de plataforma y clave en los flujos de correo. Antes del envío, el servicio consulta la API de origen para contrastar identificador y correo. Esta decisión buscaba reducir el uso indebido del envío de correos tras un antecedente de abuso. Añadí caché de configuración de plataforma en la autenticación para reutilizarla ante solicitudes del mismo origen. La verificación de correo invalida el código tras un uso correcto.",
            en: "I extended platform and key checks in email flows. Before delivery, the service queries the origin API to check the identifier and email. This decision aimed to reduce misuse of email delivery following a prior incident. I added platform configuration caching in authentication so it can be reused for requests from the same origin. Email verification invalidates the code after successful use.",
        },
        impact: {
            es: "El trabajo reorganizó el backend, el registro y el envío de correos alrededor de un flujo reconstruido. Siete pruebas HTTP locales con datos sintéticos comprobaron el registro, la aceptación e invalidación de un código vigente y los rechazos por código incorrecto o reutilizado, destinatario no coincidente, clave incorrecta y plataforma desconocida. Los rechazos no generaron nuevos correos. Estas pruebas no verifican la integración ni el despliegue de producción y no miden mejoras de rendimiento.",
            en: "The work reorganized the backend, registration and email delivery around a reconstructed flow. Seven local HTTP tests with synthetic data checked registration, acceptance and invalidation of a valid code, and rejection of an incorrect or reused code, mismatched recipient, incorrect key and unknown platform. Rejected requests did not generate additional emails. These tests do not verify production integration or deployment and do not measure performance improvements.",
        },
        learnings: {
            es: "Comprender un legado exige reconstruir el recorrido completo antes de cambiar sus partes. En un servicio compartido entre plataformas, los controles de acceso y la validación de destinatarios son responsabilidades distintas. La optimización empieza por reconocer qué configuración se puede reutilizar, y una prueba local debe distinguirse de la integración de producción.",
            en: "Understanding a legacy service requires reconstructing the complete flow before changing its parts. In a service shared across platforms, access checks and recipient validation are separate responsibilities. Optimization starts by recognizing which configuration can be reused, and a local test must be distinguished from production integration.",
        },
        galleryNotice: {
            es: "Capturas de un entorno local con datos sintéticos. Django Admin es la administración original; el cliente de prueba se creó para mostrar solicitudes reales al backend y no es una interfaz del producto.",
            en: "Screenshots from a local environment with synthetic data. Django Admin is the original administration interface; the test client was built to show real backend requests and is not a product interface.",
        },
        gallery: mfaGallery,
    },
    {
        slug: "plataforma-encuestas-gm",
        number: "03",
        title: {
            es: "GM Social — Gestión de estudios y trabajo de campo",
            en: "GM Social — Social study and fieldwork management",
        },
        contributionSummary: {
            es: "Desarrollo de la API y del backoffice web sobre una plantilla existente. La app móvil corresponde a otros compañeros.",
            en: "API and web backoffice development using an existing template. The mobile app belongs to other teammates.",
        },
        category: "fullstack",
        context: {
            es: "FULL STACK EMPRESARIAL · PROYECTO PRIVADO",
            en: "ENTERPRISE FULL STACK · PRIVATE PROJECT",
        },
        cover: gmSocialGallery[0],
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "Ant Design",
            "TanStack Query",
            "Django REST Framework",
            "PostgreSQL",
        ],
        description: {
            es: "Plataforma full stack para configurar estudios sociales, coordinar asignaciones y supervisar la información recibida de campo, con instrumentos versionados, calidad y reportes.",
            en: "A full stack platform for configuring social studies, coordinating assignments and supervising incoming field data through versioned instruments, quality workflows and reporting.",
        },
        problem: {
            es: "Coordinar un estudio social exige mantener alineados los instrumentos, las metas territoriales y el trabajo del equipo. La plataforma reúne la planificación, la recepción de actividades, la supervisión y el análisis, distinguiendo lo capturado en campo de lo que ya llegó al servidor para su revisión.",
            en: "Running a social study requires keeping instruments, territorial targets and team assignments aligned. The platform brings together planning, incoming activities, supervision and analysis, distinguishing field capture from data already received by the server for review.",
        },
        participation: {
            es: "Desarrollé de principio a fin la API y el backoffice web, integrando contratos y flujos de administración, seguimiento y supervisión. Mi aporte full stack comprende la interfaz web, la lógica backend y su integración. El frontend parte de una plantilla existente. La aplicación móvil corresponde a otros compañeros.",
            en: "I developed the API and web backoffice from start to finish, integrating contracts and workflows for administration, monitoring and supervision. My full stack contribution covers the web interface, backend logic and their integration. The frontend builds on an existing template. The mobile application is handled by other team members.",
        },
        architecture: {
            es: "El backend modular Django REST Framework concentra reglas, permisos y transiciones sobre PostgreSQL. El backoffice utiliza Next.js, React y TypeScript, con Ant Design para la interfaz y TanStack Query para las consultas. La web integra la API mediante un proxy del servidor. El backend también implementa contratos de preparación y sincronización idempotente para el cliente móvil externo.",
            en: "A modular Django REST Framework backend centralizes business rules, permissions and state transitions over PostgreSQL. The backoffice uses Next.js, React and TypeScript, with Ant Design for the interface and TanStack Query for queries. The web integrates the API through a server proxy. The backend also implements preparation and idempotent synchronization contracts for an external mobile client.",
        },
        decisions: {
            es: "Las versiones publicadas de los instrumentos conservan el esquema al que pertenecen las respuestas históricas. Progreso, resultado de campo y revisión son estados distintos; los tiempos de captura y recepción también conservan significados separados. El backend aplica autorización por rol y alcance, incluidos los datos sensibles y las exportaciones. Reportes y bases exportadas comparten criterios de filtrado para mantener una lectura coherente.",
            en: "Published instrument versions preserve the schema associated with historical responses. Progress, field outcome and review are separate states; capture and receipt timestamps also retain distinct meanings. The backend enforces authorization by role and scope, including sensitive data and exports. Reports and exported datasets share filtering criteria to keep their interpretation consistent.",
        },
        impact: {
            es: "La demostración local permite recorrer planificación, consulta de actividades, supervisión y análisis con datos sintéticos persistidos. Se comprobaron el filtro territorial del dashboard, permisos por rol y exportaciones CSV/XLSX. La aceptación integral con Flutter, los instrumentos oficiales y la infraestructura productiva siguen pendientes. La vista de Google Maps no pudo validarse en el entorno local.",
            en: "The local demonstration supports a walkthrough of planning, activity lookup, supervision and analysis using persisted synthetic records. The dashboard's territorial filter, role-based permissions and CSV/XLSX exports were checked. End-to-end acceptance with Flutter, official instruments and production infrastructure remain pending. The Google Maps view could not be validated in the local environment.",
        },
        learnings: {
            es: "Un contrato compartido permite que web y móvil consuman las mismas reglas sin duplicarlas en cada cliente. Versionar los instrumentos y separar captura, recepción y revisión facilita interpretar la procedencia de la información. También aprendí a distinguir lo comprobado en una demo de lo que aún requiere aceptación e integración en el entorno final.",
            en: "A shared contract lets web and mobile consume the same rules without duplicating them in each client. Versioning instruments and separating capture, receipt and review makes the origin of information easier to interpret. I also learned to distinguish what a demo verifies from what still requires acceptance and integration in the final environment.",
        },
        features: [
            {
                title: {
                    es: "Estudios, territorios y cuotas",
                    en: "Studies, territories and quotas",
                },
                description: {
                    es: "Configuración y consulta de estudios, zonas operativas y cuotas territoriales, con metas asociadas al alcance del estudio.",
                    en: "Study, operational zone and territorial quota configuration and lookup, with targets linked to the study's scope.",
                },
            },
            {
                title: { es: "Instrumentos versionados", en: "Versioned instruments" },
                description: {
                    es: "Versiones publicadas y vista previa de solo lectura con nueve tipos de pregunta: texto corto y largo, número, booleano, fecha, fecha/hora, selección simple y múltiple, y escala.",
                    en: "Published versions and a read-only preview with nine question types: short and long text, number, boolean, date, date/time, single and multiple choice, and scale.",
                },
            },
            {
                title: { es: "Asignaciones de campo", en: "Fieldwork assignments" },
                description: {
                    es: "Responsables y supervisores vinculados a una versión publicada del instrumento, un periodo y metas individuales y territoriales.",
                    en: "Surveyors and supervisors linked to a published instrument version, a period, and individual and territorial targets.",
                },
            },
            {
                title: { es: "Actividades y trazabilidad", en: "Activities and traceability" },
                description: {
                    es: "Bandeja y detalle de actividades recibidas con respuestas tipadas, versión de origen y tiempos diferenciados de captura en dispositivo y recepción en servidor.",
                    en: "Incoming activity inbox and details with typed responses, originating version, and distinct device capture and server receipt timestamps.",
                },
            },
            {
                title: { es: "Supervisión y calidad", en: "Supervision and quality" },
                description: {
                    es: "Revisión de actividades y consulta de hallazgos con evidencia y notas. El estado de revisión se mantiene separado del resultado obtenido en campo.",
                    en: "Activity review and quality finding lookup with evidence and notes. Review status remains separate from the outcome recorded in the field.",
                },
            },
            {
                title: { es: "Seguimiento y exportaciones", en: "Monitoring and exports" },
                description: {
                    es: "Dashboard y gráficos diarios y horarios con filtro territorial que actualiza las métricas. Exportaciones CSV y XLSX verificadas con solicitudes reales en la demo.",
                    en: "Dashboard and daily and hourly charts with a territorial filter that updates the metrics. CSV and XLSX exports verified through real requests in the demo.",
                },
            },
            {
                title: {
                    es: "Autorización por rol y alcance",
                    en: "Authorization by role and scope",
                },
                description: {
                    es: "Permisos aplicados en backend para operaciones, detalle sensible y exportaciones. Los perfiles de consulta acceden a reportes agregados según su autorización.",
                    en: "Backend-enforced permissions for operations, sensitive details and exports. Read-only roles access aggregated reports according to their authorization.",
                },
            },
            {
                title: { es: "Contrato de integración móvil", en: "Mobile integration contract" },
                description: {
                    es: "API de preparación y sincronización idempotente inspeccionada en código y documentación. La aplicación Flutter a cargo de otros compañeros no se ejecutó durante la revisión local.",
                    en: "Preparation and idempotent synchronization API inspected in code and documentation. The Flutter application handled by other team members was not run during the local review.",
                },
            },
        ],
        galleryNotice: {
            es: "Capturas de un entorno local con datos de demostración. Las cifras, personas, respuestas y ubicaciones no representan resultados reales.",
            en: "Screenshots from a local environment with demonstration data. Figures, people, responses and locations do not represent real study results.",
        },
        gallery: gmSocialGallery,
    },
    {
        slug: "iperc-antapaccay",
        number: "04",
        cover: ipercGallery[0],
        title: {
            es: "IPERC Antapaccay — Gestión de riesgos y permisos de trabajo",
            en: "IPERC Antapaccay — Risk assessment and work permit management",
        },
        contributionSummary: {
            es: "Desarrollo de la API y del panel web, incluidas las reglas de negocio y su integración. La aplicación móvil corresponde a otros integrantes.",
            en: "API and web panel development, including business rules and their integration. The mobile application belongs to other team members.",
        },
        category: "fullstack",
        context: {
            es: "FULL STACK EMPRESARIAL · PROYECTO PRIVADO",
            en: "ENTERPRISE FULL STACK · PRIVATE PROJECT",
        },
        tags: [
            "Next.js",
            "React",
            "TypeScript",
            "Ant Design",
            "TanStack Query",
            "Django REST Framework",
            "PostgreSQL",
        ],
        description: {
            es: "Plataforma full stack para gestionar IPERC, permisos PETAR y tableros de control de tareas, con matrices de riesgo, seguimiento de firmas y exportación documental.",
            en: "A full stack platform for managing IPERC risk assessments, PETAR work permits and task control boards, with risk matrices, signature tracking and document exports.",
        },
        problem: {
            es: "Coordinar la evaluación de riesgos y los permisos de trabajo exige relacionar tareas, peligros, controles, participantes y firmas. La plataforma organiza esa información por contexto operativo y empresa, y permite consultar el estado de los documentos y preparar reportes desde el panel web.",
            en: "Coordinating risk assessments and work permits requires linking tasks, hazards, controls, participants and signatures. The platform organizes this information by operational context and company, and supports document status lookup and report preparation through the web panel.",
        },
        participation: {
            es: "Desarrollé la API y el panel web, incluyendo los modelos, las reglas de negocio, los permisos, las interfaces de administración y su integración. Mi trabajo abarca IPERC, PETAR y control de tareas. La aplicación móvil fue desarrollada por otros integrantes; no forma parte de mi autoría.",
            en: "I developed the API and web panel, including models, business rules, permissions, administration interfaces and their integration. My work covers IPERC, PETAR and task control. Other team members developed the mobile application; I do not claim authorship of it.",
        },
        architecture: {
            es: "API modular con Python, Django REST Framework y PostgreSQL. El backend separa las validaciones y transiciones en servicios, y la autorización en políticas y permisos. El panel utiliza Next.js, React y TypeScript, con Ant Design y TanStack Query, e integra la API mediante rutas del servidor. La creación y el registro de firmas de IPERC/PETAR se exponen en la API; el panel se centra en consulta, administración, cierre, cancelación y exportación. El módulo de control de tareas incorpora edición de tableros, tareas y personal en la web.",
            en: "A modular API built with Python, Django REST Framework and PostgreSQL. The backend separates validation and state transitions into services, and authorization into policies and permissions. The panel uses Next.js, React and TypeScript, with Ant Design and TanStack Query, and integrates the API through server routes. IPERC/PETAR creation and signature recording are exposed by the API; the panel focuses on lookup, administration, closing, cancellation and exports. The task control module supports web editing of boards, tasks and personnel.",
        },
        decisions: {
            es: "El backend aplica permisos por rol, empresa y participación. La creación de un IPERC con sus PETAR vinculados usa una transacción y contempla reintentos mediante identificadores locales. Los documentos pasan a activos al completar las firmas requeridas. El control de tareas calcula el riesgo en el servidor con una matriz 5×5, para que su valor no dependa del cálculo enviado por el cliente.",
            en: "The backend enforces permissions by role, company and participation. Creating an IPERC with its linked PETAR permits uses a transaction and handles retries through local identifiers. Documents become active when the required signatures are complete. Task control calculates risk on the server using a 5×5 matrix so its value does not depend on a calculation submitted by the client.",
        },
        impact: {
            es: "La implementación reúne evaluación de riesgos, permisos y control de tareas con trazabilidad de estados y exportaciones. La revisión contrastó rutas, modelos, servicios e interfaces. Las capturas muestran la interfaz real de control de tareas con datos sintéticos y respuestas de API simuladas; no verifican la integración con el backend. No se comprobaron producción, funcionamiento móvil sin conexión ni resultados operativos medidos.",
            en: "The implementation brings together risk assessment, permits and task control with state traceability and exports. The review cross-checked routes, models, services and interfaces. Screenshots show the real task control interface with synthetic data and simulated API responses; they do not verify backend integration. Production, mobile offline operation and measured operational outcomes were not checked.",
        },
        learnings: {
            es: "Separar las reglas del backend de las interfaces permite mantener criterios compartidos entre clientes. En los flujos de riesgo y firmas, los estados, permisos y registros de auditoría deben conservar un significado preciso. También es necesario distinguir una capacidad implementada de una integración comprobada y una demostración visual de evidencia operativa.",
            en: "Separating backend rules from interfaces allows clients to share consistent criteria. In risk and signature workflows, states, permissions and audit records must retain precise meanings. It is also necessary to distinguish an implemented capability from a verified integration, and a visual demonstration from operational evidence.",
        },
        features: [
            {
                title: { es: "IPERC y matriz de riesgos", en: "IPERC and risk matrix" },
                description: {
                    es: "Consulta de documentos por contexto operativo, con actividades, peligros, controles y niveles de riesgo inicial y residual. El detalle reúne checklist, participantes y PETAR vinculados.",
                    en: "Document lookup by operational context, with activities, hazards, controls and initial and residual risk levels. Details bring together the checklist, participants and linked PETAR permits.",
                },
            },
            {
                title: { es: "Permisos PETAR vinculados", en: "Linked PETAR work permits" },
                description: {
                    es: "La API permite crear permisos vinculados a un IPERC, con preguntas y participantes según su catálogo. La web consulta el detalle desde el IPERC y ofrece cierre, cancelación y exportación para los formatos admitidos.",
                    en: "The API supports creating permits linked to an IPERC, with questions and participants defined by their catalog. The web opens permit details from the IPERC and provides closing, cancellation and export for supported formats.",
                },
            },
            {
                title: { es: "Firmas y estados", en: "Signatures and states" },
                description: {
                    es: "Registro de firmas de participantes en la API, con fechas de dispositivo y servidor, y activación al completar las firmas requeridas. El panel muestra su estado; no crea ni firma documentos IPERC/PETAR.",
                    en: "Participant signatures are recorded through the API with device and server timestamps, and documents activate when required signatures are complete. The panel displays their status; it does not create or sign IPERC/PETAR documents.",
                },
            },
            {
                title: { es: "Control de tareas y riesgo 5×5", en: "Task control and 5×5 risk" },
                description: {
                    es: "Tableros por empresa y fecha, con tareas, responsables y personal. La probabilidad y la consecuencia determinan un puntaje de riesgo calculado en el servidor mediante una matriz fija 5×5.",
                    en: "Boards by company and date, with tasks, responsible personnel and team members. Probability and consequence determine a risk score calculated on the server using a fixed 5×5 matrix.",
                },
            },
            {
                title: {
                    es: "Reportes y exportación documental",
                    en: "Reports and document exports",
                },
                description: {
                    es: "Exportaciones Excel y PDF para IPERC y tableros, con reportes diarios o por periodo en control de tareas. Los exportadores PETAR implementados cubren trabajo en altura e izaje.",
                    en: "Excel and PDF exports for IPERC and task boards, with daily or period-based task control reports. Implemented PETAR exporters cover work at height and lifting operations.",
                },
            },
            {
                title: {
                    es: "Administración y acceso por rol",
                    en: "Administration and role-based access",
                },
                description: {
                    es: "Gestión de catálogos, checklists y plantillas de riesgo. El backend delimita el acceso de administradores, administradores contratistas, supervisores y trabajadores según empresa y participación.",
                    en: "Catalog, checklist and risk template management. The backend scopes access for administrators, contractor administrators, supervisors and workers according to company and participation.",
                },
            },
        ],
        galleryNotice: {
            es: "Interfaz real de control de tareas en un entorno local aislado, con datos sintéticos y respuestas de API simuladas. Las capturas no verifican integración con el backend ni uso en producción.",
            en: "Real task control interface in an isolated local environment, with synthetic data and simulated API responses. Screenshots do not verify backend integration or production use.",
        },
        gallery: ipercGallery,
    },
];

export const education: EducationEntry[] = [
    {
        id: "utp",
        institution: "Universidad Tecnológica del Perú (UTP)",
        program: { es: "Ingeniería de Software", en: "Software Engineering" },
        location: { es: "Lima, Perú", en: "Lima, Peru" },
        period: { es: "2026 – Actualidad", en: "2026 – Present" },
        status: "in-progress",
    },
    {
        id: "idat",
        institution: "IDAT – Instituto de Educación Superior",
        program: {
            es: "Desarrollo de Sistemas de Información",
            en: "Information Systems Development",
        },
        location: { es: "Lima, Perú", en: "Lima, Peru" },
        period: { es: "2023", en: "2023" },
        status: "graduate",
    },
];

export const languages: LanguageSkill[] = [
    {
        id: "spanish",
        name: { es: "Español", en: "Spanish" },
        level: { es: "Nativo", en: "Native" },
    },
    {
        id: "english",
        name: { es: "Inglés", en: "English" },
        level: { es: "Intermedio", en: "Intermediate" },
        description: {
            es: "Lectura técnica y comunicación oral/escrita",
            en: "Technical reading and spoken/written communication",
        },
    },
    {
        id: "italian",
        name: { es: "Italiano", en: "Italian" },
        level: { es: "Básico", en: "Basic" },
    },
];

// Profile technologies confirmed by the owner; project tags describe each project's own stack.
export const skillGroups: SkillGroup[] = [
    {
        id: "frontend",
        label: { es: "Frontend", en: "Frontend" },
        items: ["React", "JavaScript", "TypeScript", "Next.js"],
    },
    {
        id: "backend",
        label: { es: "Backend", en: "Backend" },
        items: ["Python", "Django REST Framework", "Node.js"],
    },
    {
        id: "database",
        label: { es: "Base de datos", en: "Database" },
        items: ["PostgreSQL", "SQL Server", "MySQL"],
    },
    {
        id: "cloud",
        label: { es: "Despliegue · AWS básico", en: "Deployment · AWS basics" },
        items: ["EC2", "S3", "IAM", "Route 53", "VPC"],
    },
    {
        id: "ai",
        label: { es: "Inteligencia artificial", en: "Artificial intelligence" },
        items: [],
    },
    {
        id: "tools",
        label: { es: "Herramientas y prácticas", en: "Tools & practices" },
        items: ["Git", "Docker", "Testing"],
    },
];

export const archiveProjects = projects
    .filter((project) => project.showInArchive !== false)
    .sort((a, b) => Number(b.category === "fullstack") - Number(a.category === "fullstack"));
