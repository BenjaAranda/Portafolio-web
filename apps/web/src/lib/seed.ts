import type { Portfolio } from './model';
// Verified public repositories and user-supplied internship evidence. See docs/CONTENIDO-FUENTES.md.
export const seed: Portfolio = {
  settings: {
    name: 'Benjamín Aranda',
    email: 'benjamin.aranda.dev@gmail.com',
    linkedin: 'https://www.linkedin.com/in/benjaminarandadev/',
    github: 'https://github.com/BenjaAranda',
    cvEs: '/documents/cv-benjamin-aranda-2026-es.pdf',
    cvEn: '/documents/cv-benjamin-aranda-2026-en.pdf',
  },
  profile: {
    role: {
      es: 'Analista Programador',
      en: 'Programmer analyst',
    },
    headline: {
      es: 'Desarrollo Full Stack, automatización y análisis de datos.',
      en: 'Full-stack development, automation and data analysis.',
    },
    introduction: {
      es: 'Analista Programador titulado de Duoc UC, con experiencia práctica en desarrollo web Full Stack, automatización de procesos y pruebas de software. Trabajo con Java, Spring Boot, React, TypeScript, SQL y APIs REST.',
      en: 'Duoc UC graduate in software development with practical experience in full-stack web development, process automation and software testing. I work with Java, Spring Boot, React, TypeScript, SQL and REST APIs.',
    },
    bio: {
      es: 'Me interesa desarrollar soluciones claras y mantenibles, desde interfaces web y servicios backend hasta flujos automatizados. He trabajado en proyectos académicos y personales, además de experiencia práctica modelando procesos, validando datos y documentando resultados. Actualmente profundizo mis conocimientos en SQL, Excel, Power BI y análisis de datos.',
      en: 'I am interested in building clear, maintainable solutions, from web interfaces and backend services to automated workflows. My background includes academic and personal projects as well as practical experience modelling processes, validating data and documenting results. I am currently developing my skills in SQL, Excel, Power BI and data analysis.',
    },
    location: { es: 'Valparaíso, Chile', en: 'Valparaíso, Chile' },
    photo: {
      url: '/profile/benjamin-aranda.webp',
      alt: {
        es: 'Retrato de Benjamín Aranda con traje oscuro sobre fondo gris claro.',
        en: 'Portrait of Benjamín Aranda in a dark suit against a light grey background.',
      },
    },
  },
  projects: [
    {
      _id: 'becasfind',
      slug: 'becasfind',
      featured: true,
      title: { es: 'BecasFind', en: 'BecasFind' },
      category: { es: 'Proyecto de título', en: 'Capstone project' },
      year: '2026',
      summary: {
        es: 'Plataforma para centralizar becas chilenas y encontrar beneficios mediante búsqueda, filtros por perfil y fichas detalladas.',
        en: 'A platform that centralizes Chilean scholarships and finds relevant funding through search, profile filters and detailed listings.',
      },
      problem: {
        es: 'La información de becas estatales, municipales e institucionales está repartida entre múltiples portales. Comparar requisitos como NEM, PAES, tramo del Registro Social de Hogares y ubicación obliga al estudiante a revisar fuentes por separado, con riesgo de perder oportunidades o postular a beneficios incompatibles.',
        en: 'Information about national, municipal and institutional scholarships is spread across multiple portals. Comparing requirements such as grades, PAES scores, household income band and location forces students to check sources separately, increasing the risk of missing opportunities or applying for incompatible funding.',
      },
      role: {
        es: 'Desarrollé funcionalidades de frontend y backend, y trabajé en la preparación, recopilación e importación de datos de becas. Proyecto de título realizado en equipo entre marzo y julio de 2026.',
        en: 'I developed frontend and backend features and worked on scholarship data preparation, collection and import. A team capstone project developed between March and July 2026.',
      },
      solution: {
        es: 'Frontend React, TypeScript, Vite y Tailwind CSS conectado a una API Spring Boot con Spring Security, JPA y PostgreSQL. El catálogo contempla búsqueda libre, combinación y limpieza de filtros, paginación, estados de carga, resultados vacíos, manejo de errores y una ficha con requisitos y enlace oficial. Incluye administración, importación CSV y pruebas E2E con Playwright; la recopilación usa Python y Scrapy en un repositorio complementario.',
        en: 'React, TypeScript, Vite and Tailwind CSS frontend connected to a Spring Boot API with Spring Security, JPA and PostgreSQL. The catalogue covers free-text search, combinable and removable filters, pagination, loading, empty and error states, plus a detailed listing with requirements and the official application link. It includes administration, CSV imports and Playwright E2E tests; collection uses Python and Scrapy in a companion repository.',
      },
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Spring Boot',
        'PostgreSQL',
        'Playwright',
        'Python',
        'Scrapy',
      ],
      repository: 'https://github.com/BenjaAranda/BecasFind',
      image: {
        url: '/projects/becasfind/inicio.webp',
        alt: {
          es: 'Inicio de BecasFind, capturado desde el frontend del repositorio en un entorno local.',
          en: 'BecasFind home page, captured from the repository frontend in a local environment.',
        },
      },
      gallery: [
        {
          url: '/projects/becasfind/catalogo.webp',
          alt: {
            es: 'Buscador de BecasFind ejecutado localmente, con filtros por RSH, NEM, región, tipo, institución y categoría.',
            en: 'Locally running BecasFind catalogue with filters for household income band, grades, region, scholarship type, institution and category.',
          },
        },
        {
          url: '/projects/becasfind/detalle.webp',
          alt: {
            es: 'Ficha local de una beca con institución, cobertura, fechas, requisitos y acceso a la convocatoria oficial.',
            en: 'Local scholarship detail page showing institution, coverage, dates, requirements and a link to the official call.',
          },
        },
        {
          url: '/projects/becasfind/admin-beca.webp',
          alt: {
            es: 'Formulario administrativo local para crear una beca y registrar sus fechas, requisitos y descripciones.',
            en: 'Local administration form for creating a scholarship and recording its dates, requirements and descriptions.',
          },
        },
      ],
      results: {
        es: 'El informe final documenta 67 casos de prueba y una matriz de trazabilidad. Las imágenes seleccionadas muestran la portada, el catálogo, el detalle y la administración en un entorno local; no se publican credenciales, conexiones de base de datos ni datos de usuarios.',
        en: 'The final report documents 67 test cases and a traceability matrix. The selected images show the landing page, catalogue, detail view and administration in a local environment; credentials, database connections and user data are not published.',
      },
      lessons: {
        es: 'Unir búsqueda, perfiles y preparación de datos. El repositorio contiene pruebas Playwright de portada, inicio de sesión, búsqueda y detalle de beca; no se presentan aquí como pruebas aprobadas en esta revisión. Proyecto en equipo; el repositorio atribuye infraestructura y despliegue a José Naour.',
        en: 'Connecting search, profiles and data preparation. The repository includes Playwright tests for the landing page, login, search and scholarship detail; this review does not claim they passed. A team project; the repository credits José Naour with infrastructure and deployment.',
      },
    },
    {
      _id: 'sivis',
      slug: 'sivis',
      featured: true,
      year: '2026',
      title: { es: 'SIVIS', en: 'SIVIS' },
      category: { es: 'Práctica profesional', en: 'Professional internship' },
      summary: {
        es: 'MVP no-code para digitalizar el control de visitas residenciales: pre-registro, pases QR, validación en portería, estados y notificaciones.',
        en: 'A no-code MVP for digitising residential visitor access: pre-registration, QR passes, reception validation, status tracking and notifications.',
      },
      problem: {
        es: 'El proceso tradicional dependía de libros físicos o planillas aisladas, llamadas por citófono y validaciones visuales. Esto generaba demoras, poca trazabilidad para auditorías, riesgo de suplantación y una comunicación fragmentada entre residentes y portería.',
        en: 'The traditional process relied on paper logbooks or isolated spreadsheets, intercom calls and visual checks. This caused delays, poor audit traceability, impersonation risks and fragmented communication between residents and reception staff.',
      },
      role: {
        es: 'Durante mi práctica profesional en MasterBase analicé el problema, diseñé y configuré el MVP. Construí Access Points para Administración, Residente y Recepción; modelé bases relacionales en SmartData; preparé SmartViews, formularios y procesos automáticos; y documenté la arquitectura y el flujo operativo.',
        en: 'During my professional internship at MasterBase, I analysed the problem and designed and configured the MVP. I built Access Points for Administration, Residents and Reception, modelled relational data in SmartData, prepared SmartViews, forms and automated processes, and documented the architecture and operating flow.',
      },
      solution: {
        es: 'La solución separa las tareas por rol mediante portales para residentes, recepción y administración. También contempla visitas frecuentes, listas negras, salidas, historial de accesos y recepción de paquetes.\n\nEn el flujo principal, el residente completa el pre-registro; un proceso guarda la visita en la base maestra, confirma el agendamiento y envía por correo un pase QR. En portería se verifica el pase, se registra el ingreso, se actualiza el estado y se notifica al residente. La arquitectura se configuró dentro del ecosistema SaaS de MasterBase, sin servidores dedicados para este MVP.',
        en: 'The solution separates tasks by role through portals for residents, reception staff and administrators. It also covers recurring visitors, blocklists, departures, access history and parcel reception.\n\nIn the main flow, the resident completes pre-registration; a process stores the visit in the master database, confirms the booking and emails a QR pass. Reception staff verify the pass, record arrival, update its status and notify the resident. The architecture was configured within the MasterBase SaaS ecosystem, without dedicated servers for this MVP.',
      },
      results: {
        es: 'El informe de práctica documenta una primera versión funcional estimada en 4 a 5 semanas de configuración y pruebas QA, con 12 figuras que recorren los portales, el pre-registro, las automatizaciones y las confirmaciones. La evidencia pública se limita a interfaces vacías o anonimizadas: se excluyen correos, códigos QR, identificadores internos y datos de visitantes.',
        en: 'The internship report documents a first functional version estimated at four to five weeks of configuration and QA, with 12 figures covering the portals, pre-registration, automations and confirmations. Public evidence is limited to empty or anonymised interfaces: emails, QR codes, internal identifiers and visitor data are excluded.',
      },
      lessons: {
        es: 'Aprendí a traducir una operación real a estados, permisos, datos relacionales y notificaciones coordinadas. El proyecto reforzó mi capacidad para combinar análisis funcional, diseño de procesos, seguridad de la información y automatización no-code/low-code.',
        en: 'I learned to translate a real operation into coordinated states, permissions, relational data and notifications. The project strengthened my ability to combine functional analysis, process design, information security and no-code/low-code automation.',
      },
      technologies: ['MasterBase', 'SmartView', 'SmartData', 'No-Code/Low-Code', 'HTML', 'QR'],
      image: {
        url: '/projects/sivis/residente.webp',
        alt: {
          es: 'Portal del residente de SIVIS: agenda de visitas, listado y visitas frecuentes.',
          en: 'SIVIS resident portal: scheduling, visitor list and recurring visitors.',
        },
      },
      gallery: [
        {
          url: '/projects/sivis/recepcion.webp',
          alt: {
            es: 'Portal de recepción: ingresos, salidas y gestión de paquetes.',
            en: 'Reception portal: arrivals, departures and parcel management.',
          },
        },
        {
          url: '/projects/sivis/administracion.webp',
          alt: {
            es: 'Portal de administración: historial y gestión de bloqueos.',
            en: 'Administration portal: history and access blocking.',
          },
        },
        {
          url: '/projects/sivis/pre-registro.webp',
          alt: {
            es: 'Formulario vacío de pre-registro SIVIS para datos del invitado, fecha de llegada y datos del residente.',
            en: 'Empty SIVIS pre-registration form for visitor details, arrival date and resident details.',
          },
        },
        {
          url: '/projects/sivis/visita-agendada.webp',
          alt: {
            es: 'Confirmación de SIVIS tras agendar una visita y generar el pase de acceso; la barra de cuenta fue retirada por privacidad.',
            en: 'SIVIS confirmation after scheduling a visitor and generating the access pass; the account toolbar was removed for privacy.',
          },
        },
        {
          url: '/projects/sivis/ingreso-completado.webp',
          alt: {
            es: 'Confirmación de ingreso completado con los registros de acceso y las notificaciones activadas.',
            en: 'Completed arrival confirmation with access records and notifications activated.',
          },
        },
        {
          url: '/projects/sivis/diagrama.webp',
          alt: {
            es: 'Diagrama de procesos SIVIS v3.0: responsabilidades y automatizaciones por tipo de usuario.',
            en: 'SIVIS v3.0 process diagram: responsibilities and automation by user role.',
          },
        },
      ],
    },
    {
      _id: 'levelup-react',
      slug: 'levelup-react',
      featured: true,
      title: { es: 'LevelUP React', en: 'LevelUP React' },
      category: { es: 'Proyecto académico', en: 'Academic project' },
      summary: {
        es: 'E-commerce gamer full stack con catálogo, carrito, autenticación, rutas protegidas y panel de administración.',
        en: 'Full-stack gaming e-commerce with a catalogue, cart, authentication, protected routes and an administration panel.',
      },
      problem: {
        es: 'Migrar una tienda construida en HTML a una aplicación React con componentes reutilizables y navegación entre páginas.',
        en: 'Migrating an HTML store to a React application with reusable components and page navigation.',
      },
      role: {
        es: 'Proyecto académico de desarrollo Full Stack alojado en mi GitHub. El repositorio reúne la migración a React y Vite, las vistas de la tienda y pruebas automatizadas.',
        en: 'Academic full-stack development project hosted on my GitHub. The repository contains the React and Vite migration, store views and automated tests.',
      },
      solution: {
        es: 'Componentes React con React Router y React-Bootstrap, contextos para autenticación y carrito, y cliente Axios. El backend complementario usa Java 21, Spring Boot 3.4, controladores REST bajo /api/v1, Spring Data JPA/Hibernate, PostgreSQL y autenticación stateless con JWT. La interfaz incorpora búsqueda, filtros, control de stock, checkout y CRUD de productos, categorías, usuarios y órdenes.',
        en: 'React components with React Router and React-Bootstrap, authentication and cart contexts, and an Axios client. The companion backend uses Java 21, Spring Boot 3.4, REST controllers under /api/v1, Spring Data JPA/Hibernate, PostgreSQL and stateless JWT authentication. The interface includes search, filters, stock control, checkout and CRUD flows for products, categories, users and orders.',
      },
      results: {
        es: 'El código incluye pruebas de autenticación, rutas protegidas, carrito, checkout y componentes. Las capturas muestran el frontend, el panel administrativo y la documentación OpenAPI en entornos locales; no implican una tienda publicada ni validan pagos reales.',
        en: 'The code includes tests for authentication, protected routes, cart, checkout and components. The screenshots show the frontend, administration panel and OpenAPI documentation in local environments; they do not imply a live store or validate real payments.',
      },
      technologies: ['React', 'JavaScript', 'Vite', 'Bootstrap', 'Axios', 'Vitest', 'Spring Boot'],
      repository: 'https://github.com/BenjaAranda/LevelUP-react',
      image: {
        url: '/projects/levelup-react/inicio.webp',
        alt: {
          es: 'Inicio de LevelUP React con su portada gamer y categorías, capturado en un entorno local sin backend.',
          en: 'LevelUP React home page with its gaming banner and categories, captured locally without the backend.',
        },
      },
      gallery: [
        {
          url: '/projects/levelup-react/catalogo.webp',
          alt: {
            es: 'Catálogo local de LevelUP React con búsqueda, filtros de categoría y precio, stock y acciones de carrito.',
            en: 'Local LevelUP React catalogue with search, category and price filters, stock and cart actions.',
          },
        },
        {
          url: '/projects/levelup-react/administracion.webp',
          alt: {
            es: 'Panel de administración con gestión de productos, categorías, usuarios, órdenes y stock crítico.',
            en: 'Administration panel covering products, categories, users, orders and low-stock management.',
          },
        },
        {
          url: '/projects/levelup-react/api-openapi.webp',
          alt: {
            es: 'Documentación OpenAPI local del backend Spring Boot con endpoints versionados de ventas, productos y autenticación.',
            en: 'Local OpenAPI documentation for the Spring Boot backend, showing versioned sales, product and authentication endpoints.',
          },
        },
      ],
    },
    {
      _id: 'levelup-mobile',
      slug: 'levelup-mobile',
      featured: false,
      year: '2025',
      title: { es: 'LevelUP Móvil', en: 'LevelUP Mobile' },
      category: { es: 'Aplicación Android · Equipo', en: 'Android app · Team project' },
      summary: {
        es: 'Versión Android de LevelUP Gamer con arquitectura MVVM, catálogo, carrito, cuenta, Room e integraciones nativas.',
        en: 'Android version of LevelUP Gamer with MVVM architecture, a catalogue, cart, account, Room and native integrations.',
      },
      problem: {
        es: 'Llevar la tienda LevelUP a una experiencia móvil con pantallas y almacenamiento propios de Android.',
        en: 'Bringing the LevelUP store to a mobile experience with Android-native screens and storage.',
      },
      role: {
        es: 'Proyecto académico en equipo con Joaquín Robles y Martín Tobar, según el README. El repositorio no desglosa la autoría individual de cada pantalla.',
        en: 'Academic team project with Joaquín Robles and Martín Tobar, according to the README. The repository does not break down individual screen ownership.',
      },
      solution: {
        es: 'App Kotlin con Jetpack Compose y Material 3 organizada con MVVM. Navigation Compose conecta catálogo, filtros por categoría y precio, carrito con descuento Duoc, registro, cuenta y checkout. Room estructura entidades, DAO y base local; Retrofit/OkHttp consulta una API Flask separada. También integra soporte por WhatsApp y calendario para eventos del blog.',
        en: 'Kotlin app using Jetpack Compose and Material 3, organized with MVVM. Navigation Compose connects the catalogue, category and price filters, a cart with a Duoc discount, registration, account and checkout. Room structures entities, DAOs and the local database; Retrofit/OkHttp calls a separate Flask API. It also integrates WhatsApp support and calendar events from the blog.',
      },
      results: {
        es: 'Las capturas aportadas muestran la portada, el filtrado de productos y el carrito en Android. En mi verificación independiente compilé e instalé el APK, pero la API local configurada en localhost:5000 no estuvo disponible; por eso no afirmo una compra o autenticación validada de extremo a extremo.',
        en: 'The supplied screenshots show the Android home screen, product filtering and cart. In my independent review I built and installed the APK, but the local API configured at localhost:5000 was unavailable, so I do not claim end-to-end purchase or authentication validation.',
      },
      technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Retrofit', 'Flask'],
      repository: 'https://github.com/BenjaAranda/AplicacionesMoviles',
      image: {
        url: '/projects/levelup-mobile/inicio.webp',
        alt: {
          es: 'Portada de LevelUP Móvil ejecutada en un emulador Android; se ven el banner, la navegación y la sección de productos sin datos de la API local.',
          en: 'LevelUP Mobile home screen running in an Android emulator, showing the banner, navigation and product section without data from the local API.',
        },
      },
      gallery: [
        {
          url: '/projects/levelup-mobile/filtros.webp',
          alt: {
            es: 'Pantalla Android de productos con buscador, filtros de orden, categoría y precio, y navegación inferior.',
            en: 'Android product screen with search, order, category and price filters, plus bottom navigation.',
          },
        },
        {
          url: '/projects/levelup-mobile/carrito.webp',
          alt: {
            es: 'Carrito de LevelUP Móvil con cantidades, precio unitario, subtotal y eliminación de productos.',
            en: 'LevelUP Mobile cart with quantities, unit price, subtotal and product removal.',
          },
        },
      ],
    },
    {
      _id: 'casos-prueba',
      slug: 'casos-prueba',
      featured: true,
      year: '2025',
      title: { es: 'CasosPrueba', en: 'CasosPrueba' },
      category: { es: 'Automatización QA · Equipo', en: 'QA automation · Team project' },
      summary: {
        es: 'Suite de escenarios BDD para probar autenticación, búsqueda, formularios y transferencias en Altoro Mutual.',
        en: 'BDD scenario suite covering authentication, search, forms and transfers in Altoro Mutual.',
      },
      problem: {
        es: 'Comprobar flujos funcionales de un sitio bancario de demostración con casos repetibles y datos de prueba.',
        en: 'Checking functional flows of a demo banking site with repeatable cases and test data.',
      },
      role: {
        es: 'Proyecto académico junto a Joaquín Robles. La presentación indica ambos integrantes y GitHub registra contribuciones de mi cuenta al repositorio de Joaquín; no atribuyo la suite completa a una sola persona.',
        en: 'Academic project with Joaquín Robles. The presentation names both members and GitHub records contributions from my account to Joaquín’s repository; I do not claim sole authorship of the suite.',
      },
      solution: {
        es: 'Escenarios Gherkin ejecutados con Java 17, Cucumber, Selenium WebDriver y Maven. Apache POI lee usuarios, cuentas y montos desde Excel para pruebas data-driven; hooks adjuntan capturas en pasos críticos y fallos, y Masterthought genera el reporte HTML. La suite incorporó esperas explícitas y manejo defensivo de alertas para reducir fallos intermitentes.',
        en: 'Gherkin scenarios run with Java 17, Cucumber, Selenium WebDriver and Maven. Apache POI reads users, accounts and amounts from Excel for data-driven tests; hooks attach screenshots at critical steps and on failure, while Masterthought generates the HTML report. The suite added explicit waits and defensive alert handling to reduce intermittent failures.',
      },
      results: {
        es: 'Ejecuté la suite en un navegador sin ventanas visibles: 18 escenarios y 152 pasos aprobados en el sitio de demostración. La captura muestra el reporte generado en esta revisión. Para la prueba local fue necesario aceptar el certificado HTTPS no confiable de la demo; el cambio quedó solo en la copia de investigación.',
        en: 'I ran the suite in a headless browser: 18 scenarios and 152 steps passed on the demo site. The screenshot shows the report generated during this review. The local run required accepting the demo site’s untrusted HTTPS certificate; that change remained only in the research copy.',
      },
      technologies: ['Java', 'Selenium', 'Cucumber', 'Maven', 'JUnit', 'Apache POI'],
      repository: 'https://github.com/Joaquin-Dev369/CasosPrueba',
      image: {
        url: '/projects/casos-prueba/reporte.webp',
        alt: {
          es: 'Reporte HTML generado tras ejecutar CasosPrueba localmente: 18 escenarios y 152 pasos aprobados.',
          en: 'HTML report generated after running CasosPrueba locally: 18 scenarios and 152 steps passed.',
        },
      },
      gallery: [
        {
          url: '/projects/casos-prueba/altoro-demo.webp',
          alt: {
            es: 'Sitio bancario Altoro Mutual, identificado explícitamente como demostración, usado como objetivo de la suite automatizada.',
            en: 'Altoro Mutual banking site, explicitly labelled as a demo, used as the target for the automated suite.',
          },
        },
        {
          url: '/projects/casos-prueba/traceability.webp',
          alt: {
            es: 'Matriz que vincula requerimientos, funcionalidades y escenarios de prueba automatizados.',
            en: 'Traceability matrix linking requirements, features and automated test scenarios.',
          },
        },
        {
          url: '/projects/casos-prueba/quality-metrics.webp',
          alt: {
            es: 'Resumen de métricas de la ejecución documentada para login, transferencias, búsqueda, feedback y cierre de sesión.',
            en: 'Quality metrics summary for the documented login, transfer, search, feedback and logout execution.',
          },
        },
      ],
    },
    {
      _id: 'departamento-t7',
      slug: 'departamento-t7',
      featured: false,
      year: '2026',
      title: { es: 'Departamento T7', en: 'Departamento T7' },
      category: { es: 'Simulación 3D', en: '3D simulation' },
      summary: {
        es: 'Simulador de un departamento amueblado con vistas de inspección y recorrido interactivo.',
        en: 'Furnished apartment simulator with inspection views and an interactive walkthrough.',
      },
      problem: {
        es: 'Traducir planos y medidas del departamento Tipo T7 a un modelo tridimensional que permita revisar la distribución y recorrer los espacios.',
        en: 'Translating plans and measurements of the T7 apartment into a three-dimensional model for inspecting its layout and walking through the rooms.',
      },
      role: {
        es: 'Proyecto independiente. Organicé las referencias y medidas, construí el modelo en Blender y desarrollé el simulador web y su versión en Unreal.',
        en: 'Independent project. I organized the references and measurements, built the model in Blender, and developed the web simulator and its Unreal version.',
      },
      solution: {
        es: 'Modelo GLB exportado desde Blender. La web utiliza React Three Fiber y Three.js para las vistas isométrica y de planta; Rapier gestiona las colisiones del recorrido. Incluye puertas y armarios interactivos. El repositorio conserva también el proyecto Unreal.',
        en: 'GLB model exported from Blender. The web app uses React Three Fiber and Three.js for isometric and floor-plan views; Rapier handles walkthrough collisions. Doors and wardrobes are interactive. The repository also contains the Unreal project.',
      },
      results: {
        es: 'Ejecuté el simulador web desde el repositorio y tomé una nueva captura de su vista exterior; la imagen principal fue proporcionada por el propietario. La publicación actual requiere acceso privado del propietario; el enlace público lleva al código, no a una demo abierta.',
        en: 'I ran the web simulator from the repository and captured a new exterior view; the main image was supplied by the owner. The current deployment requires private owner access; the public link leads to the code, not an open demo.',
      },
      lessons: {
        es: 'Mantener las medidas, el modelo, las colisiones y las vistas sincronizadas desde una misma fuente, y documentar los supuestos donde la referencia no aporta cotas.',
        en: 'Keeping measurements, model, collisions and views synchronized from one source, and documenting assumptions where the reference lacks dimensions.',
      },
      technologies: [
        'Blender',
        'Unreal Engine',
        'React',
        'Three.js',
        'React Three Fiber',
        'Rapier',
        'Vinext',
      ],
      repository: 'https://github.com/BenjaAranda/DepartamentoT7',
      image: {
        url: '/projects/departamento-t7/inspeccion.webp',
        alt: {
          es: 'Simulador Departamento T7: vista isométrica del departamento amueblado con tres dormitorios, baño y logia.',
          en: 'Departamento T7 simulator: isometric view of the furnished apartment with three bedrooms, a bathroom and laundry area.',
        },
      },
      gallery: [
        {
          url: '/projects/departamento-t7/exterior.webp',
          alt: {
            es: 'Vista exterior isométrica de Departamento T7, capturada tras ejecutar localmente el simulador web.',
            en: 'Isometric exterior view of Departamento T7, captured from the locally running web simulator.',
          },
        },
        {
          url: '/projects/departamento-t7/referencia-plano.webp',
          alt: {
            es: 'Referencia isométrica entregada para modelar la distribución, terminaciones y equipamiento del departamento T7.',
            en: 'Supplied isometric reference used to model the T7 apartment layout, finishes and fixtures.',
          },
        },
      ],
    },
    {
      _id: 'portafolio-web',
      slug: 'portafolio-web',
      featured: false,
      year: '2026',
      title: { es: 'Portafolio Web', en: 'Web Portfolio' },
      category: { es: 'Proyecto personal', en: 'Personal project' },
      summary: {
        es: 'Este mismo sitio: portafolio bilingüe con Next.js y Sanity, modo claro y oscuro, fichas de proyectos, certificaciones verificables, pruebas automáticas y despliegue continuo en Vercel.',
        en: 'This very site: a bilingual Next.js and Sanity portfolio with light and dark modes, project case studies, verifiable certifications, automated tests and continuous deployment on Vercel.',
      },
      problem: {
        es: 'Tenía proyectos de web, Android, automatización, pruebas y 3D repartidos entre repositorios, carpetas y certificados en PDF. Un reclutador no tenía un lugar único donde ver qué construí, con qué tecnologías y cómo comprobarlo.\n\nNecesitaba un sitio rápido, en español e inglés, que se viera bien en teléfono y escritorio, que fuera accesible y que yo pudiera actualizar sin tocar código cada vez que termino un curso o un proyecto.',
        en: 'My web, Android, automation, testing and 3D projects were scattered across repositories, folders and PDF certificates. A recruiter had no single place to see what I built, with which technologies and how to verify it.\n\nI needed a fast site in Spanish and English that works well on phones and desktops, is accessible, and that I can update without touching code every time I finish a course or a project.',
      },
      role: {
        es: 'Proyecto personal de principio a fin: definí el contenido y la estructura, diseñé la interfaz y el logo «b.», programé el frontend y el modelo de datos, configuré Sanity, Vercel y GitHub Actions, y escribí las pruebas.\n\nTrabajé con asistentes de IA (Claude Code) como apoyo de programación, revisando y aprobando cada cambio en pull requests antes de publicarlo.',
        en: 'A personal project end to end: I defined the content and structure, designed the interface and the "b." logo, built the frontend and the data model, set up Sanity, Vercel and GitHub Actions, and wrote the tests.\n\nI used AI assistants (Claude Code) as programming support, reviewing and approving every change through pull requests before publishing it.',
      },
      solution: {
        es: 'Arquitectura. Monorepo con dos aplicaciones: apps/web (Next.js App Router, React 19 y TypeScript) y apps/studio (Sanity Studio). La web usa Server Components para casi todo y solo hidrata en el cliente lo interactivo: menú, cambio de tema, transiciones, carruseles móviles, visor de certificados y formulario de contacto.\n\nContenido. Perfil, proyectos, formación, certificaciones y stack viven en Sanity. Una única consulta GROQ trae todo, se cachea una hora y un webhook firmado invalida la caché al publicar, así que un cambio en el CMS aparece sin volver a desplegar. Los datos se validan con un esquema tipado; si el CMS falla, el sitio muestra el error en vez de mezclar contenido de ejemplo. Los scripts del Studio importan contenido y suben imágenes y PDF.\n\nIdiomas. Rutas /es y /en con secciones traducidas (/es/proyectos, /en/projects), metadata, sitemap y enlaces alternos por idioma. Al cambiar de idioma hay un fundido suave que conserva el tema elegido.\n\nDiseño. Sistema propio de tokens CSS con modo claro (acento azul) y oscuro (acento amarillo), guardado en el navegador y aplicado antes de pintar para evitar destellos. Tipografías autoalojadas (Bricolage Grotesque, DM Sans e Instrument Serif), fondo de red de nodos dibujado en canvas entre Proyectos y Stack, fotografías en escala de grises, transiciones de página con GSAP y respeto por «reducir movimiento».\n\nSecciones. Perfil con CV descargable; proyectos con fichas de caso, galería y enlaces a GitHub y a la demo; formación y experiencia con logos; certificaciones con emisor, fechas, ID de la credencial, enlace de verificación y visor del certificado; stack por grupos con iconos de cada tecnología; contacto con formulario (Formspree) y correo copiable. En teléfono, proyectos y certificaciones son carruseles deslizables.\n\nCalidad y seguridad. Cabeceras de seguridad y Content Security Policy, sin tokens de escritura en el frontend, imágenes solo desde orígenes permitidos. GitHub Actions ejecuta en cada push auditoría de dependencias, typecheck, ESLint, pruebas unitarias, build de producción y pruebas end-to-end con Playwright y axe (accesibilidad WCAG 2.1 AA). Vercel publica una vista previa por cada pull request y despliega producción al fusionar.',
        en: 'Architecture. A monorepo with two apps: apps/web (Next.js App Router, React 19 and TypeScript) and apps/studio (Sanity Studio). The site renders almost everything as Server Components and hydrates only what is interactive: menu, theme switch, transitions, mobile carousels, certificate viewer and contact form.\n\nContent. Profile, projects, education, certifications and stack live in Sanity. A single GROQ query loads everything, is cached for an hour, and a signed webhook invalidates the cache on publish, so CMS changes go live without redeploying. Data is validated against a typed schema; if the CMS fails, the site shows the error instead of mixing in sample content. Studio scripts import content and upload images and PDFs.\n\nLanguages. /es and /en routes with translated sections (/es/proyectos, /en/projects), metadata, sitemap and alternate links per language. Switching language plays a soft cross-fade and keeps the chosen theme.\n\nDesign. A custom CSS token system with a light mode (blue accent) and a dark mode (yellow accent), stored in the browser and applied before paint to avoid flashes. Self-hosted fonts (Bricolage Grotesque, DM Sans and Instrument Serif), a node-network background drawn on canvas behind Projects to Stack, grayscale photos, GSAP page transitions and support for reduced motion.\n\nSections. Profile with a downloadable CV; projects with case studies, galleries and links to GitHub and the live demo; education and experience with logos; certifications with issuer, dates, credential ID, verification link and certificate viewer; stack grouped with an icon for each technology; contact with a form (Formspree) and a copyable email. On phones, projects and certifications become swipeable carousels.\n\nQuality and security. Security headers and a Content Security Policy, no write tokens in the frontend, images only from allowed origins. On every push GitHub Actions runs a dependency audit, typecheck, ESLint, unit tests, a production build and end-to-end tests with Playwright and axe (WCAG 2.1 AA accessibility). Vercel publishes a preview for every pull request and deploys production on merge.',
      },
      results: {
        es: 'El sitio está publicado en benjamin-aranda.vercel.app con siete casos de estudio, trece certificaciones y el stack completo en ambos idiomas, todo editable desde Sanity.\n\nCada cambio pasa por un pull request con vista previa en Vercel y una batería de pruebas automáticas (pruebas unitarias del modelo y del webhook, y pruebas end-to-end de navegación, diseño responsivo, tema y accesibilidad) antes de llegar a producción.',
        en: 'The site is live at benjamin-aranda.vercel.app with seven case studies, thirteen certifications and the full stack in both languages, all editable from Sanity.\n\nEvery change goes through a pull request with a Vercel preview and an automated test suite (unit tests for the data model and webhook, and end-to-end tests for navigation, responsive layout, theme and accessibility) before it reaches production.',
      },
      lessons: {
        es: 'Separar contenido y código con un CMS hace que mantener el portafolio sea cuestión de minutos. Probar la interfaz real con Playwright y axe atrapó regresiones de diseño y accesibilidad que no habría visto a mano, y detalles como aplicar el tema antes del primer pintado o conservarlo al cambiar de idioma son los que hacen que un sitio se sienta cuidado.',
        en: 'Separating content from code with a CMS turns portfolio maintenance into minutes. Testing the real interface with Playwright and axe caught design and accessibility regressions I would have missed by hand, and details such as applying the theme before the first paint or keeping it across language switches are what make a site feel polished.',
      },
      technologies: [
        'Next.js',
        'React',
        'TypeScript',
        'CSS',
        'Sanity',
        'GSAP',
        'Playwright',
        'GitHub Actions',
        'Vercel',
      ],
      repository: 'https://github.com/BenjaAranda/Portafolio-web',
      demo: 'https://benjamin-aranda.vercel.app',
      image: {
        url: '/projects/portafolio-web/inicio-claro.webp',
        alt: {
          es: 'Inicio del portafolio en modo claro: presentación, especialidad «Analista Programador», accesos a proyectos y CV, y tarjeta «Sobre mí».',
          en: 'Portfolio home in light mode: introduction, "Programmer analyst" specialty, links to projects and CV, and the "About me" card.',
        },
      },
      gallery: [
        {
          url: '/projects/portafolio-web/inicio-oscuro.webp',
          alt: {
            es: 'El mismo inicio en modo oscuro, con acento amarillo y la fotografía de código en escala de grises de fondo.',
            en: 'The same home page in dark mode, with the yellow accent and the grayscale code photo in the background.',
          },
        },
        {
          url: '/projects/portafolio-web/proyectos-oscuro.webp',
          alt: {
            es: 'Sección de proyectos en modo oscuro sobre la red de nodos dibujada en canvas, con tarjetas, tecnologías y enlaces «Ver en GitHub».',
            en: 'Projects section in dark mode over the canvas node network, with cards, technologies and "View on GitHub" links.',
          },
        },
        {
          url: '/projects/portafolio-web/certificaciones-claro.webp',
          alt: {
            es: 'Certificaciones destacadas con logo del emisor, descripción, fechas, ID de la credencial y botones para verificar o abrir el certificado.',
            en: 'Featured certifications with issuer logo, description, dates, credential ID and buttons to verify or open the certificate.',
          },
        },
        {
          url: '/projects/portafolio-web/capacidades-oscuro.webp',
          alt: {
            es: 'Stack técnico agrupado por área, con el icono de cada tecnología, en modo oscuro.',
            en: 'Technical stack grouped by area, with an icon for each technology, in dark mode.',
          },
        },
        {
          url: '/projects/portafolio-web/caso-claro.webp',
          alt: {
            es: 'Ficha de un caso de estudio: categoría, tecnologías, enlaces a GitHub y captura principal del proyecto.',
            en: 'A case study page: category, technologies, GitHub link and the project’s main screenshot.',
          },
        },
        {
          url: '/projects/portafolio-web/movil.webp',
          alt: {
            es: 'Tres vistas en teléfono: inicio en modo claro, carrusel de proyectos en modo oscuro y carrusel de certificaciones.',
            en: 'Three phone views: home in light mode, projects carousel in dark mode and certifications carousel.',
          },
        },
        {
          url: '/projects/portafolio-web/contacto-claro.webp',
          alt: {
            es: 'Sección de contacto con formulario, correo copiable y enlaces a LinkedIn y GitHub.',
            en: 'Contact section with a form, a copyable email and links to LinkedIn and GitHub.',
          },
        },
      ],
    },
  ],
  skills: [
    {
      _id: 'frontend',
      title: { es: 'Frontend', en: 'Frontend' },
      description: {
        es: 'Interfaces web, componentes, formularios y navegación.',
        en: 'Web interfaces, components, forms and navigation.',
      },
      technologies: [
        'React',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'Bootstrap',
        'Tailwind CSS',
        'React Router',
      ],
    },
    {
      _id: 'backend',
      title: { es: 'Backend', en: 'Backend' },
      description: {
        es: 'APIs REST, autenticación y persistencia en proyectos web y móvil.',
        en: 'REST APIs, authentication and persistence across web and mobile projects.',
      },
      technologies: [
        'Java',
        'Spring Boot',
        'Spring Security',
        'JPA',
        'Python',
        'Flask',
        'APIs REST',
      ],
    },
    {
      _id: 'mobile',
      title: { es: 'Desarrollo móvil', en: 'Mobile development' },
      description: {
        es: 'Interfaces móviles, navegación, persistencia local y consumo de APIs.',
        en: 'Mobile interfaces, navigation, local persistence and API consumption.',
      },
      technologies: [
        'Kotlin',
        'Jetpack Compose',
        'Material 3',
        'Navigation Compose',
        'Room',
        'Retrofit',
      ],
    },
    {
      _id: 'data',
      title: { es: 'Datos', en: 'Data' },
      description: {
        es: 'Modelamiento relacional, consultas, análisis y visualización de datos.',
        en: 'Relational modelling, queries, data analysis and visualization.',
      },
      technologies: ['PostgreSQL', 'SQL', 'Excel', 'CSV', 'Power BI', 'Data analysis'],
    },
    {
      _id: 'automation',
      title: { es: 'Automatización', en: 'Automation' },
      description: {
        es: 'Scripts, extracción web de datos, pipelines de CI y flujos con formularios y notificaciones.',
        en: 'Scripts, web data extraction, CI pipelines and workflows with forms and notifications.',
      },
      technologies: ['Python', 'Scrapy', 'GitHub Actions', 'SmartView', 'SmartData'],
    },
    {
      _id: 'testing',
      title: { es: 'Pruebas de software', en: 'Software testing' },
      description: {
        es: 'Pruebas E2E, escenarios BDD, pruebas unitarias y de componentes, y datos de prueba desde Excel.',
        en: 'End-to-end tests, BDD scenarios, unit and component tests, and test data from Excel.',
      },
      technologies: [
        'Playwright',
        'Selenium',
        'Cucumber',
        'JUnit',
        'Vitest',
        'Testing Library',
        'Apache POI',
        'Maven',
      ],
    },
    {
      _id: 'ai',
      title: { es: 'AI - LLM', en: 'AI - LLM' },
      description: {
        es: 'Agentes de desarrollo con IA y conexión de herramientas mediante Model Context Protocol.',
        en: 'AI coding agents and tool connections through the Model Context Protocol.',
      },
      technologies: ['Claude Code', 'MCP', 'Codex', 'OpenCode'],
    },
    {
      _id: 'tools',
      title: { es: 'Herramientas y metodología', en: 'Tools and methodology' },
      description: {
        es: 'Control de versiones, terminal, empaquetado y trabajo colaborativo.',
        en: 'Version control, terminal, bundling and collaborative work.',
      },
      technologies: ['Git', 'GitHub', 'Vite', 'Warp', 'Scrum'],
    },
    {
      _id: 'learning',
      title: { es: 'En aprendizaje', en: 'Currently learning' },
      description: {
        es: 'Profundizando en Power BI para modelos de datos y dashboards.',
        en: 'Going deeper into Power BI for data models and dashboards.',
      },
      technologies: ['Power BI'],
      learning: true,
    },
  ],
  experience: [
    {
      _id: 'masterbase-practica',
      organization: 'MasterBase',
      title: { es: 'Flex Partner · Automatización', en: 'Flex Partner · Automation' },
      period: { es: 'Mar. – jul. 2026', en: 'Mar – Jul 2026' },
      description: {
        es: 'Diseño y configuración de soluciones con SmartView y SmartData. Desarrollo del MVP SIVIS, modelamiento de flujos y documentación técnica, en modalidad remota.',
        en: 'Solution design and configuration with SmartView and SmartData. Development of the SIVIS MVP, workflow modelling and technical documentation, working remotely.',
      },
    },
    {
      _id: 'walmart',
      organization: 'Walmart Chile',
      title: { es: 'Bodeguero', en: 'Warehouse assistant' },
      period: { es: 'Ene. – mar. 2026', en: 'Jan – Mar 2026' },
      description: {
        es: 'Control de inventarios mediante sistemas internos, registro en RC, recepción de camiones y control de productos. Contrato temporal en la Región de Valparaíso.',
        en: 'Inventory control using internal systems, RC records, truck reception and product checks. Temporary position in the Valparaíso Region.',
      },
    },
    {
      _id: 'turbus',
      organization: 'Turbus',
      title: { es: 'Cajero y atención al cliente', en: 'Cashier and customer service' },
      period: { es: 'Nov. 2025 – ene. 2026', en: 'Nov 2025 – Jan 2026' },
      description: {
        es: 'Venta de pasajes, devoluciones, atención en oficina, revisión de alcotest y registro de planillas.',
        en: 'Ticket sales, refunds, office customer service, breathalyzer checks and spreadsheet records.',
      },
    },
    {
      _id: 'gemma',
      organization: 'Sociedad Gemma 2 SpA',
      title: {
        es: 'Atención al cliente y apoyo operativo',
        en: 'Customer service and operations support',
      },
      period: { es: 'Dic. 2022 – mar. 2023', en: 'Dec 2022 – Mar 2023' },
      description: {
        es: 'Atención al público, toma de órdenes, resolución de incidencias en caja, reposición y apoyo en cocina. Algarrobo, Región de Valparaíso.',
        en: 'Customer service, order taking, till issue resolution, restocking and kitchen support. Algarrobo, Valparaíso Region.',
      },
    },
  ],
  education: [
    {
      _id: 'duoc',
      organization: 'Duoc UC',
      title: { es: 'Analista Programador', en: 'Analista Programador' },
      period: { es: 'Feb. 2024 – jul. 2026 · Titulado', en: 'Feb 2024 – Jul 2026 · Graduated' },
      description: {
        es: 'Sede Valparaíso. Nota publicada en LinkedIn: 6,1. Formación en requerimientos, arquitectura de software, desarrollo Full Stack, bases de datos, cloud, calidad y pruebas de software.',
        en: 'Valparaíso campus. Grade listed on LinkedIn: 6.1. Training in requirements, software architecture, full-stack development, databases, cloud, quality and software testing.',
      },
    },
  ],
  certifications: [
    {
      _id: 'santander-power-bi',
      title: 'Power BI',
      description: {
        es: 'Conexión y limpieza de datos, modelado y creación de reportes y dashboards interactivos en Power BI.',
        en: 'Connecting and cleaning data, modelling and building interactive reports and dashboards in Power BI.',
      },
      issuer: 'Santander Open Academy',
      date: '2026-11-28',
      credentialId: 'OA-2026-1128003704910',
      file: '/credentials/santander-power-bi.pdf',
    },
    {
      _id: 'ibm-data-analyst-career-preparation',
      title: 'Data Analyst: Career Preparation',
      description: {
        es: 'Preparación para el rol de analista de datos: el proceso de análisis, sus herramientas y cómo presentar hallazgos.',
        en: 'Preparation for the data analyst role: the analysis process, its tools and how to present findings.',
      },
      issuer: 'IBM Skills Network',
      date: '2026-11-12',
      credentialId: 'e20056f3-c3b3-416f-b6be-e798f8a13b8f',
      url: 'https://cognitiveclass.ai/certificates/e20056f3-c3b3-416f-b6be-e798f8a13b8f',
      file: '/credentials/data-analyst-career-preparation.pdf',
    },
    {
      _id: 'ibm-python-data-science',
      title: 'Python 101 for Data Science',
      description: {
        es: 'Fundamentos de Python para ciencia de datos: tipos, estructuras, funciones y trabajo con datos en pandas y NumPy.',
        en: 'Python fundamentals for data science: types, structures, functions and working with data in pandas and NumPy.',
      },
      issuer: 'IBM Skills Network',
      date: '2026-10-23',
      credentialId: '78e638919e3645a68e24f78d1bc3c684',
      url: 'https://courses.cognitiveclass.ai/certificates/78e638919e3645a68e24f78d1bc3c684',
      file: '/credentials/python-101-for-data-science.pdf',
    },
    {
      _id: 'ibm-sql-relational-databases',
      title: 'SQL and Relational Databases 101',
      description: {
        es: 'Bases de datos relacionales y consultas SQL: creación de tablas, filtros, funciones y uniones entre tablas.',
        en: 'Relational databases and SQL queries: creating tables, filtering, functions and joins.',
      },
      issuer: 'IBM Skills Network',
      date: '2026-09',
      credentialId: 'f0d0dbf99cbe43dda89d4f9f9f2f9d26',
      url: 'https://courses.cognitiveclass.ai/certificates/f0d0dbf99cbe43dda89d4f9f9f2f9d26',
      file: '/credentials/sql-and-relational-databases-101.pdf',
    },
    {
      _id: 'excel-avanzado',
      title: 'Excel – de intermedio a avanzado',
      description: {
        es: 'Fórmulas avanzadas, tablas dinámicas, gráficos y herramientas de análisis para trabajar datos en Excel.',
        en: 'Advanced formulas, pivot tables, charts and analysis tools for working with data in Excel.',
      },
      issuer: 'Santander Open Academy',
      date: '2026-09',
      credentialId: 'OA-2026-0915003195792',
      file: '/credentials/excel-intermedio-avanzado.pdf',
    },
    {
      _id: 'excel',
      title: 'Excel',
      description: {
        es: 'Fundamentos de Excel: fórmulas, formato, orden y filtros para organizar información.',
        en: 'Excel fundamentals: formulas, formatting, sorting and filters to organise information.',
      },
      issuer: 'Santander Open Academy',
      date: '2026-09',
      credentialId: 'OA-2026-0907003165390',
    },
    {
      _id: 'titulo',
      title: 'Analista Programador',
      description: {
        es: 'Título profesional en desarrollo de software, bases de datos, arquitectura, calidad y pruebas.',
        en: 'Professional degree in software development, databases, architecture, quality and testing.',
      },
      issuer: 'Duoc UC',
      date: '2026-08',
      credentialId: '1838109900',
      url: 'https://certificadovalida.duoc.cl/ValidacionQr/validaCertificado',
    },
    {
      _id: 'fullstack',
      title: 'Certificación de Módulo en Programación Fullstack',
      description: {
        es: 'Módulo de programación Fullstack: frontend, backend y APIs REST integrados en proyectos.',
        en: 'Full-stack programming module: frontend, backend and REST APIs integrated in projects.',
      },
      issuer: 'Duoc UC',
      date: '2026-08',
      credentialId: '2008103743',
      url: 'https://certificadovalida.duoc.cl/ValidacionQr/validaCertificado',
    },
    {
      _id: 'efset',
      title: 'EF SET English Certificate — B2 Upper Intermediate',
      description: {
        es: 'Certificación de inglés con nivel B2 Upper Intermediate según el marco común europeo (MCER).',
        en: 'English certificate at B2 Upper Intermediate level on the Common European Framework (CEFR).',
      },
      issuer: 'EF SET',
      date: '2026-07',
      url: 'https://cert.efset.org/NEyEWs',
    },
    {
      _id: 'mccr',
      title: 'MCCR MasterBase Certified Creator',
      description: {
        es: 'Certificación como creador en la plataforma MasterBase para diseñar y configurar soluciones.',
        en: 'Creator certification for designing and configuring solutions on the MasterBase platform.',
      },
      issuer: 'MasterBase',
      date: '2026-06',
      expires: '2027-06',
      credentialId: 'TuidT4EmV1er',
      url: 'https://out.filebunker.com/I1013/6a2831c5db8a5500196860b8/0v1exlsrmbjvv79ou9p1hlv3s17k76uf3hzvfo7ny7ffh9k1pw3c6qn78d496f8t75na8c8c9kym2ufghtj2mvcjt5u6chtixn6b',
    },
    {
      _id: 'masterbase-automatizacion',
      title: 'Descubre Automatización',
      description: {
        es: 'Introducción a la automatización de procesos y flujos con las herramientas de MasterBase.',
        en: 'Introduction to process and workflow automation with MasterBase tools.',
      },
      issuer: 'MasterBase',
      date: '2026-04',
      image: {
        url: '/credentials/automatizacion.webp',
        alt: {
          es: 'Certificado Descubre Automatización de Benjamín Aranda, MasterBase, abril de 2026.',
          en: 'Benjamín Aranda’s Descubre Automatización certificate, MasterBase, April 2026.',
        },
      },
    },
    {
      _id: 'masterbase-smartview-inicial',
      title: 'Smartview Inicial',
      description: {
        es: 'Nivel inicial de SmartView: configuración de vistas y formularios en la plataforma MasterBase.',
        en: 'SmartView beginner level: configuring views and forms on the MasterBase platform.',
      },
      issuer: 'MasterBase',
      date: '2026-04',
      image: {
        url: '/credentials/smartview-inicial.webp',
        alt: {
          es: 'Certificado Smartview Inicial de Benjamín Aranda, MasterBase, abril de 2026.',
          en: 'Benjamín Aranda’s Smartview Inicial certificate, MasterBase, April 2026.',
        },
      },
    },
    {
      _id: 'masterbase-smartview-avanzado',
      title: 'Smartview Avanzado',
      description: {
        es: 'Nivel avanzado de SmartView: configuración de soluciones más completas en MasterBase.',
        en: 'SmartView advanced level: configuring more complete solutions on MasterBase.',
      },
      issuer: 'MasterBase',
      date: '2026-04',
      expires: '2027-04',
      image: {
        url: '/credentials/smartview-avanzado.webp',
        alt: {
          es: 'Certificado Smartview Avanzado de Benjamín Aranda, MasterBase, abril de 2026.',
          en: 'Benjamín Aranda’s Smartview Avanzado certificate, MasterBase, April 2026.',
        },
      },
    },
  ],
};
